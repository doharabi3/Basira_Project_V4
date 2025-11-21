"""
Quran Comparator - Text Comparison and Scoring
Compares transcribed text with expected Quranic text
Uses advanced NLP techniques for Arabic text
"""

import re
import logging
from typing import Dict, List, Tuple
from difflib import SequenceMatcher
try:
    import Levenshtein
    HAS_LEVENSHTEIN = True
except ImportError:
    HAS_LEVENSHTEIN = False
    logging.warning("python-Levenshtein not installed, using slower fallback")

logger = logging.getLogger(__name__)

class QuranComparator:
    """
    Compares and scores Quranic recitation transcriptions
    Specialized for Arabic text with Quranic diacritics
    """
    
    def __init__(self):
        """Initialize the comparator with Arabic text processing rules"""
        
        # Arabic diacritics (harakat)
        self.diacritics = [
            '\u064B',  # Fathatan
            '\u064C',  # Dammatan
            '\u064D',  # Kasratan
            '\u064E',  # Fatha
            '\u064F',  # Damma
            '\u0650',  # Kasra
            '\u0651',  # Shadda
            '\u0652',  # Sukun
            '\u0653',  # Maddah
            '\u0654',  # Hamza above
            '\u0655',  # Hamza below
            '\u0656',  # Subscript alif
            '\u0657',  # Inverted damma
            '\u0658',  # Mark noon ghunna
            '\u0670',  # Superscript alif
        ]
        
        # Arabic letter normalization map
        self.normalization_map = {
            'أ': 'ا', 'إ': 'ا', 'آ': 'ا',  # Alif variations
            'ة': 'ه',  # Ta marbuta to Ha
            'ى': 'ي',  # Alif maksura to Ya
        }
        
        logger.info("✅ QuranComparator initialized")
    
    def compare_texts(self, transcribed: str, expected: str) -> Dict:
        """
        Compare transcribed text with expected Quranic text
        
        Args:
            transcribed: User's transcribed recitation
            expected: Expected Quranic text
        
        Returns:
            Dict containing:
                - score: Overall accuracy score (0-100)
                - mistakes: List of detected mistakes
                - statistics: Detailed comparison stats
                - similarity: Various similarity metrics
        """
        try:
            logger.info("🔍 Starting text comparison...")
            
            # Normalize both texts
            trans_normalized = self.normalize_text(transcribed)
            exp_normalized = self.normalize_text(expected)
            
            # Split into words
            trans_words = self.tokenize_arabic(trans_normalized)
            exp_words = self.tokenize_arabic(exp_normalized)
            
            # Calculate similarity metrics
            similarity_metrics = self._calculate_similarity(
                trans_normalized, exp_normalized, trans_words, exp_words
            )
            
            # Detect mistakes
            mistakes = self._detect_mistakes(trans_words, exp_words)
            
            # Calculate overall score
            overall_score = self._calculate_score(similarity_metrics, mistakes)
            
            # Generate statistics
            statistics = self._generate_statistics(
                trans_words, exp_words, mistakes
            )
            
            logger.info(f"✅ Comparison complete - Score: {overall_score:.1f}%")
            
            return {
                'score': overall_score,
                'mistakes': mistakes,
                'statistics': statistics,
                'similarity': similarity_metrics
            }
            
        except Exception as e:
            logger.error(f"❌ Comparison failed: {e}")
            raise
    
    def normalize_text(self, text: str) -> str:
        """
        Normalize Arabic text for comparison
        
        Args:
            text: Raw Arabic text
        
        Returns:
            Normalized text
        """
        if not text:
            return ""
        
        # Remove diacritics
        for diacritic in self.diacritics:
            text = text.replace(diacritic, '')
        
        # Normalize Arabic letters
        for old, new in self.normalization_map.items():
            text = text.replace(old, new)
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text)
        text = text.strip()
        
        # Remove non-Arabic characters (keep only Arabic letters and spaces)
        text = re.sub(r'[^\u0600-\u06FF\s]', '', text)
        
        return text
    
    def tokenize_arabic(self, text: str) -> List[str]:
        """
        Tokenize Arabic text into words
        
        Args:
            text: Arabic text
        
        Returns:
            List of words
        """
        # Split by whitespace and filter empty strings
        words = [w.strip() for w in text.split() if w.strip()]
        return words
    
    def _calculate_similarity(self, text1: str, text2: str, 
                             words1: List[str], words2: List[str]) -> Dict:
        """
        Calculate various similarity metrics
        
        Args:
            text1: First text (normalized)
            text2: Second text (normalized)
            words1: First text words
            words2: Second text words
        
        Returns:
            Dict with similarity metrics
        """
        # Character-level similarity
        if HAS_LEVENSHTEIN:
            char_similarity = Levenshtein.ratio(text1, text2) * 100
        else:
            char_similarity = SequenceMatcher(None, text1, text2).ratio() * 100
        
        # Word-level similarity
        word_similarity = self._word_similarity(words1, words2)
        
        # Sequence similarity
        seq_matcher = SequenceMatcher(None, words1, words2)
        sequence_similarity = seq_matcher.ratio() * 100
        
        return {
            'character': round(char_similarity, 2),
            'word': round(word_similarity, 2),
            'sequence': round(sequence_similarity, 2)
        }
    
    def _word_similarity(self, words1: List[str], words2: List[str]) -> float:
        """
        Calculate word-level similarity
        
        Args:
            words1: First word list
            words2: Second word list
        
        Returns:
            Similarity percentage
        """
        if not words2:
            return 0.0
        
        correct_words = 0
        
        for word in words2:
            if word in words1:
                correct_words += 1
        
        return (correct_words / len(words2)) * 100
    
    def _detect_mistakes(self, trans_words: List[str], 
                        exp_words: List[str]) -> List[Dict]:
        """
        Detect specific mistakes in transcription
        
        Args:
            trans_words: Transcribed words
            exp_words: Expected words
        
        Returns:
            List of mistake dictionaries
        """
        mistakes = []
        
        # Use SequenceMatcher for alignment
        matcher = SequenceMatcher(None, trans_words, exp_words)
        
        for tag, i1, i2, j1, j2 in matcher.get_opcodes():
            if tag == 'replace':
                # Mispronunciation
                for idx in range(j1, j2):
                    if idx < len(exp_words):
                        mistakes.append({
                            'type': 'mispronunciation',
                            'expected': exp_words[idx],
                            'actual': trans_words[i1] if i1 < len(trans_words) else '',
                            'position': idx
                        })
            
            elif tag == 'delete':
                # Missing words
                for idx in range(j1, j2):
                    if idx < len(exp_words):
                        mistakes.append({
                            'type': 'missing',
                            'expected': exp_words[idx],
                            'position': idx
                        })
            
            elif tag == 'insert':
                # Extra words
                for idx in range(i1, i2):
                    if idx < len(trans_words):
                        mistakes.append({
                            'type': 'extra',
                            'actual': trans_words[idx],
                            'position': idx
                        })
        
        return mistakes
    
    def _calculate_score(self, similarity: Dict, mistakes: List[Dict]) -> float:
        """
        Calculate overall score from similarity and mistakes
        
        Args:
            similarity: Similarity metrics
            mistakes: List of mistakes
        
        Returns:
            Overall score (0-100)
        """
        # Weight different similarity metrics
        weighted_score = (
            similarity['character'] * 0.3 +
            similarity['word'] * 0.4 +
            similarity['sequence'] * 0.3
        )
        
        # Penalize for mistakes
        mistake_penalty = len(mistakes) * 2
        
        final_score = max(0, weighted_score - mistake_penalty)
        
        return round(final_score, 1)
    
    def _generate_statistics(self, trans_words: List[str], 
                            exp_words: List[str], 
                            mistakes: List[Dict]) -> Dict:
        """
        Generate detailed statistics
        
        Args:
            trans_words: Transcribed words
            exp_words: Expected words
            mistakes: List of mistakes
        
        Returns:
            Statistics dictionary
        """
        total_words = len(exp_words)
        correct_words = total_words - len([m for m in mistakes if m['type'] in ['missing', 'mispronunciation']])
        
        mistake_types = {
            'mispronunciation': len([m for m in mistakes if m['type'] == 'mispronunciation']),
            'missing': len([m for m in mistakes if m['type'] == 'missing']),
            'extra': len([m for m in mistakes if m['type'] == 'extra'])
        }
        
        return {
            'totalWords': total_words,
            'correctWords': max(0, correct_words),
            'transcribedWords': len(trans_words),
            'accuracy': round((correct_words / total_words * 100) if total_words > 0 else 0, 1),
            'mistakeBreakdown': mistake_types
        }
    
    def get_word_by_word_comparison(self, transcribed: str, expected: str) -> List[Dict]:
        """
        Generate word-by-word comparison for display
        
        Args:
            transcribed: Transcribed text
            expected: Expected text
        
        Returns:
            List of word comparison dictionaries
        """
        trans_words = self.tokenize_arabic(self.normalize_text(transcribed))
        exp_words = self.tokenize_arabic(self.normalize_text(expected))
        
        comparison = []
        matcher = SequenceMatcher(None, trans_words, exp_words)
        
        for tag, i1, i2, j1, j2 in matcher.get_opcodes():
            if tag == 'equal':
                for idx in range(j1, j2):
                    comparison.append({
                        'expected': exp_words[idx],
                        'actual': trans_words[i1 + (idx - j1)],
                        'status': 'correct'
                    })
            elif tag == 'replace':
                for idx in range(j1, j2):
                    comparison.append({
                        'expected': exp_words[idx],
                        'actual': trans_words[i1] if i1 < len(trans_words) else '',
                        'status': 'incorrect'
                    })
            elif tag == 'delete':
                for idx in range(j1, j2):
                    comparison.append({
                        'expected': exp_words[idx],
                        'actual': '',
                        'status': 'missing'
                    })
        
        return comparison

# Example usage
if __name__ == "__main__":
    comparator = QuranComparator()
    
    # Test with sample text
    expected = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
    transcribed = "بسم الله الرحمن الرحيم"
    
    result = comparator.compare_texts(transcribed, expected)
    
    print(f"Score: {result['score']}")
    print(f"Mistakes: {len(result['mistakes'])}")
    print(f"Statistics: {result['statistics']}")

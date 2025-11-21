"""
Speech Processor - Whisper AI Integration
Handles Arabic speech-to-text transcription for Quran recitations
"""

import whisper
import logging
import numpy as np
from typing import Dict, Any

logger = logging.getLogger(__name__)

class SpeechProcessor:
    """
    Processes audio files using OpenAI's Whisper model
    Optimized for Arabic Quranic recitations
    """
    
    def __init__(self, model_size: str = "base"):
        """
        Initialize Whisper model
        
        Args:
            model_size: Whisper model size (tiny, base, small, medium, large)
                       - tiny: Fastest, least accurate
                       - base: Good balance (recommended for Cloud Run)
                       - small: Better accuracy, slower
                       - medium/large: Best accuracy, requires more resources
        """
        self.model_size = model_size
        logger.info(f"Loading Whisper model: {model_size}")
        
        try:
            self.model = whisper.load_model(model_size)
            logger.info(f"✅ Whisper model '{model_size}' loaded successfully")
        except Exception as e:
            logger.error(f"❌ Failed to load Whisper model: {e}")
            raise
    
    def transcribe(self, audio_path: str, language: str = "ar") -> Dict[str, Any]:
        """
        Transcribe audio file to text
        
        Args:
            audio_path: Path to audio file (supports mp3, wav, webm, etc.)
            language: Language code (default: "ar" for Arabic)
        
        Returns:
            Dict containing:
                - text: Transcribed text
                - confidence: Average confidence score
                - segments: Detailed segment information
                - language: Detected language
        """
        try:
            logger.info(f"🎤 Transcribing audio: {audio_path}")
            
            # Transcribe with Whisper
            result = self.model.transcribe(
                audio_path,
                language=language,
                task="transcribe",
                fp16=False,  # Disable FP16 for CPU compatibility
                verbose=False
            )
            
            # Extract segments for confidence calculation
            segments = result.get('segments', [])
            
            # Calculate average confidence
            if segments:
                confidences = []
                for segment in segments:
                    # Whisper provides no_speech_prob, we convert it to confidence
                    no_speech_prob = segment.get('no_speech_prob', 0.5)
                    confidence = 1.0 - no_speech_prob
                    confidences.append(confidence)
                
                avg_confidence = sum(confidences) / len(confidences)
            else:
                avg_confidence = 0.5  # Default if no segments
            
            # Extract text
            text = result.get('text', '').strip()
            
            logger.info(f"✅ Transcription complete: {len(text)} characters")
            logger.info(f"   Confidence: {avg_confidence:.2%}")
            
            return {
                'text': text,
                'confidence': avg_confidence,
                'segments': self._process_segments(segments),
                'language': result.get('language', language),
                'duration': self._calculate_duration(segments)
            }
            
        except Exception as e:
            logger.error(f"❌ Transcription failed: {e}")
            raise Exception(f"Failed to transcribe audio: {str(e)}")
    
    def _process_segments(self, segments: list) -> list:
        """
        Process raw Whisper segments into simplified format
        
        Args:
            segments: Raw segments from Whisper
        
        Returns:
            Simplified segment list
        """
        processed = []
        
        for segment in segments:
            processed.append({
                'text': segment.get('text', '').strip(),
                'start': segment.get('start', 0),
                'end': segment.get('end', 0),
                'confidence': 1.0 - segment.get('no_speech_prob', 0.5)
            })
        
        return processed
    
    def _calculate_duration(self, segments: list) -> float:
        """
        Calculate total audio duration from segments
        
        Args:
            segments: Whisper segments
        
        Returns:
            Duration in seconds
        """
        if not segments:
            return 0.0
        
        return segments[-1].get('end', 0)
    
    def get_model_info(self) -> Dict[str, str]:
        """
        Get information about the loaded model
        
        Returns:
            Dict with model information
        """
        return {
            'model_size': self.model_size,
            'model_type': 'OpenAI Whisper',
            'language_support': 'Arabic (and 98 other languages)',
            'status': 'ready'
        }

# Example usage
if __name__ == "__main__":
    # Test the speech processor
    processor = SpeechProcessor(model_size="base")
    
    print("Speech Processor initialized successfully!")
    print(f"Model info: {processor.get_model_info()}")

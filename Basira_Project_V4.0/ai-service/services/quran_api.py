"""
Quran API Service
Fetches Quranic text and audio from various online APIs
"""

import requests
import logging
from typing import Dict, Optional, List

logger = logging.getLogger(__name__)

class QuranAPI:
    """
    Handles fetching Quranic text and metadata from online APIs
    Primary: alquran.cloud API
    Fallback: quran.com API
    """
    
    def __init__(self):
        """Initialize API client with base URLs"""
        self.base_url = "https://api.alquran.cloud/v1"
        self.fallback_url = "https://api.quran.com/api/v4"
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Basira-Quran-Learning-App/1.0'
        })
    
    def get_surah(self, surah_number: int, edition: str = "ar.alafasy") -> Dict:
        """
        Get complete Surah with audio
        
        Args:
            surah_number: Surah number (1-114)
            edition: Quran edition identifier
        
        Returns:
            Dict containing surah data
        """
        try:
            url = f"{self.base_url}/surah/{surah_number}/{edition}"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            if data['code'] == 200:
                logger.info(f"✅ Fetched Surah {surah_number}")
                return data['data']
            else:
                raise Exception(f"API returned code: {data['code']}")
                
        except Exception as e:
            logger.error(f"Failed to fetch surah {surah_number}: {e}")
            raise
    
    def get_ayah(self, surah_number: int, ayah_number: int, edition: str = "ar.alafasy") -> Dict:
        """
        Get specific Ayah with audio
        
        Args:
            surah_number: Surah number (1-114)
            ayah_number: Ayah number within the surah
            edition: Quran edition identifier
        
        Returns:
            Dict containing ayah data
        """
        try:
            url = f"{self.base_url}/ayah/{surah_number}:{ayah_number}/{edition}"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            if data['code'] == 200:
                logger.info(f"✅ Fetched Ayah {surah_number}:{ayah_number}")
                return data['data']
            else:
                raise Exception(f"API returned code: {data['code']}")
                
        except Exception as e:
            logger.error(f"Failed to fetch ayah {surah_number}:{ayah_number}: {e}")
            raise
    
    def get_ayah_range(self, surah_number: int, start_ayah: int, end_ayah: int, 
                       edition: str = "ar.alafasy") -> List[Dict]:
        """
        Get range of Ayahs
        
        Args:
            surah_number: Surah number (1-114)
            start_ayah: Starting ayah number
            end_ayah: Ending ayah number
            edition: Quran edition identifier
        
        Returns:
            List of ayah dictionaries
        """
        try:
            ayahs = []
            
            for ayah_num in range(start_ayah, end_ayah + 1):
                ayah_data = self.get_ayah(surah_number, ayah_num, edition)
                ayahs.append(ayah_data)
            
            logger.info(f"✅ Fetched {len(ayahs)} ayahs from Surah {surah_number}")
            return ayahs
            
        except Exception as e:
            logger.error(f"Failed to fetch ayah range: {e}")
            raise
    
    def get_ayah_text_only(self, surah_number: int, ayah_number: int) -> str:
        """
        Get only the text of an Ayah (no audio/metadata)
        
        Args:
            surah_number: Surah number (1-114)
            ayah_number: Ayah number within the surah
        
        Returns:
            Arabic text of the ayah
        """
        try:
            ayah_data = self.get_ayah(surah_number, ayah_number, "quran-simple")
            return ayah_data['text']
            
        except Exception as e:
            logger.error(f"Failed to fetch ayah text: {e}")
            raise
    
    def get_surah_info(self, surah_number: int) -> Dict:
        """
        Get metadata about a Surah
        
        Args:
            surah_number: Surah number (1-114)
        
        Returns:
            Dict with surah metadata
        """
        try:
            # Get surah data
            surah_data = self.get_surah(surah_number)
            
            return {
                'number': surah_data['number'],
                'name': surah_data['name'],
                'englishName': surah_data['englishName'],
                'englishNameTranslation': surah_data['englishNameTranslation'],
                'numberOfAyahs': surah_data['numberOfAyahs'],
                'revelationType': surah_data['revelationType']
            }
            
        except Exception as e:
            logger.error(f"Failed to fetch surah info: {e}")
            raise
    
    def search_quran(self, query: str, language: str = "ar") -> List[Dict]:
        """
        Search for text in the Quran
        
        Args:
            query: Search query
            language: Language code (ar, en, etc.)
        
        Returns:
            List of matching ayahs
        """
        try:
            url = f"{self.base_url}/search/{query}/all/{language}"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            if data['code'] == 200:
                matches = data['data']['matches']
                logger.info(f"✅ Found {len(matches)} matches for '{query}'")
                return matches
            else:
                raise Exception(f"API returned code: {data['code']}")
                
        except Exception as e:
            logger.error(f"Failed to search Quran: {e}")
            raise
    
    def get_audio_url(self, surah_number: int, ayah_number: int, 
                      reciter: str = "ar.alafasy") -> str:
        """
        Get audio URL for specific ayah
        
        Args:
            surah_number: Surah number (1-114)
            ayah_number: Ayah number
            reciter: Reciter edition
        
        Returns:
            Direct URL to audio file
        """
        try:
            ayah_data = self.get_ayah(surah_number, ayah_number, reciter)
            
            # Extract audio URL
            audio_url = ayah_data.get('audio')
            
            if not audio_url:
                # Fallback: construct URL manually
                audio_url = self._construct_audio_url(surah_number, ayah_number, reciter)
            
            logger.info(f"✅ Audio URL: {audio_url}")
            return audio_url
            
        except Exception as e:
            logger.error(f"Failed to get audio URL: {e}")
            raise
    
    def _construct_audio_url(self, surah_number: int, ayah_number: int, 
                            reciter: str = "ar.alafasy") -> str:
        """
        Manually construct audio URL from EveryAyah.com
        
        Args:
            surah_number: Surah number
            ayah_number: Ayah number
            reciter: Reciter name
        
        Returns:
            Audio URL
        """
        # Format: https://everyayah.com/data/Alafasy_128kbps/001001.mp3
        reciter_mapping = {
            "ar.alafasy": "Alafasy_128kbps",
            "ar.husary": "Husary_128kbps",
            "ar.minshawi": "Minshawi_Mujawwad_128kbps"
        }
        
        reciter_folder = reciter_mapping.get(reciter, "Alafasy_128kbps")
        
        # Format surah and ayah with leading zeros
        surah_str = str(surah_number).zfill(3)
        ayah_str = str(ayah_number).zfill(3)
        
        return f"https://everyayah.com/data/{reciter_folder}/{surah_str}{ayah_str}.mp3"
    
    def validate_reference(self, surah_number: int, ayah_number: int) -> bool:
        """
        Validate if a surah:ayah reference is valid
        
        Args:
            surah_number: Surah number (1-114)
            ayah_number: Ayah number
        
        Returns:
            True if valid, False otherwise
        """
        try:
            # Check surah number range
            if not (1 <= surah_number <= 114):
                return False
            
            # Get surah info to check ayah count
            surah_info = self.get_surah_info(surah_number)
            
            # Check ayah number range
            if not (1 <= ayah_number <= surah_info['numberOfAyahs']):
                return False
            
            return True
            
        except Exception:
            return False

# Example usage
if __name__ == "__main__":
    api = QuranAPI()
    
    # Test fetching Al-Fatiha
    print("Fetching Al-Fatiha (Surah 1)...")
    surah = api.get_surah(1)
    print(f"Name: {surah['englishName']}")
    print(f"Number of Ayahs: {surah['numberOfAyahs']}")
    
    # Test fetching specific ayah
    print("\nFetching first ayah...")
    ayah = api.get_ayah(1, 1)
    print(f"Text: {ayah['text']}")
    
    # Test audio URL
    print("\nGetting audio URL...")
    audio_url = api.get_audio_url(1, 1)
    print(f"Audio: {audio_url}")

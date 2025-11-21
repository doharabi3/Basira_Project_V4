"""
Utility Functions for Basira AI Service
Handles file operations, storage, and cleanup
"""

import os
import tempfile
import logging
from typing import Optional
from google.cloud import storage

logger = logging.getLogger(__name__)

def download_audio_from_storage(gs_url: str, storage_client: storage.Client) -> str:
    """
    Download audio file from Google Cloud Storage
    
    Args:
        gs_url: Google Storage URL (gs://bucket/path/to/file)
        storage_client: Google Cloud Storage client
    
    Returns:
        Path to downloaded temporary file
    
    Raises:
        ValueError: If URL format is invalid
        Exception: If download fails
    """
    try:
        # Validate URL format
        if not gs_url.startswith('gs://'):
            raise ValueError(f"Invalid Cloud Storage URL: {gs_url}")

        # Parse gs:// URL
        parts = gs_url.replace('gs://', '').split('/', 1)
        bucket_name = parts[0]
        blob_path = parts[1] if len(parts) > 1 else ''

        logger.info(f"📥 Downloading from gs://{bucket_name}/{blob_path}")

        # Get bucket and blob
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(blob_path)

        # Create temp file with appropriate extension
        suffix = os.path.splitext(blob_path)[1] or '.webm'
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=suffix)
        temp_path = temp_file.name
        temp_file.close()

        # Download file
        blob.download_to_filename(temp_path)
        
        file_size = os.path.getsize(temp_path)
        logger.info(f"✅ Downloaded {file_size} bytes to: {temp_path}")
        
        return temp_path

    except ValueError as e:
        logger.error(f"❌ Invalid URL: {e}")
        raise
    except Exception as e:
        logger.error(f"❌ Failed to download audio: {e}")
        raise Exception(f"Download failed: {str(e)}")

def cleanup_temp_file(file_path: str) -> bool:
    """
    Safely delete temporary file
    
    Args:
        file_path: Path to file to delete
    
    Returns:
        True if deleted successfully, False otherwise
    """
    try:
        if file_path and os.path.exists(file_path):
            os.unlink(file_path)
            logger.info(f"🗑️  Cleaned up temp file: {file_path}")
            return True
        return False
    except Exception as e:
        logger.warning(f"⚠️  Failed to cleanup {file_path}: {e}")
        return False

def validate_audio_file(file_path: str, max_size_mb: int = 50) -> bool:
    """
    Validate audio file
    
    Args:
        file_path: Path to audio file
        max_size_mb: Maximum file size in MB
    
    Returns:
        True if valid, False otherwise
    """
    try:
        # Check if file exists
        if not os.path.exists(file_path):
            logger.error("File does not exist")
            return False
        
        # Check file size
        file_size = os.path.getsize(file_path)
        max_size_bytes = max_size_mb * 1024 * 1024
        
        if file_size == 0:
            logger.error("File is empty")
            return False
        
        if file_size > max_size_bytes:
            logger.error(f"File too large: {file_size} bytes (max: {max_size_bytes})")
            return False
        
        # Check file extension
        valid_extensions = ['.mp3', '.wav', '.webm', '.m4a', '.ogg', '.flac']
        ext = os.path.splitext(file_path)[1].lower()
        
        if ext not in valid_extensions:
            logger.warning(f"Unusual file extension: {ext}")
        
        logger.info(f"✅ Audio file validated: {file_size} bytes")
        return True
        
    except Exception as e:
        logger.error(f"❌ Validation failed: {e}")
        return False

def format_duration(seconds: float) -> str:
    """
    Format duration in seconds to human-readable string
    
    Args:
        seconds: Duration in seconds
    
    Returns:
        Formatted string (e.g., "2:30")
    """
    minutes = int(seconds // 60)
    secs = int(seconds % 60)
    return f"{minutes}:{secs:02d}"

def sanitize_filename(filename: str) -> str:
    """
    Sanitize filename for safe storage
    
    Args:
        filename: Original filename
    
    Returns:
        Sanitized filename
    """
    # Remove path components
    filename = os.path.basename(filename)
    
    # Replace invalid characters
    invalid_chars = '<>:"/\\|?*'
    for char in invalid_chars:
        filename = filename.replace(char, '_')
    
    # Limit length
    name, ext = os.path.splitext(filename)
    if len(name) > 200:
        name = name[:200]
    
    return name + ext

def get_file_info(file_path: str) -> dict:
    """
    Get detailed information about a file
    
    Args:
        file_path: Path to file
    
    Returns:
        Dictionary with file information
    """
    try:
        stat = os.stat(file_path)
        
        return {
            'path': file_path,
            'filename': os.path.basename(file_path),
            'size_bytes': stat.st_size,
            'size_mb': round(stat.st_size / (1024 * 1024), 2),
            'extension': os.path.splitext(file_path)[1],
            'exists': True
        }
    except Exception as e:
        logger.error(f"Failed to get file info: {e}")
        return {'exists': False, 'error': str(e)}

def ensure_directory_exists(directory: str) -> bool:
    """
    Ensure directory exists, create if it doesn't
    
    Args:
        directory: Directory path
    
    Returns:
        True if directory exists or was created
    """
    try:
        os.makedirs(directory, exist_ok=True)
        return True
    except Exception as e:
        logger.error(f"Failed to create directory {directory}: {e}")
        return False

class TempFileManager:
    """Context manager for temporary files with automatic cleanup"""
    
    def __init__(self, suffix: str = '.tmp'):
        """
        Initialize temp file manager
        
        Args:
            suffix: File extension
        """
        self.suffix = suffix
        self.temp_path = None
    
    def __enter__(self):
        """Create temporary file"""
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=self.suffix)
        self.temp_path = temp_file.name
        temp_file.close()
        logger.info(f"📁 Created temp file: {self.temp_path}")
        return self.temp_path
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        """Cleanup temporary file"""
        if self.temp_path:
            cleanup_temp_file(self.temp_path)

# Example usage
if __name__ == "__main__":
    # Test temp file manager
    with TempFileManager(suffix='.webm') as temp_path:
        print(f"Temp file created: {temp_path}")
        print(f"File info: {get_file_info(temp_path)}")
    
    print("Temp file cleaned up automatically")

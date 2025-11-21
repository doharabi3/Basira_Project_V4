"""
Basira AI Service - Simplified Version using OpenAI API
Compatible with OpenAI library 1.54.5
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import tempfile
from pathlib import Path

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Configuration
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Basira AI Service',
        'version': '2.0-fixed',
        'whisper_mode': 'openai-api' if OPENAI_API_KEY else 'not-configured'
    })

@app.route('/transcribe', methods=['POST'])
def transcribe_audio():
    """
    Transcribe audio using OpenAI Whisper API
    """
    try:
        # Check if OpenAI API key is configured
        if not OPENAI_API_KEY:
            return jsonify({
                'error': 'OpenAI API key not configured',
                'message': 'Please add OPENAI_API_KEY to your .env file',
                'status': 'error'
            }), 500

        # Check if audio file is present
        if 'audio' not in request.files:
            return jsonify({
                'error': 'No audio file provided',
                'status': 'error'
            }), 400

        audio_file = request.files['audio']
        
        if audio_file.filename == '':
            return jsonify({
                'error': 'Empty filename',
                'status': 'error'
            }), 400

        # Save audio file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix='.webm') as temp_audio:
            audio_file.save(temp_audio.name)
            temp_path = temp_audio.name

        try:
            # Import OpenAI with correct initialization
            import openai
            
            # Set API key directly
            openai.api_key = OPENAI_API_KEY
            
            # Use OpenAI Whisper API
            with open(temp_path, 'rb') as audio:
                transcript = openai.audio.transcriptions.create(
                    model="whisper-1",
                    file=audio,
                    language="ar"  # Arabic
                )
            
            # Extract text from response
            if hasattr(transcript, 'text'):
                transcribed_text = transcript.text
            else:
                transcribed_text = str(transcript)
            
            # Get expected text from request
            expected_text = request.form.get('expected_text', '')
            
            # Calculate accuracy
            accuracy_score = calculate_accuracy(transcribed_text, expected_text)
            
            # Generate feedback
            feedback = generate_feedback(transcribed_text, expected_text, accuracy_score)
            
            return jsonify({
                'status': 'success',
                'transcription': transcribed_text,
                'expected': expected_text,
                'accuracy': accuracy_score,
                'feedback': feedback
            })
            
        finally:
            # Clean up temporary file
            if os.path.exists(temp_path):
                try:
                    os.unlink(temp_path)
                except:
                    pass

    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Error: {error_details}")
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


def calculate_accuracy(transcribed: str, expected: str) -> float:
    """
    Calculate accuracy between transcribed and expected text
    Uses fuzzy string matching
    """
    if not expected:
        return 100.0
    
    # Clean texts
    transcribed_clean = transcribed.strip().lower()
    expected_clean = expected.strip().lower()
    
    if transcribed_clean == expected_clean:
        return 100.0
    
    # Calculate character-level similarity using thefuzz
    try:
        from thefuzz import fuzz
        similarity = fuzz.ratio(transcribed_clean, expected_clean)
        return float(similarity)
    except ImportError:
        # Fallback to simple calculation
        max_len = max(len(transcribed_clean), len(expected_clean))
        if max_len == 0:
            return 100.0
        
        # Count matching characters
        matches = sum(1 for a, b in zip(transcribed_clean, expected_clean) if a == b)
        return (matches / max_len) * 100


def generate_feedback(transcribed: str, expected: str, accuracy: float) -> dict:
    """
    Generate feedback based on accuracy score
    """
    feedback = {
        'score': round(accuracy, 2),
        'rating': '',
        'message_en': '',
        'message_ar': '',
        'suggestions': []
    }
    
    if accuracy >= 95:
        feedback['rating'] = 'excellent'
        feedback['message_en'] = 'Excellent recitation! Very accurate. ماشاء الله'
        feedback['message_ar'] = 'تلاوة ممتازة! دقيقة جداً. ماشاء الله'
    elif accuracy >= 85:
        feedback['rating'] = 'good'
        feedback['message_en'] = 'Good recitation! Minor improvements needed.'
        feedback['message_ar'] = 'تلاوة جيدة! تحتاج إلى تحسينات طفيفة.'
        feedback['suggestions'] = [
            'Practice pronunciation of similar words - تدرب على نطق الكلمات المتشابهة',
            'Focus on tajweed rules - ركز على قواعد التجويد'
        ]
    elif accuracy >= 70:
        feedback['rating'] = 'fair'
        feedback['message_en'] = 'Fair recitation. Keep practicing!'
        feedback['message_ar'] = 'تلاوة مقبولة. استمر في التدريب!'
        feedback['suggestions'] = [
            'Listen to professional reciters - استمع إلى القراء المحترفين',
            'Practice slowly and clearly - تدرب ببطء ووضوح',
            'Review tajweed rules - راجع قواعد التجويد'
        ]
    else:
        feedback['rating'] = 'needs_improvement'
        feedback['message_en'] = 'Keep practicing! Review the ayah carefully.'
        feedback['message_ar'] = 'استمر في التدريب! راجع الآية بعناية.'
        feedback['suggestions'] = [
            'Listen to the audio multiple times - استمع إلى التسجيل عدة مرات',
            'Practice with a teacher if possible - تدرب مع معلم إن أمكن',
            'Break down the ayah into smaller parts - قسم الآية إلى أجزاء صغيرة',
            'Review Arabic pronunciation basics - راجع أساسيات النطق العربي'
        ]
    
    return feedback


@app.route('/compare', methods=['POST'])
def compare_text():
    """
    Compare two texts and return similarity score
    """
    try:
        data = request.get_json()
        text1 = data.get('text1', '')
        text2 = data.get('text2', '')
        
        accuracy = calculate_accuracy(text1, text2)
        
        return jsonify({
            'status': 'success',
            'similarity': accuracy,
            'text1': text1,
            'text2': text2
        })
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


if __name__ == '__main__':
    # Get port from environment variable or use 5000
    port = int(os.environ.get('PORT', 5000))
    
    print("=" * 70)
    print("🕌 Basira AI Service Starting...")
    print("=" * 70)
    print(f"Port: {port}")
    print(f"OpenAI API: {'✓ Configured' if OPENAI_API_KEY else '✗ Not configured'}")
    print("\nEndpoints:")
    print("  - GET  /health")
    print("  - POST /transcribe")
    print("  - POST /compare")
    print("\nPress Ctrl+C to stop")
    print("=" * 70)
    
    app.run(host='0.0.0.0', port=port, debug=True)
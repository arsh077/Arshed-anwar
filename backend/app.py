from flask import Flask, request, jsonify, send_file
import os
import uuid
import time
from flask_cors import CORS

# Import the celery app and task
from celery_worker import celery_app, compile_latex_task

app = Flask(__name__)
CORS(app)
app.config['UPLOAD_FOLDER'] = os.path.join(os.getcwd(), 'temp_uploads')

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

@app.route('/')
def index():
    return jsonify({"message": "ProTex LaTeX Editor Backend is running"})

@app.route('/api/compile', methods=['POST'])
def compile_latex():
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400

    latex_code = data.get('latex_code')
    font_name = data.get('font_name', 'Latin Modern')

    if not latex_code:
        return jsonify({"error": "No LaTeX code provided"}), 400

    job_id = str(uuid.uuid4())

    # Check if we should run asynchronously (via Celery) or synchronously (for dev/testing without Redis)
    # Using an environment variable or default to sync if Redis is not reachable?
    # For now, let's try to use Celery delay, and if it fails, fallback?
    # Actually, failure to connect to broker usually raises an exception.

    use_celery = os.environ.get('USE_CELERY', 'false').lower() == 'true'

    if use_celery:
        try:
            task = compile_latex_task.delay(latex_code, font_name, job_id)
            # Wait for result (up to timeout) to return PDF directly
            # This makes the API synchronous from client perspective but uses worker
            try:
                result = task.get(timeout=45)
                if isinstance(result, dict) and result.get('status') == 'success':
                    return send_file(result['pdf_path'], mimetype='application/pdf')
                else:
                    return jsonify({"error": "Compilation failed", "log": result.get('log')}), 400
            except Exception as e:
                return jsonify({"error": f"Task processing error: {str(e)}"}), 500
        except Exception as e:
            return jsonify({"error": f"Celery error: {str(e)}"}), 500
    else:
        # Run synchronously in the same process (blocking)
        # This is useful for development where Redis is not available
        try:
            result = compile_latex_task(latex_code, font_name, job_id)
            if isinstance(result, dict) and result.get('status') == 'success':
                return send_file(result['pdf_path'], mimetype='application/pdf')
            else:
                return jsonify({"error": "Compilation failed", "log": result.get('log')}), 400
        except Exception as e:
            return jsonify({"error": f"Processing error: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

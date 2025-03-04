from flask import Flask, jsonify, request
from flask_cors import CORS

import google.generativeai as genai

from constants import *


genai.configure(api_key=API_KEY)

model = genai.GenerativeModel('gemini-1.5-flash')

def query_gemini(log_content):
    response = model.generate_content(PROMPT % log_content)
    return response.text

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing

@app.route('/api/get-sensitive-info', methods=['POST'])
def get_sensitive_info():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    log = request.files['file']
    if log.filename == '':
        return jsonify({"error": "No file selected"}), 400
    if not log.filename.lower().endswith('.txt'):
        return jsonify({"error": "Only .txt files are allowed"}), 400

    log_text = log.read().decode("utf-8")
    
    sensitive_info = query_gemini(log_text)

    return jsonify({
        'message': 'File Processed Successfully!',
        'sensitive_info': sensitive_info
    })


@app.route('/api/data')
def get_data():
    return jsonify({"message": "Hello from Flask backend"})


if __name__ == '__main__':
    app.run(debug=True)

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing

@app.route('/api/data')
def get_data():
    return jsonify({"message": "Hello from Flask backend"})

@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file part in the request"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    if not file.filename.lower().endswith('.txt'):
        return jsonify({"error": "Only .txt files are allowed"}), 400
    try:
        content = file.read().decode('utf-8')
    except Exception as e:
        return jsonify({"error": "Could not read file: " + str(e)}), 400

    # Optionally, you can save the file to disk here if needed.
    return jsonify({
        "message": "File uploaded successfully",
        "file_content": content
    })

if __name__ == '__main__':
    app.run(debug=True)

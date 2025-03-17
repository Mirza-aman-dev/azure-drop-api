from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/upload', methods=['POST'])
def upload_files():
    try:
        # Get username from form data
        username = request.form.get('username')
        
        # Get files from request
        uploaded_files = request.files.getlist('files')
        
        # Prepare files for forwarding
        files = []
        for file in uploaded_files:
            file_type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" if file.filename.endswith('.xlsx') else 'text/csv'
            files.append(('files', (file.filename, file.stream, file_type)))
        
        # Prepare payload
        payload = {'username': username}
        
        # Forward to Azure Function
        azure_url = "https://newtestbb.azurewebsites.net/api/stbbui"
        response = requests.post(azure_url, files=files, data=payload)
        
        return jsonify({
            'status': 'success',
            'message': 'Files uploaded successfully',
            'azure_response': response.text
        }), response.status_code

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True)
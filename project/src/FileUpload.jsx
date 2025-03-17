import React, { useState } from 'react';

const FileUpload = () => {
    const [files, setFiles] = useState([]);
    const [username, setUsername] = useState('');
    const [message, setMessage] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = (e) => {
        setFiles([...e.target.files]); // Convert FileList to an array
    };

    const handleUpload = async () => {
        if (!files.length) {
            setMessage('Please select files to upload');
            return;
        }

        const formData = new FormData();
        formData.append('username', username);

        // Append all selected files
        files.forEach(file => formData.append('files', file));

        setIsUploading(true);
        try {
            const response = await fetch('https://michumon.pythonanywhere.com/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (response.ok) {
                setMessage(`Upload successful! Azure response: ${data.azure_response}`);
                setFiles([]); // Clear selected files after upload
            } else {
                setMessage(`Error: ${data.message}`);
            }
        } catch (error) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="file-upload-container">
            <h2>File Upload</h2>
            <div>
                <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>
            <div>
                <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    id="file-input"
                    style={{ display: 'none' }}
                />
                <label htmlFor="file-input" className="file-select-button">
                    Select Files
                </label>
                <div className="file-list">
                    {files.length > 0 ? (
                        <ul>
                            {files.map((file, index) => (
                                <li key={index}>{file.name}</li>
                            ))}
                        </ul>
                    ) : (
                        <span>No files selected</span>
                    )}
                </div>
            </div>
            <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="upload-button"
            >
                {isUploading ? 'Uploading...' : 'Upload Files'}
            </button>
            {message && <div className="message">{message}</div>}
        </div>
    );
};

export default FileUpload;

# azure-drop-api

Small upload relay: a React frontend collects spreadsheet/CSV files and a username, and a Flask API forwards them to an Azure Function for processing. Run the backend with python app.py and the frontend with npm start inside project/. The Azure Function URL is currently hardcoded in app.py — move it to an environment variable before deploying.

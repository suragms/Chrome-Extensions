# Development Guide

## 1. Backend Setup (Node.js)

The backend handles AI generation requests to keep API keys secure.

1.  **Navigate to the server directory**:
    ```bash
    cd server
    ```
2.  **Install dependencies** (if not done already):
    ```bash
    npm install
    ```
3.  **Start the server**:
    ```bash
    npm start
    # Output: Server running on http://localhost:3000
    ```

## 2. Chrome Extension Setup

1.  Open Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** (toggle in the top-right corner).
3.  Click **Load unpacked**.
4.  Select the `chrome-extension` folder from this project (`d:\surag_projects\custom-app4\chrome-extension`).
5.  The extension **AI Productivity Toolkit** should appear in your list.

## 3. Testing

1.  **Pin the extension** to your browser toolbar for easy access.
2.  **Open the popup**: Click the extension icon.
3.  **Test Email/LinkedIn**:
    - Enter a prompt.
    - Click "Generate".
    - You should see a "Generating..." state followed by the result (fetched from your local backend).
4.  **Test WhatsApp**:
    - Go to the WhatsApp tab.
    - Upload a CSV with `Name,Phone` columns.
    - Click "Start Sending".
5.  **Test OCR**:
    - Click "Capture Selection".
    - Select an area on the screen.
    - The mock text result should be processed.

## 4. UI Preview (Optional)

To quickly view the popup UI without reloading the extension:

1.  Run the HTTP server in the extension folder:
    ```bash
    cd chrome-extension
    npx http-server . -p 8080
    ```
2.  Open `http://localhost:8080/popup.html`.
    *Note: API calls will work if the backend is running, but Chrome-specific APIs (tabs, storage) will fail.*

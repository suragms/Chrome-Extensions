# 🚀 AI Productivity Toolkit - Chrome Extension

**Build once. Scale globally. Generate passive income.**

This is a powerful Chrome Extension designed to boost productivity for professionals like Sales teams, Recruiters, and Business owners. It leverages AI (via Groq/Gemini APIs) to automate daily tasks.

![Extension Preview](chrome-extension/icons/icon128.png)

## ✨ key Features

### 1. ✍️ AI Email Writer
- Generate professional emails instantly based on a short prompt.
- Customize tone (Professional, Casual, Persuasive, etc.).
- Powered by advanced LLMs for high-quality output.

### 2. 💼 LinkedIn Message Generator
- Craft personalized connection requests and outreach messages.
- Context-aware generation based on LinkedIn profiles.
- Helps improve response rates for networking.

### 3. 📩 WhatsApp Bulk Sender
- Send messages to multiple contacts efficiently using a CSV file.
- Automated sending with customizable delays to prevent spam flags.
- Real-time status tracking.

### 4. 📸 Screenshot to Text (OCR)
- Extract text from any part of your screen instantly.
- Perfect for copying text from images, videos, or protected documents.
- Uses advanced Optical Character Recognition.

---

## 🛠️ Tech Stack

- **Frontend**: Chrome Extension Manifest V3 (HTML, CSS, JavaScript)
- **Backend**: Node.js, Express.js
- **AI Integration**:
  - **Groq API** (Llama 3 70B) for ultra-fast text generation.
  - **Google Gemini API** (fallback/alternative).
- **Styling**: Vanilla CSS for lightweight performance.

---

## 🚀 Getting Started

To run this project locally, follow our detailed **[Development Guide](DEVELOPMENT.md)**.

### Quick Setup:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/suragms/Chrome-Extensions.git
    cd Chrome-Extensions
    ```

2.  **Start the Backend**:
    ```bash
    cd server
    npm install
    # Create .env file with your API keys (see server/.env.example)
    npm start
    ```

3.  **Load the Extension**:
    - Open Chrome -> `chrome://extensions`
    - Enable **Developer Mode**.
    - Click **Load Unpacked** and select the `chrome-extension` folder.

---

## ☁️ Deployment

Want to host the backend and publish the extension? Check out our **[Hosting Guide](HOSTING.md)** for step-by-step instructions on deploying to Render/Railway and submitting to the Chrome Web Store.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 👨‍💻 Author

**Surag**  
Full Stack Developer | AI Enthusiast  
📧 Email: officialsurag@gmail.com  
🔗 LinkedIn: [linkedin.com/in/suragms](https://linkedin.com/in/suragms)  
🐙 GitHub: [github.com/suragms](https://github.com/suragms)

---

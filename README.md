# 🤖 Vito AI Chatbot

**Vito AI Chatbot** is a fast, responsive, and highly interactive chat application that brings the power of multiple leading AI models into a single, seamless interface. 

Built with modern Front-End technologies and containerized for flawless deployment, this project demonstrates robust API integration, clean component architecture, and production-ready DevOps practices.

🔗 **[https://vito-ai-chatbot-lake.vercel.app/](#)** | 💻 **[http://github.com/mostafa-512/Vito-AI-Chatbot](#)**

---

## ✨ Application Features

* **🧠 Multi-Model AI Integration:** Seamlessly switch between three powerhouse AI providers:
    * OpenAI (GPT-4)
    * Google Gemini (2.5 Flash)
    * DeepSeek AI
* **⚡ Real-Time Streaming:** Enjoy a natural conversational experience with character-by-character response streaming.
* **🎨 Optimized Front-End:** Built with React.js and Vite for lightning-fast performance, hot-module replacement, and a highly responsive user interface.
* **🏗️ Clean Architecture:** Highly organized, modular codebase utilizing independent React Components for easy scalability.
* **🔐 Secure Configuration:** API keys and sensitive data are strictly managed via environment variables (`.env`).

---

## 🐳 Docker Features (The infrastructure)

This application is packaged using a **Multi-Stage Docker Build**, ensuring maximum efficiency and security for production environments:

* **Stage 1 (Builder):** Uses `node:latest` to securely install dependencies and compile the Vite project into static files (`/dist`).
* **Stage 2 (Production):** Discards all heavy Node.js tooling and source code, using a lightweight `nginx:alpine` image to serve the compiled application.
* **Result:** An incredibly small, secure, and fast-loading final container image.

---

## 🚀 Getting Started with Docker

You can run this entire application locally in seconds using Docker.

### 1. Clone the repository
```bash
git clone [https://github.com/mostafa-512/vito-chatbot-docker.git](https://github.com/mostafa-512/vito-chatbot-docker.git)
cd vito-chatbot
```
---
### **2\. Set up your Environment Variables**

Create a `.env` file in the root directory and add your API keys:

```bash  
VITE_OPENAI_API_KEY=your_openai_key_here  
VITE_GEMINI_API_KEY=your_gemini_key_here  
VITE_DEEPSEEK_API_KEY=your_deepseek_key_here
```
---
### **3\. Build the Docker Image**

```bash
docker build -t vito-chatbot:v1 .
```
---
### **4\. Run the Container**

Start the container and map the Nginx port (80) to your local machine (e.g., port 8080).

```bash  
docker run -d --name vito-app -p 8080:80 vito-chatbot:v1
```
🎉 Open your browser and navigate to `http://localhost:8080` to start chatting\!
---
## **👨‍💻 About the Author**

**Mostafa Abdalraheem AboSreea** *Frontend React Developer | Lead Technical Instructor*

This project was built to push the boundaries of combining modern React development with powerful AI APIs, culminating in a production-ready, containerized application.

💼 Always open to feedback, feature ideas, and new opportunities in Front-End development !



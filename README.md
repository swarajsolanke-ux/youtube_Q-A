# 🎥 YouTube Q&A Chatbot

![Python](https://img.shields.io/badge/Python-3.9%2B-blue?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.95%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-0.1%2B-1C3C3C?style=for-the-badge&logo=chainlink&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Run%20Locally-black?style=for-the-badge&logo=ollama&logoColor=white)
![Chrome Extension](https://img.shields.io/badge/Chrome_Extension-v3-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)

> A smart browser extension that lets you chat with any YouTube video using local AI.

## 📖 Overview

**YouTube Q&A Chatbot** is a powerful productivity tool that allows users to ask questions about the content of a YouTube video and get instant, accurate answers. By leveraging the **YouTube Transcript API** and running an **Ollama** LLM locally, it processes video transcripts and provides context-aware responses without relying on expensive external APIs.

The project consists of two main parts:
1.  **Backend API**: A high-performance FastAPI server that handles transcript fetching, vector, and LLM query processing.
2.  **Chrome Extension**: A user-friendly browser popup that interacts with the backend to deliver a seamless chat experience right on the YouTube page.

## ✨ Features

-   **Instant Transcript Analysis**: Automatically fetches and processes transcripts for English and Hindi videos.
-   **Local AI Privacy**: Runs entirely on your machine using **Ollama** (Gemma 2 model) - your data stays with you.
-   **Vector Search**: Uses **ChromaDB** for efficient semantic search within the video content.
-   **Context-Aware**: Answers are strictly based on the video's actual content to reduce hallucinations.
-   **Seamless Integration**: Works directly on the YouTube video page via a Chrome Extension.

## 🛠️ Tech Stack

### Backend
-   **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
-   **LLM & Embeddings**: [Ollama](https://ollama.com/) (using `gemma2:2b` and `nomic-embed-text`)
-   **Orchestration**: [LangChain](https://www.langchain.com/)
-   **Vector Store**: [Chroma](https://www.trychroma.com/)
-   **Transcript**: [YouTube Transcript API](https://pypi.org/project/youtube-transcript-api/)

### Frontend (Extension)
-   **Core**: HTML5, CSS3, JavaScript (ES6+)
-   **Manifest**: V3
-   **Markdown**: `marked.js` for rendering AI responses

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

-   **Python 3.9+** installed.
-   **Ollama** installed and running.
    -   Pull the required models:
        ```bash
        ollama pull gemma2:2b
        ollama pull nomic-embed-text
        ```

### 1. Backend Setup

1.  Clone the repository and navigate to the project folder:
    ```bash
    cd youtube_Q&A
    ```

2.  Create a virtual environment (recommended):
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Start the server:
    ```bash
    python main.py
    ```
    *The server will start at `http://0.0.0.0:8080`.*

### 2. Extension Setup

1.  Open Google Chrome and navigate to `chrome://extensions/`.
2.  Enable **Developer mode** in the top right corner.
3.  Click **Load unpacked**.
4.  Select the `extension` folder inside the `youtube_Q&A` directory.
5.  The **YouTube Q&A Chatbot** icon should now appear in your browser toolbar.

## 📖 Usage

1.  **Start the Backend**: Ensure your FastAPI server is running (`python main.py`).
2.  **Open YouTube**: Go to any YouTube video (e.g., a tutorial or talk).
3.  **Open Extension**: Click the extension icon.
4.  **Ask a Question**: Type your question into the chat box (e.g., "What is the main takeaway?").
5.  **Get Answers**: The AI will analyze the transcript and give you an answer based specifically on that video.

## 📂 Project Structure

```bash
youtube_Q&A/
├── extension/              # Chrome Extension source code
│   ├── icons/              # Extension icons
│   ├── manifest.json       # Extension configuration (V3)
│   ├── popup.html          # Extension UI
│   ├── popup.css           # Styling
│   ├── popup.js            # Frontend logic
│   └── marked.min.js       # Markdown parser
├── main.py                 # Backend API (FastAPI + LangChain)
├── requirements.txt        # Python dependencies
└── README.md               # Project documentation
```

## 🔌 API Reference

### `POST /ask`

Processes a question for a specific video.

**Request Body:**
```json
{
  "video_id": "string",  // The YouTube Video ID
  "question": "string"   // The user's question
}
```

**Response:**
```json
{
  "answer": "string"     // The AI generated answer
}
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and create a pull request for any feature updates or bug fixes.

---

Made with ❤️ by [Your Name]

document.addEventListener('DOMContentLoaded', async () => {
    const chatHistory = document.getElementById('chat-history');
    const questionInput = document.getElementById('question-input');
    const sendBtn = document.getElementById('send-btn');
    const statusDiv = document.getElementById('status');
    
    let videoId = null;

    // Get current tab URL and extract Video ID
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab && tab.url && tab.url.includes('youtube.com/watch')) {
            const urlParams = new URLSearchParams(new URL(tab.url).search);
            videoId = urlParams.get('v');
            
            if (videoId) {
                statusDiv.innerText = 'Connected to Video';
                statusDiv.classList.add('connected');
                // Optional: Wake up backend or check connection here
            } else {
                showError('Could not find video ID.');
            }
        } else {
            showError('Not a YouTube video page.');
        }
    } catch (e) {
        showError('Error connecting to page.');
        console.error(e);
    }

    // Event Listeners
    sendBtn.addEventListener('click', sendMessage);
    questionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    async function sendMessage() {
        const question = questionInput.value.trim();
        if (!question || !videoId) return;

        // UI Updates
        addMessage(question, 'user',true);
        questionInput.value = '';
        questionInput.disabled = true;
        sendBtn.disabled = true;
        
        const loadingId = addLoadingIndicator();
        payload={
            video_id: videoId,
            question: question
        }
        console.log("Sending payload:",payload);
        try {
            const response = await fetch('http://localhost:8080/ask', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            console.log("response data:",data);
            
            // Remove loading and show answer
            removeMessage(loadingId);
            if (data.answer) {
                addMessage(data.answer, 'bot',true);
            } else if (data.error) {
                addMessage(`Error: ${data.error}`, 'bot');
            }

        } catch (error) {
            removeMessage(loadingId);
            addMessage('Error: Could not connect to the assistant server. Make sure main.py is running.', 'bot');
            console.error('Error:', error);
        } finally {
            questionInput.disabled = false;
            sendBtn.disabled = false;
            // questionInput.focus();
        }
    }

    // function addMessage(text, sender) {
    //     const div = document.createElement('div');
    //     div.classList.add('message', `${sender}-message`);
    //     div.textContent = text;
    //     chatHistory.appendChild(div);
    //     chatHistory.scrollTop = chatHistory.scrollHeight;
    //     return div;
    // }

    function addMessage(text, sender, isMarkdown = false) {
    const div = document.createElement("div");
    div.className = sender;

    if (isMarkdown) {
        div.innerHTML = marked.parse(text);   // <-- convert Markdown to HTML
    } else {
        div.textContent = text;
    }

    chatHistory.appendChild(div);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}


    function addLoadingIndicator() {
        const id = 'loading-' + Date.now();
        const div = document.createElement('div');
        div.id = id;
        div.classList.add('message', 'bot-message');
        div.innerHTML = `
            <div class="loading-dots">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        `;
        chatHistory.appendChild(div);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function showError(msg) {
        statusDiv.innerText = msg;
        statusDiv.classList.add('error');
        questionInput.disabled = true;
        sendBtn.disabled = true;
        addMessage(msg, 'bot');
    }
});

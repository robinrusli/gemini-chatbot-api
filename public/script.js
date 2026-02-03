document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');


    form.addEventListener('submit', async (event) => {
        event.preventDefault();


        const userMessage = input.value.trim();
        if (!userMessage) return;


        // Add user message to chat box
        addMessage('user', userMessage);
        input.value = '';


        // Add "Thinking..." message
        const thinkingMessage = addMessage('bot', 'Thinking...');


        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    conversation: [{ role: 'user', text: userMessage }],
                }),
            });


            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }


            const data = await response.json();


            if (data && data.result) {
                thinkingMessage.textContent = data.result; // Replace "Thinking..." with the actual response
            } else {
                thinkingMessage.textContent = 'Sorry, no response received.';
            }
        } catch (error) {
            console.error('Failed to get response from server:', error);
            thinkingMessage.textContent = 'Failed to get response from server.';
        }
    });


    function addMessage(role, content) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', role);
        messageElement.textContent = content;
        chatBox.appendChild(messageElement);
        scrollToBottom();
        return messageElement;
    }


    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});

const chatLog = document.getElementById('chat-log');

function sendMessage() {
  const userInput = document.getElementById('user-input').value.trim();
  if (userInput === '') return;

  // Append user's message
  appendMessage('You', userInput, 'user');

  // Simulate bot typing with delay
  setTimeout(() => {
    const botResponse = generateResponse(userInput);
    appendMessage('Bot', botResponse, 'bot');
  }, 1000);

  // Clear input
  document.getElementById('user-input').value = '';
}

function appendMessage(sender, message, type) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', type);
  messageDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
  chatLog.appendChild(messageDiv);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function generateResponse(input) {
  const lowerInput = input.toLowerCase();
  if (lowerInput.includes('hello')) {
    return 'Hi there! 👋 How can I help you today?';
  } else if (lowerInput.includes('help')) {
    return 'Sure! 🤖 Ask me anything about this project.';
  } else if (lowerInput.includes('bye')) {
    return 'Goodbye! Have an amazing day! 🌟';
  } else if (lowerInput.includes('name')) {
    return "I'm your friendly AI assistant! 🤖";
  } else {
    return "I'm still learning! Could you please rephrase that?";
  }
}

// Theme toggle functionality
function toggleTheme() {
  document.body.classList.toggle('dark-theme');
}

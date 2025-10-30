import React, { useState } from "react";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // TODO: Implement AI chat functionality
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
    };

    setChatHistory([...chatHistory, newMessage]);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <div className="chat-history">
        {chatHistory.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message ${
              msg.sender === "user" ? "user-message" : "ai-message"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about pet care..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default AIChat;

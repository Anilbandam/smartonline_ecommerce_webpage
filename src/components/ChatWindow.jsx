
import { useState, useRef } from "react";
import Message from "./Message";

function ChatWindow({
  contact,
  messages,
  sendMessage,
  deleteMessage,
  editMessage,
  clearConversation,
  searchMessage,
  setSearchMessage,
  bottomRef,
  darkMode,
  setDarkMode
}) {

  const [input, setInput] = useState("");

  const inputRef = useRef(null);

  // Send message
  const handleSend = () => {
    if (!input.trim()) return;

    sendMessage(input);
    setInput("");
    inputRef.current?.focus();
  };

  // Enter key to send
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Add emoji
  const addEmoji = () => {
    setInput(prev => prev + " 😊");
    inputRef.current?.focus();
  };

  // Search messages in current conversation
  const filteredMessages = messages.filter(message =>
    message.text.toLowerCase().includes(
      searchMessage.toLowerCase()
    )
  );

  return (
    <div className="chat-window">

      {contact ? (
        <>

          {/* Chat Header */}
          <div className="chat-header">

            <div className="header-user">
              <div className="avatar">
                {contact.avatar}
              </div>

              <div>
                <h3>{contact.name}</h3>
                <small>
                  {contact.online ? "Online" : "Offline"}
                </small>
              </div>
            </div>

            <div className="header-actions">
              <button onClick={() => setDarkMode(prev => !prev)}>
                {darkMode ? "☀️" : "🌙"}
              </button>

              <button onClick={clearConversation}>
                Clear Chat
              </button>
            </div>

          </div>

          {/* Message Search */}
          <div className="message-search">
            <input
              type="text"
              placeholder="Search messages..."
              value={searchMessage}
              onChange={e => setSearchMessage(e.target.value)}
            />

            {searchMessage && (
              <button onClick={() => setSearchMessage("")}>
                ✖
              </button>
            )}
          </div>

          {/* Chat Messages */}
          <div className="messages-container">

            {filteredMessages.length > 0 ? (

              filteredMessages.map(message => (

                <Message
                  key={message.id}
                  message={message}
                  deleteMessage={deleteMessage}
                  editMessage={editMessage}
                />

              ))

            ) : (

              <p className="no-result">
                {messages.length === 0
                  ? "No messages yet. Start a conversation!"
                  : "No matching messages found."}
              </p>

            )}

            <div ref={bottomRef}></div>

          </div>

          {/* Message Input */}
          <div className="message-input">

            <button onClick={addEmoji}>😊</button>

            <input
              ref={inputRef}
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button onClick={handleSend}>
              Send ➤
            </button>

          </div>

        </>

      ) : (
        <h2>Select a contact to start chatting</h2>
      )}

    </div>
  );
}

export default ChatWindow;

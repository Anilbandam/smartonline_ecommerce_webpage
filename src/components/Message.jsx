
function Message({ message, deleteMessage, editMessage }) {

  const edit = () => {
    const newText = window.prompt(
      "Edit your message:",
      message.text
    );

    if (newText !== null) {
      editMessage(message.id, newText);
    }
  };

  return (
    <div className={`message-row ${message.sender}`}>

      <div className="message-bubble">

        <p>{message.text}</p>

        <div className="message-footer">
          <small>{message.time}</small>

          {message.edited && <small>Edited</small>}
        </div>

        {message.sender === "sent" && (
          <div className="message-actions">
            <button onClick={edit}>✏️</button>

            <button onClick={() =>
              deleteMessage(message.id)
            }>
              🗑️
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default Message;

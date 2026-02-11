import { useState } from 'react';
import './Messages.scss';

const Messages = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Dad', text: 'Hello family ❤️', date: new Date() },
    { id: 2, sender: 'Mom', text: 'Dinner is at 8 PM', date: new Date() },
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    if (editingId) {
      // update message
      setMessages(
        messages.map((msg) =>
          msg.id === editingId ? { ...msg, text: newMessage, date: new Date() } : msg
        )
      );
      setEditingId(null);
    } else {
      // add new message
      setMessages([
        ...messages,
        { id: Date.now(), sender: 'You', text: newMessage, date: new Date() },
      ]);
    }

    setNewMessage('');
  };

  const handleEdit = (msg) => {
    setNewMessage(msg.text);
    setEditingId(msg.id);
  };

  const handleDelete = (id) => {
    setMessages(messages.filter((msg) => msg.id !== id));
  };

  return (
    <div className="messages-page">
      <div className="messages-header">Family Group 💬</div>

      <div className="messages-body">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === 'You' ? 'me' : ''}`}
          >
            <span className="sender">{msg.sender}</span>
            <span className="date">{msg.date.toLocaleString()}</span>
            <p>{msg.text}</p>

            {msg.sender === 'You' && (
              <div className="actions">
                <button onClick={() => handleEdit(msg)}>Edit</button>
                <button onClick={() => handleDelete(msg.id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="messages-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>
          {editingId ? 'Update' : <i className="fa-solid fa-paper-plane"></i>}
        </button>
      </div>
    </div>
  );
};

export default Messages;

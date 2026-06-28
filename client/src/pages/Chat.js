import React, { useState, useEffect, useRef } from 'react';
import { chatAPI, authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { io } from 'socket.io-client';

const Chat = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [showNewChat, setShowNewChat] = useState(false);
  const [socket, setSocket] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.emit('userOnline', user._id);

    newSocket.on('receiveMessage', (message) => {
      if (selectedUser && message.sender === selectedUser._id) {
        setMessages(prev => [...prev, message]);
      }
      fetchConversations();
    });

    return () => newSocket.close();
  }, [user._id, selectedUser]);

  useEffect(() => {
    fetchConversations();
    fetchUsers();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const { data } = await chatAPI.getConversations();
      setConversations(data);
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await authAPI.getFarmers();
      setUsers(data.filter(u => u._id !== user._id));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const { data } = await chatAPI.getMessages(userId);
      setMessages(data);
      setSelectedUser(users.find(u => u._id === userId) || conversations.find(c => c.user._id === userId)?.user);
      setShowNewChat(false);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const { data } = await chatAPI.sendMessage({
        receiverId: selectedUser._id,
        content: newMessage
      });
      
      setMessages(prev => [...prev, data]);
      setNewMessage('');
      
      socket?.emit('sendMessage', {
        senderId: user._id,
        receiverId: selectedUser._id,
        content: newMessage
      });
      
      fetchConversations();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const startNewChat = async (userId) => {
    await fetchMessages(userId);
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="chat-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>💬 Messages</span>
            <button className="btn btn-sm btn-primary" onClick={() => setShowNewChat(true)}>New</button>
          </div>
        </div>
        
        <ul className="conversation-list">
          {conversations.map(conv => (
            <li
              key={conv.user._id}
              className={`conversation-item ${selectedUser?._id === conv.user._id ? 'active' : ''}`}
              onClick={() => fetchMessages(conv.user._id)}
            >
              <div className="conversation-avatar">
                {conv.user.name.charAt(0)}
              </div>
              <div className="conversation-info">
                <div className="conversation-name">{conv.user.name}</div>
                <div className="conversation-preview">
                  {conv.lastMessage.content.substring(0, 30)}...
                </div>
              </div>
              {conv.unread > 0 && (
                <span className="unread-badge">{conv.unread}</span>
              )}
            </li>
          ))}
          
          {conversations.length === 0 && (
            <li style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
              No conversations yet
            </li>
          )}
        </ul>
      </div>

      <div className="chat-main">
        {showNewChat ? (
          <div style={{ padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Start a new conversation</h3>
            <div className="grid grid-2">
              {users.map(u => (
                <div
                  key={u._id}
                  className="card"
                  style={{ cursor: 'pointer', display: 'flex', gap: '1rem', alignItems: 'center' }}
                  onClick={() => startNewChat(u._id)}
                >
                  <div className="conversation-avatar">{u.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: '500' }}>{u.name}</div>
                    <div style={{ fontSize: '0.85rem', color: '#666' }}>{u.farmName || u.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : selectedUser ? (
          <>
            <div style={{ padding: '1rem', borderBottom: '1px solid #e0e0e0', background: '#f9faf9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="conversation-avatar">{selectedUser.name.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight: '600' }}>{selectedUser.name}</div>
                  <div style={{ fontSize: '0.85rem', color: '#666' }}>{selectedUser.farmName || selectedUser.role}</div>
                </div>
              </div>
            </div>
            
            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender._id === user._id ? 'sent' : 'received'}`}>
                  <div className="message-bubble">{msg.content}</div>
                  <div className="message-time">
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <form className="chat-input" onSubmit={sendMessage}>
              <input
                type="text"
                className="form-control"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Send</button>
            </form>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>💬</div>
              <h3>Select a conversation</h3>
              <p>Choose from existing chats or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;

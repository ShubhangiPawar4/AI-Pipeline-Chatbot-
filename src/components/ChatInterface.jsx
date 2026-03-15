import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import DOMPurify from 'dompurify';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import './ChatInterface.css';

export default function ChatInterface({ messages, onSendMessage, isProcessing }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="chat-container glass-panel">
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <Sparkles size={48} className="empty-icon animate-float" />
            <h2 className="gradient-text">AI Agent Pipeline</h2>
            <p>Enter a query to start the 5-step refinement process.</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`message-wrapper ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="message-content">
                {msg.role === 'user' ? (
                  <p>{msg.content}</p>
                ) : (
                  <div className="markdown-body">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        
        {isProcessing && (
          <div className="message-wrapper assistant processing">
            <div className="message-avatar">
              <Sparkles size={20} className="icon-glow" />
            </div>
            <div className="message-content processing-content">
              <span>Optimizing response</span>
              <span className="dot-pulse"></span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything... our agents will refine it."
            disabled={isProcessing}
            className="chat-input"
          />
          <button 
            type="submit" 
            className={`send-btn ${input.trim() && !isProcessing ? 'active' : ''}`}
            disabled={!input.trim() || isProcessing}
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

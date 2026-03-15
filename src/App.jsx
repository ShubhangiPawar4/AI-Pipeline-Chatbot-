import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import PipelineVisualizer from './components/PipelineVisualizer';
import { runAgentPipeline } from './services/agentPipeline';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentAgent, setCurrentAgent] = useState(null);
  const [pipelineStatus, setPipelineStatus] = useState({
    clarifier: 'idle',
    researcher: 'idle',
    critic: 'idle',
    refiner: 'idle',
    formatter: 'idle',
  });

  const handleSendMessage = async (content) => {
    // Add user message
    const userMsg = { role: 'user', content };
    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    // Reset pipeline statuses
    setPipelineStatus({
      clarifier: 'idle',
      researcher: 'idle',
      critic: 'idle',
      refiner: 'idle',
      formatter: 'idle',
    });

    try {
      // Run the pipeline
      const finalResponse = await runAgentPipeline(content, (agentId, status) => {
        setCurrentAgent(status === 'active' ? agentId : null);
        setPipelineStatus((prev) => ({
          ...prev,
          [agentId]: status,
        }));
      });

      // Add agent response
      setMessages((prev) => [...prev, { role: 'assistant', content: finalResponse }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '⚠️ **Error**: Failed to complete the pipeline. Please check your API key.' },
      ]);
    } finally {
      setIsProcessing(false);
      setCurrentAgent(null);
    }
  };

  return (
    <div className="app-container">
      {/* Ambient background glows */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>

      <div className="workspace">
        <aside className="sidebar">
          <div className="header-area">
            <div>
              <h1 className="header-title gradient-text">Nexus</h1>
              <p className="header-subtitle">5-Agent AI Pipeline</p>
            </div>
          </div>
          <PipelineVisualizer currentAgent={currentAgent} statusMap={pipelineStatus} />
        </aside>

        <main className="main-content">
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isProcessing={isProcessing} 
          />
        </main>
      </div>
    </div>
  );
}

export default App;

import React from 'react';
import { Bot, CheckCircle2, Circle, Copy, Loader2, Sparkles, User, Search, Edit3, MessageSquare } from 'lucide-react';
import './PipelineVisualizer.css';

const agentIcons = {
  clarifier: Search,
  researcher: Sparkles,
  critic: Edit3,
  refiner: Bot,
  formatter: Copy,
};

const agentNames = {
  clarifier: 'Clarifier Agent',
  researcher: 'Researcher Agent',
  critic: 'Critic Agent',
  refiner: 'Refiner Agent',
  formatter: 'Formatter Agent',
};

export default function PipelineVisualizer({ currentAgent, statusMap }) {
  const agents = ['clarifier', 'researcher', 'critic', 'refiner', 'formatter'];

  return (
    <div className="pipeline-container glass-panel">
      <div className="pipeline-header">
        <h3><Sparkles size={18} className="icon-glow" /> AI Pipeline</h3>
        <span className="status-badge">
          {currentAgent ? 'Processing...' : 'Idle'}
        </span>
      </div>
      
      <div className="pipeline-nodes">
        {agents.map((agent, index) => {
          const status = statusMap[agent] || 'idle'; // idle, active, complete, error
          const isLast = index === agents.length - 1;
          const Icon = agentIcons[agent] || Bot;

          return (
            <div key={agent} className={`pipeline-node-wrapper ${status}`}>
              <div className="node-content">
                <div className={`node-icon-box ${status}`}>
                  {status === 'complete' ? (
                    <CheckCircle2 size={20} />
                  ) : status === 'active' ? (
                    <Loader2 size={20} className="spinner" />
                  ) : (
                    <Icon size={20} />
                  )}
                </div>
                <div className="node-details">
                  <h4>{agentNames[agent]}</h4>
                  <p className="status-text">{status}</p>
                </div>
              </div>
              {!isLast && <div className={`node-connector ${status}`} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import "./AIAssistantPanel.css";

const AIAssistantPanel = () => {
  const [selectedTask, setSelectedTask] = useState("Enhance descriptions");
  const [prompt, setPrompt] = useState("");

  return (
    <div className="panel-shell ai-panel">
      <div className="panel-header">
        <div>
          <h2>AI Resume Assistant ✨</h2>
          <p>Improve phrasing, uncover missing skills, and tailor your resume faster.</p>
        </div>
        <span className="status-pill">Backend pending</span>
      </div>
      <div className="ai-tasks-grid">
        <button type="button" className={`ai-task-card ${selectedTask === "Enhance descriptions" ? "active" : ""}`} onClick={() => setSelectedTask("Enhance descriptions")}>
          <strong>Enhance descriptions</strong>
          <span>Stronger action verbs &amp; metrics</span>
        </button>

        <button type="button" className={`ai-task-card ${selectedTask === "Get skill suggestions" ? "active" : ""}`} onClick={() => setSelectedTask("Get skill suggestions")}>
          <strong>Get skill suggestions</strong>
          <span>Match keywords for your role</span>
        </button>

        <button type="button" className={`ai-task-card ${selectedTask === "Analyze job match" ? "active" : ""}`} onClick={() => setSelectedTask("Analyze job match")}>
          <strong>Analyze job match</strong>
          <span>Compare against a job description</span>
        </button>

        <button type="button" className={`ai-task-card ${selectedTask === "Write summary" ? "active" : ""}`} onClick={() => setSelectedTask("Write summary")}>
          <strong>Write summary</strong>
          <span>Generate a crisp 2-line intro</span>
        </button>
      </div>

      <div className="ai-prompt-box">
        <textarea
          rows="3"
          placeholder="Paste a bullet point, summary, or job description here..."
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
        <div className="ai-prompt-footer">
          <span className="hint-text">AI generation will be available when an ASP.NET endpoint is connected.</span>
          <button type="button" className="btn-primary" disabled title="Connect an AI backend to enable generation">
            Generate Suggestions
          </button>
        </div>
      </div>


      <div className="ai-results">
        <h3>AI suggestions</h3>
        <div className="suggestion-card backend-pending">
          <p>Generated recommendations will appear here after the AI service is connected. No example results are shown as if they were generated.</p>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPanel;

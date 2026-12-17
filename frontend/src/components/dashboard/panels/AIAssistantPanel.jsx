import React from "react";
import "./AIAssistantPanel.css";

const AIAssistantPanel = () => {
  return (
    <div className="panel-shell ai-panel">
      <div className="panel-header">
        <div>
          <h2>AI Resume Assistant ✨</h2>
          <p>Improve phrasing, uncover missing skills, and tailor your resume faster.</p>
        </div>
        <span className="status-pill">Ready</span>
      </div>
      <div className="ai-tasks-grid">
        <button type="button" className="ai-task-card active">
          <strong>Enhance descriptions</strong>
          <span>Stronger action verbs &amp; metrics</span>
        </button>

        <button type="button" className="ai-task-card">
          <strong>Get skill suggestions</strong>
          <span>Match keywords for your role</span>
        </button>

        <button type="button" className="ai-task-card">
          <strong>Analyze job match</strong>
          <span>Compare against a job description</span>
        </button>

        <button type="button" className="ai-task-card">
          <strong>Write summary</strong>
          <span>Generate a crisp 2-line intro</span>
        </button>
      </div>

      <div className="ai-prompt-box">
        <textarea
          rows="3"
          placeholder="Paste a bullet point, summary, or job description here..."
        />
        <div className="ai-prompt-footer">
          <span className="hint-text">Tip: Connects to your ASP.NET AI endpoint</span>
          <button type="button" className="btn-primary">
            Generate Suggestions →
          </button>
        </div>
      </div>


      <div className="ai-results">
        <h3>Suggested Improvements</h3>
        <div className="suggestion-list">
          <div className="suggestion-card">
            <div className="suggestion-top">
              <span className="suggestion-badge">Bullet Rewrite</span>
              <button type="button" className="btn-soft">
                Apply
              </button>
            </div>
            <p className="suggestion-before">
              Worked on building the frontend for the college project.
            </p>
            <p className="suggestion-after">
              Engineered a responsive React frontend, reducing page load time by 30%.
            </p>
          </div>

          <div className="suggestion-card">
            <div className="suggestion-top">
              <span className="suggestion-badge">Skill Gap</span>
              <button type="button" className="btn-soft">
                Apply
              </button>
            </div>
            <p className="suggestion-before">Target Role: Software Developer</p>
            <p className="suggestion-after">
              Consider adding: REST APIs, Git, SQL, and TypeScript.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPanel;

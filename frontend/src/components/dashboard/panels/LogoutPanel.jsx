import React from "react";
import "./LogoutPanel.css";

const LogoutPanel = ({ onCancel, onConfirm }) => {
  return (
    <div className="logout-overlay">
      <div className="logout-card">
        <div className="logout-icon-circle">
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
            <polyline points="15 16 19 12 15 8" />
            <line x1="19" y1="12" x2="9" y2="12" />
          </svg>
        </div>

        <h2>Log out of ResumeX?</h2>
        <p>
          You can sign back in anytime. Resume drafts stored on this device are not sent to an account yet.
        </p>

        <div className="logout-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Stay Signed In
          </button>
          <button type="button" className="btn-logout" onClick={onConfirm}>
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutPanel;

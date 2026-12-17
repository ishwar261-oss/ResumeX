import React from "react";
import "./SettingsPanel.css";

const SettingsPanel = () => {
  return (
    <div className="settings-panel">
      <div className="panel-header">
        <div>
          <h2>Settings</h2>
          <p>Customize your editor defaults, AI behavior, and PDF export preferences.</p>
        </div>
      </div>

      {/* Editor & Export */}
      <div className="settings-section">
        <h3>Editor &amp; Export</h3>

        <div className="setting-row">
          <div>
            <strong>Default Template</strong>
            <p>Template pre-selected when creating a new resume</p>
          </div>
          <select className="setting-select" defaultValue="classic-professional">
            <option value="classic-professional">Classic Professional</option>
            <option value="modern-minimalist">Modern Minimalist</option>
            <option value="creative-entry-level">Creative Entry-Level</option>
            <option value="executive-simple">Executive Simple</option>
          </select>
        </div>

        <div className="setting-row">
          <div>
            <strong>Default PDF Page Size</strong>
            <p>Paper format used when downloading resumes</p>
          </div>
          <select className="setting-select" defaultValue="A4">
            <option value="A4">A4 (Standard)</option>
            <option value="Letter">US Letter</option>
          </select>
        </div>
      </div>
    <div className="settings-section">
        <h3>Smart Features</h3>

        <div className="setting-row">
          <div>
            <strong>Auto-Save Changes</strong>
            <p>Automatically sync resume edits to your account</p>
          </div>
          <button type="button" className="toggle-switch on" aria-label="Auto-save toggle">
            <span className="toggle-knob" />
          </button>
        </div>

        <div className="setting-row">
          <div>
            <strong>Inline AI Tips</strong>
            <p>Show live wording and skill recommendations while editing</p>
          </div>
          <button type="button" className="toggle-switch on" aria-label="Inline AI tips toggle">
            <span className="toggle-knob" />
          </button>
        </div>

        <div className="setting-row">
          <div>
            <strong>Email Notifications</strong>
            <p>Receive template updates and resume review reminders</p>
          </div>
          <button type="button" className="toggle-switch" aria-label="Email notifications toggle">
            <span className="toggle-knob" />
          </button>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-primary">
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;

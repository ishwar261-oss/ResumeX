import React, { useState } from "react";
import "./SettingsPanel.css";

const SETTINGS_KEY = "resumex-editor-settings";
const defaultSettings = {
  template: "editorial",
  pageSize: "A4",
  autoSave: true,
  inlineAi: true,
  emailNotifications: false,
};

function readSettings() {
  const saved = localStorage.getItem(SETTINGS_KEY);
  if (!saved) return defaultSettings;
  try {
    return { ...defaultSettings, ...JSON.parse(saved) };
  } catch (error) {
    console.error("Unable to read saved editor settings.", error);
    return defaultSettings;
  }
}

const SettingsPanel = () => {
  const [settings, setSettings] = useState(readSettings);
  const [saveMessage, setSaveMessage] = useState("");

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaveMessage("");
  };

  const toggleSetting = (key) => updateSetting(key, !settings[key]);

  const saveSettings = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      window.dispatchEvent(new CustomEvent("resumex-settings-updated", { detail: settings }));
      setSaveMessage("Settings saved in this browser. Account sync requires backend integration.");
    } catch (error) {
      console.error("Unable to save editor settings.", error);
      setSaveMessage("Settings could not be saved in this browser.");
    }
  };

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
            <p>Recommended template shown first in the template gallery</p>
          </div>
          <select className="setting-select" value={settings.template} onChange={(event) => updateSetting("template", event.target.value)}>
            <option value="editorial">Classic Editorial</option>
            <option value="bold">Bold Creative</option>
            <option value="minimal">Minimal Professional</option>
            <option value="wave">Creative Wave</option>
          </select>
        </div>

        <div className="setting-row">
          <div>
            <strong>Default PDF Page Size</strong>
            <p>Paper format used when downloading resumes</p>
          </div>
          <select className="setting-select" value={settings.pageSize} onChange={(event) => updateSetting("pageSize", event.target.value)}>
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
            <p>Keep resume drafts automatically in this browser</p>
          </div>
          <button type="button" className={`toggle-switch ${settings.autoSave ? "on" : ""}`} aria-label="Auto-save toggle" aria-pressed={settings.autoSave} onClick={() => toggleSetting("autoSave")}>
            <span className="toggle-knob" />
          </button>
        </div>

        <div className="setting-row">
          <div>
            <strong>Inline AI Tips</strong>
            <p>AI tips will be available when the AI service is connected</p>
          </div>
          <button type="button" className={`toggle-switch ${settings.inlineAi ? "on" : ""}`} aria-label="Inline AI tips toggle" aria-pressed={settings.inlineAi} onClick={() => toggleSetting("inlineAi")}>
            <span className="toggle-knob" />
          </button>
        </div>

        <div className="setting-row">
          <div>
            <strong>Email Notifications</strong>
            <p>Email reminders require account and notification services</p>
          </div>
          <button type="button" className={`toggle-switch ${settings.emailNotifications ? "on" : ""}`} aria-label="Email notifications toggle" aria-pressed={settings.emailNotifications} onClick={() => toggleSetting("emailNotifications")}>
            <span className="toggle-knob" />
          </button>
        </div>
      </div>

      <div className="form-actions">
        {saveMessage && <p className="settings-save-message" role="status">{saveMessage}</p>}
        <button type="button" className="btn-primary" onClick={saveSettings}>
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;

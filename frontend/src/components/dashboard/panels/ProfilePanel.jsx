import React from "react";
import "./ProfilePanel.css";

const ProfilePanel = () => {
  return (
    <div className="profile-panel">
      <div className="panel-header">
        <div>
          <h2>Profile</h2>
          <p>Update your default contact info used across new resumes.</p>
        </div>
      </div>


      <div className="profile-banner">
        <div className="profile-avatar">
          <span>I</span>
        </div>
        <div className="profile-banner-info">
          <h3>User</h3>
          <p>Student</p>
        </div>
        <button type="button" className="btn-outline">
          Change Photo
        </button>
      </div>


      <div className="profile-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" defaultValue="User" />
          </div>

          <div className="form-group">
            <label>Professional Headline</label>
            <input
              type="text"
              placeholder="e.g. Software Developer"
              defaultValue="Student"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" defaultValue="user@example.com" />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="+91 00000 00000" defaultValue="+91 xxxxx 43210" />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="City, Country" defaultValue="City, India" />
          </div>

          <div className="form-group">
            <label>LinkedIn URL</label>
            <input type="text" placeholder="linkedin.com/in/username" defaultValue="linkedin.com/in/user" />
          </div>
        </div>

        <div className="form-group">
          <label>GitHub / Portfolio</label>
          <input type="text" placeholder="github.com/username" defaultValue="github.com/user" />
        </div>

        <div className="form-group">
          <label>Default Short Bio</label>
          <textarea
            rows="3"
            placeholder="Write a short intro about yourself..."
            defaultValue="Passionate about full-stack development with React and ASP.NET."
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-primary">
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;

import React, { useRef, useState } from "react";
import "./ProfilePanel.css";

const initialProfile = {
  name: "User",
  headline: "Student",
  email: "user@example.com",
  phone: "+91 xxxxx 43210",
  location: "City, India",
  linkedin: "linkedin.com/in/user",
  portfolio: "github.com/user",
  bio: "Passionate about full-stack development with React and ASP.NET.",
};

const ProfilePanel = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [photo, setPhoto] = useState("");
  const [notice, setNotice] = useState("");
  const photoInput = useRef(null);
  const update = (key) => (event) => {
    setProfile((current) => ({ ...current, [key]: event.target.value }));
    setNotice("");
  };
  const saveProfile = (event) => {
    event.preventDefault();
    setNotice("Profile changes are ready to sync; account persistence requires backend integration.");
  };
  const updatePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1.5 * 1024 * 1024) {
      setNotice("Choose an image smaller than 1.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.onerror = () => setNotice("The selected photo could not be loaded.");
    reader.readAsDataURL(file);
  };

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
          {photo ? <img src={photo} alt="Profile" /> : <span>{profile.name.slice(0, 1)}</span>}
        </div>
        <div className="profile-banner-info">
          <h3>{profile.name}</h3>
          <p>{profile.headline}</p>
        </div>
        <button type="button" className="btn-outline" onClick={() => photoInput.current?.click()}>
          Change Photo
        </button>
        <input ref={photoInput} type="file" accept="image/*" hidden onChange={updatePhoto} />
      </div>

      <form className="profile-form" onSubmit={saveProfile}>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" value={profile.name} onChange={update("name")} />
          </div>

          <div className="form-group">
            <label>Professional Headline</label>
            <input
              type="text"
              placeholder="e.g. Software Developer"
              value={profile.headline}
              onChange={update("headline")}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" value={profile.email} onChange={update("email")} />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="+91 00000 00000" value={profile.phone} onChange={update("phone")} />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="City, Country" value={profile.location} onChange={update("location")} />
          </div>

          <div className="form-group">
            <label>LinkedIn URL</label>
            <input type="text" placeholder="linkedin.com/in/username" value={profile.linkedin} onChange={update("linkedin")} />
          </div>
        </div>

        <div className="form-group">
          <label>GitHub / Portfolio</label>
          <input type="text" placeholder="github.com/username" value={profile.portfolio} onChange={update("portfolio")} />
        </div>

        <div className="form-group">
          <label>Default Short Bio</label>
          <textarea
            rows="3"
            placeholder="Write a short intro about yourself..."
            value={profile.bio}
            onChange={update("bio")}
          />
        </div>

        <div className="form-actions">
          {notice && <p role="status">{notice}</p>}
          <button type="submit" className="btn-primary">
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfilePanel;

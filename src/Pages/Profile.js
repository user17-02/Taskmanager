import React, { useContext, useState } from "react";
import { AuthContext } from "../App";
import "./Profile.css";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="profile-page">
      <div className="profile-card">
        {/* Avatar */}
        <div className="profile-avatar">
          {user?.username?.charAt(0).toUpperCase()}
        </div>

        {/* Info */}
        <h2 className="profile-name">{user?.username}</h2>
        <p className="profile-email">{user?.email}</p>

        {/* Only Change Password Action */}
        <div className="profile-actions">
          <button
            className="btn-secondary"
            onClick={() => setShowPassword(!showPassword)}
          >
            Change Password
          </button>
        </div>

        {/* Change Password Form */}
        {showPassword && (
          <form className="password-form">
            <h3>Change Password</h3>
            <label>Old Password</label>
            <input type="password" />
            <label>New Password</label>
            <input type="password" />
            <label>Confirm Password</label>
            <input type="password" />
            <button type="submit">Update Password</button>
          </form>
        )}
      </div>
    </div>
  );
}

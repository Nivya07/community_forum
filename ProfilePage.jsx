import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaCalendar, FaSignOutAlt, FaFileAlt, FaUserCircle } from 'react-icons/fa';

const ProfilePage = ({ navigate, currentUser, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');

  if (!currentUser) {
    return (
      <div className="card">
        <h2>Please login to view profile</h2>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('login')}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="profile-header">
        <div className="profile-info">
          <div className="profile-avatar">
            <FaUserCircle />
          </div>
          <div className="profile-details">
            <h1>{currentUser.name}</h1>
            <p className="profile-email">
              <FaEnvelope /> {currentUser.email}
            </p>
            <p className="profile-join">
              <FaCalendar /> Member since {currentUser.joinDate}
            </p>
          </div>
          <button 
            className="btn btn-danger"
            onClick={onLogout}
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <FaUser /> Profile
        </button>
        <button 
          className={`tab-btn ${activeTab === 'topics' ? 'active' : ''}`}
          onClick={() => setActiveTab('topics')}
        >
          <FaFileAlt /> My Topics
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'profile' && (
          <div className="card">
            <h3>Account Information</h3>
            <p><strong>Name:</strong> {currentUser.name}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>Member since:</strong> {currentUser.joinDate}</p>
          </div>
        )}

        {activeTab === 'topics' && (
          <div className="card">
            <h3>Topics Created</h3>
            <p>You haven't created any topics yet.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('create')}
            >
              Create Your First Topic
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
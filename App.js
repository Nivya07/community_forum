import React, { useState } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import TopicDetailPage from './pages/TopicDetailPage';
import CreateTopicPage from './pages/CreateTopicPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/Navbar';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentTopicId, setCurrentTopicId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const navigate = (page, topicId = null) => {
    setCurrentPage(page);
    if (topicId) setCurrentTopicId(topicId);
  };

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage navigate={navigate} isLoggedIn={isLoggedIn} currentUser={currentUser} />;
      case 'topic':
        return <TopicDetailPage topicId={currentTopicId} navigate={navigate} isLoggedIn={isLoggedIn} currentUser={currentUser} />;
      case 'create':
        return <CreateTopicPage navigate={navigate} isLoggedIn={isLoggedIn} currentUser={currentUser} />;
      case 'login':
        return <LoginPage navigate={navigate} onLogin={handleLogin} />;
      case 'register':
        return <RegisterPage navigate={navigate} onLogin={handleLogin} />;
      case 'profile':
        return <ProfilePage navigate={navigate} currentUser={currentUser} onLogout={handleLogout} />;
      default:
        return <HomePage navigate={navigate} isLoggedIn={isLoggedIn} currentUser={currentUser} />;
    }
  };

  return (
    <div>
      <Navbar 
        navigate={navigate} 
        isLoggedIn={isLoggedIn} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <div className="container">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
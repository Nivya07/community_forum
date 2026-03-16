import React, { useState } from 'react';

const CreateTopicPage = ({ navigate, isLoggedIn }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      alert('Please login to create a topic');
      navigate('login');
      return;
    }
    if (title.trim() && content.trim()) {
      alert('Topic created successfully!\n\nTitle: ' + title);
      setTitle('');
      setContent('');
      navigate('home');
    }
  };

  return (
    <div>
      <button 
        className="btn btn-primary" 
        style={{ marginBottom: '20px' }}
        onClick={() => navigate('home')}
      >
        ← Back to Topics
      </button>

      <div className="card">
        <h2>Create New Discussion Topic</h2>
        {!isLoggedIn && (
          <div className="alert" style={{backgroundColor: '#fff3cd', color: '#856404', padding: '10px', marginBottom: '20px'}}>
            Please <button onClick={() => navigate('login')} style={{background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer'}}>login</button> to create a topic
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Topic Title:</label>
            <input
              type="text"
              id="title"
              className="form-control"
              placeholder="e.g., How to use React Context API?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content:</label>
            <textarea
              id="content"
              className="form-control"
              placeholder="Write your topic content in detail..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Create Topic
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTopicPage;
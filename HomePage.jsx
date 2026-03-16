import React, { useState } from 'react';
import TopicCard from '../components/TopicCard';
import { FaRocket } from 'react-icons/fa';

const HomePage = ({ navigate }) => {
  const [topics] = useState([
    {
      id: 1,
      title: "Best practices for React Hooks?",
      author: "John Doe",
      upvotes: 15,
      replies: 8,
      content: "I'm new to React Hooks. What are some best practices to follow?",
      date: "2024-03-10"
    },
    {
      id: 2,
      title: "How to implement JWT authentication in MERN?",
      author: "Sarah Chen",
      upvotes: 23,
      replies: 12,
      content: "I need help setting up JWT authentication with React and Express...",
      date: "2024-03-09"
    },
    {
      id: 3,
      title: "MongoDB schema design for nested replies",
      author: "Mike Johnson",
      upvotes: 31,
      replies: 15,
      content: "What's the best way to structure nested replies in MongoDB?",
      date: "2024-03-08"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = topics.filter(topic =>
    topic.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpvote = (topicId) => {
    alert(`Upvoted topic #${topicId}`);
  };

  const handleTopicClick = (topicId) => {
    navigate('topic', topicId);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <h1>Recent Discussions</h1>
        <FaRocket style={{ color: '#3b82f6', fontSize: '2rem' }} />
      </div>
      
      <input
        type="text"
        className="search-bar"
        placeholder="Search topics..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredTopics.map(topic => (
        <TopicCard 
          key={topic.id}
          topic={topic}
          onUpvote={handleUpvote}
          onClick={handleTopicClick}
        />
      ))}

      {filteredTopics.length === 0 && (
        <div className="empty-state">
          <FaRocket />
          <h3>No topics found</h3>
          <p>Try searching with different keywords</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
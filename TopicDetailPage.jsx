import React, { useState } from 'react';

const TopicDetailPage = ({ navigate, topicId }) => {
  const [replyText, setReplyText] = useState('');
  
  const topic = {
    id: topicId,
    title: "Best practices for React Hooks?",
    author: "John Doe",
    upvotes: 15,
    content: "I'm new to React Hooks. What are some best practices to follow? I've heard about useState and useEffect but want to know more about custom hooks and performance optimization. Also, when should I use useMemo and useCallback?",
    date: "2024-03-10"
  };

  const [replies] = useState([
    {
      id: 1,
      author: "Jane Smith",
      content: "Great question! Here are some best practices:\n1. Always use the eslint-plugin-react-hooks\n2. Keep hooks at the top level\n3. Only call hooks from React functions",
      date: "2024-03-10",
      replies: [
        {
          id: 2,
          author: "John Doe",
          content: "Thanks! Which ESLint plugin should I install?",
          date: "2024-03-10",
          replies: [
            {
              id: 4,
              author: "Jane Smith",
              content: "eslint-plugin-react-hooks. It comes with Create React App by default!",
              date: "2024-03-10",
              replies: []
            }
          ]
        }
      ]
    },
    {
      id: 3,
      author: "Mike Johnson",
      content: "Don't forget about custom hooks! They help you reuse logic across components.",
      date: "2024-03-10",
      replies: []
    }
  ]);

  const handleUpvote = () => {
    alert('Topic upvoted!');
  };

  const handleReply = () => {
    if (replyText.trim()) {
      alert('Reply posted: ' + replyText);
      setReplyText('');
    }
  };

  const renderReplies = (replyList) => {
    return replyList.map(reply => (
      <div key={reply.id} className="reply">
        <div className="topic-meta">
          <strong>{reply.author}</strong> replied on {reply.date}
        </div>
        <p style={{ whiteSpace: 'pre-line' }}>{reply.content}</p>
        <button 
          className="upvote-btn" 
          style={{ padding: '2px 10px', fontSize: '0.9rem' }}
          onClick={() => setReplyText(`@${reply.author} `)}
        >
          Reply
        </button>
        {reply.replies.length > 0 && renderReplies(reply.replies)}
      </div>
    ));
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
        <div className="topic-header">
          <h1>{topic.title}</h1>
          <button className="upvote-btn" onClick={handleUpvote}>
            ⬆ Upvote ({topic.upvotes})
          </button>
        </div>
        
        <div className="topic-meta">
          Posted by <strong>{topic.author}</strong> on {topic.date}
        </div>
        
        <p className="topic-content">{topic.content}</p>
      </div>

      <div className="card reply-form">
        <h3>Post a Reply</h3>
        <textarea
          className="form-control"
          placeholder="Write your reply..."
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleReply}>
          Post Reply
        </button>
      </div>

      <div className="card">
        <h3>Replies ({replies.length})</h3>
        {renderReplies(replies)}
      </div>
    </div>
  );
};

export default TopicDetailPage;
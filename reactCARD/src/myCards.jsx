import { useState, useRef } from 'react';

import jackImg from './assets/jack.png';

import './index.css';

function createUser({ name, subtitle, pfp }) {
  return {
    id: crypto.randomUUID(),
    name,
    subtitle,
    pfp,
    score: 0,
    userReaction: null, // 'like', 'dislike', or null
    showComments: false,
    commentInput: '',
    comments: [],
  };
}

export default function MyCards() {
  const [users, setUsers] = useState([
    createUser({
      name: 'Mr. To Be Judged',
      subtitle: 'Sean',
      pfp: jackImg,
    }),
  ]);

  const [newUserName, setNewUserName] = useState('');
  const [newUserSubtitle, setNewUserSubtitle] = useState('');
  const [newUserPfp, setNewUserPfp] = useState(jackImg);
  const fileInputRef = useRef(null);

  const handlePickPfp = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewUserPfp(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const trimmedName = newUserName.trim();
    if (!trimmedName) return;

    setUsers((prev) => [
      ...prev,
      createUser({
        name: trimmedName,
        subtitle: newUserSubtitle.trim() || '(No description)',
        pfp: newUserPfp,
      }),
    ]);

    setNewUserName('');
    setNewUserSubtitle('');
    setNewUserPfp(jackImg);
  };

  const updateUser = (id, updater) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? updater(user) : user))
    );
  };

  const handleLike = (id) => {
    updateUser(id, (user) => {
      if (user.userReaction === 'like') {
        return { ...user, score: user.score - 1, userReaction: null };
      }
      if (user.userReaction === 'dislike') {
        return { ...user, score: user.score + 2, userReaction: 'like' };
      }
      return { ...user, score: user.score + 1, userReaction: 'like' };
    });
  };

  const handleDislike = (id) => {
    updateUser(id, (user) => {
      if (user.userReaction === 'dislike') {
        return { ...user, score: user.score + 1, userReaction: null };
      }
      if (user.userReaction === 'like') {
        return { ...user, score: user.score - 2, userReaction: 'dislike' };
      }
      return { ...user, score: user.score - 1, userReaction: 'dislike' };
    });
  };

  const handleToggleComments = (id) => {
    updateUser(id, (user) => ({ ...user, showComments: !user.showComments }));
  };

  const handleCommentChange = (id, value) => {
    updateUser(id, (user) => ({ ...user, commentInput: value }));
  };

  const handleAddComment = (e, id) => {
    e.preventDefault();
    updateUser(id, (user) => {
      const trimmed = user.commentInput.trim();
      if (!trimmed) return user;
      return {
        ...user,
        comments: [...user.comments, trimmed],
        commentInput: '',
      };
    });
  };

  return (
    <div>
      {/* Add New User Form */}
      <form onSubmit={handleAddUser} style={addUserFormStyle}>
        <img
          src={newUserPfp}
          alt="New user preview"
          onClick={() => fileInputRef.current?.click()}
          title="Click to choose PFP"
          style={{ ...imgStyle, width: '50px', height: '50px', marginBottom: 0, cursor: 'pointer' }}
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handlePickPfp}
          style={{ display: 'none' }}
        />
        <input
          type="text"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
          placeholder="Username..."
          style={inputStyle}
        />
        <input
          type="text"
          value={newUserSubtitle}
          onChange={(e) => setNewUserSubtitle(e.target.value)}
          placeholder="Subtitle (optional)"
          style={inputStyle}
        />
        <button type="submit" style={postBtnStyle}>
          + Add User
        </button>
      </form>

      {/* Render All User Cards */}
      <div style={cardsGridStyle}>
        {users.map((user) => (
          <div key={user.id} style={cardStyle}>
            <img src={user.pfp} alt={user.name} title={user.subtitle} style={imgStyle} />
            <h2>{user.name}</h2>
            <p style={{ color: '#000000' }}>{user.subtitle}</p>

            <div style={statsStyle}>
              <span style={{ color: '#000000' }}>Like Count: {user.score}</span>
            </div>

            <div style={buttonGroupStyle}>
              <button
                onClick={() => handleLike(user.id)}
                title="Like"
                className="icon-btn"
                style={{
                  ...iconBtnStyle,
                  backgroundColor: user.userReaction === 'like' ? '#1b46c6' : '#f0f0f0',
                  borderColor: user.userReaction === 'like' ? '#1b46c6' : '#ccc',
                }}
              >
                👍
              </button>

              <button
                onClick={() => handleDislike(user.id)}
                title="Dislike"
                className="icon-btn"
                style={{
                  ...iconBtnStyle,
                  backgroundColor: user.userReaction === 'dislike' ? '#ff4d4d' : '#f0f0f0',
                  borderColor: user.userReaction === 'dislike' ? '#ff4d4d' : '#ccc',
                }}
              >
                👎
              </button>

              <button
                onClick={() => handleToggleComments(user.id)}
                title="Comment"
                className="icon-btn"
                style={{
                  ...iconBtnStyle,
                  backgroundColor: user.showComments ? '#d0ebff' : '#f0f0f0',
                }}
              >
                💬
              </button>
            </div>

            {user.showComments && (
              <div style={commentBoxStyle}>
                <form onSubmit={(e) => handleAddComment(e, user.id)} style={commentFormStyle}>
                  <input
                    type="text"
                    value={user.commentInput}
                    onChange={(e) => handleCommentChange(user.id, e.target.value)}
                    placeholder="Write a comment..."
                    style={inputStyle}
                  />
                  <button type="submit" style={postBtnStyle}>
                    Post
                  </button>
                </form>

                {user.comments.length === 0 ? (
                  <p style={emptyCommentStyle}>No comments yet.</p>
                ) : (
                  <ul style={commentListStyle}>
                    {user.comments.map((text, index) => (
                      <li key={index} style={commentItemStyle}>
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const addUserFormStyle = {
  display: 'flex',
  gap: '10px',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  marginTop: '24px',
};

const cardsGridStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '20px',
  padding: '10px 20px',
};

const cardStyle = {
  border: '1px solid #44d769',
  borderRadius: '20px',
  padding: '35px',
  width: '350px',
  textAlign: 'center',
  backgroundColor: '#15ac6f',
  margin: '10px 0',
  fontFamily: 'sans-serif',
};

const imgStyle = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  objectFit: 'cover',
  marginBottom: '10px',
};

const statsStyle = {
  margin: '15px 0',
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#333',
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '15px',
  justifyContent: 'center',
};

const iconBtnStyle = {
  width: '45px',
  height: '45px',
  fontSize: '1.5rem',
  border: '1px solid #1e5719',
  borderRadius: '45%',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s ease',
};

const commentBoxStyle = {
  marginTop: '20px',
  paddingTop: '15px',
  borderTop: '1px solid rgba(255, 0, 0, 0.2)',
  textAlign: 'left',
};

const commentFormStyle = {
  display: 'flex',
  gap: '8px',
};

const inputStyle = {
  flex: 1,
  padding: '8px 10px',
  borderRadius: '8px',
  border: '1px solid #000000',
  fontSize: '0.95rem',
};

const postBtnStyle = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid #1c1919',
  backgroundColor: '#f0f0f0',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const emptyCommentStyle = {
  marginTop: '10px',
  fontSize: '0.9rem',
  color: '#222',
};

const commentListStyle = {
  listStyle: 'none',
  padding: 0,
  margin: '12px 0 0',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const commentItemStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.85)',
  color: '#111',
  padding: '8px 10px',
  borderRadius: '8px',
  fontSize: '0.95rem',
  wordBreak: 'break-word',
};
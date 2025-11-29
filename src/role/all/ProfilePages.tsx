import React from 'react';
import { useParams } from 'react-router-dom';

const ProfilePages: React.FC = () => {
  const params = useParams();
  const role = params.role || localStorage.getItem('role') || 'guest';
  const username = params.username || localStorage.getItem('userName') || 'Unknown User';

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{username}</h1>
      <p style={{ color: '#666', marginTop: 8 }}>Role: {role}</p>

      <section style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>About</h2>
        <p style={{ color: '#444' }}>
          This is a simple profile page placeholder. You can extend this component to show
          user details, listings, or any other profile-related content.
        </p>
      </section>
    </div>
  );
};

export default ProfilePages;
// src/role/all/ProfilePages.tsx
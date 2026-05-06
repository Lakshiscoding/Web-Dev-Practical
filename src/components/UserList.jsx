import React, { useState, useEffect } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="card">
      <h2>User List</h2>
      {users.map(user => (
        <div key={user.id} className="user-item">
          <p><span className="label">Username:</span> {user.username}</p>
          <p><span className="label">Email:</span> {user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
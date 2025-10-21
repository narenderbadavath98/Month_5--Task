import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import API from '../api';
import AddEntry from './AddEntry';
import EntriesList from './EntriesList';
import Login from './Login';
import Register from './Register';

export default function Dashboard() {
  const { user, setUser } = useContext(AuthContext);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    if (user) fetchEntries();
  }, [user]);

  const fetchEntries = async () => {
    try {
      const res = await API.get('/entries');
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="auth-wrap">
        <Login />
        <Register />
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="header">
        <h2>Welcome, {user.name}</h2>
        <button onClick={() => { localStorage.removeItem('token'); setUser(null); }}>Logout</button>
      </div>
      <AddEntry onAdd={fetchEntries} />
      <EntriesList entries={entries} />
    </div>
  );
}

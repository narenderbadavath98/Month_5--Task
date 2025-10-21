import React, { useState } from 'react';
import API from '../api';

export default function AddEntry({ onAdd }) {
  const [activity, setActivity] = useState('');
  const [carbon, setCarbon] = useState('');

  const submit = async e => {
    e.preventDefault();
    try {
      await API.post('/entries', { activity, carbon_kg: Number(carbon) });
      setActivity('');
      setCarbon('');
      onAdd();
    } catch (err) {
      alert('Failed to add entry');
    }
  };

  return (
    <form onSubmit={submit} className="add-entry">
      <input placeholder="Activity" value={activity} onChange={e => setActivity(e.target.value)} />
      <input placeholder="Carbon kg" value={carbon} onChange={e => setCarbon(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}

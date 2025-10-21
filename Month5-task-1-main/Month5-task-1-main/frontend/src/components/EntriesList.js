import React from 'react';

export default function EntriesList({ entries }) {
  if (!entries.length) return <p>No entries yet.</p>;

  return (
    <ul className="entries-list">
      {entries.map(e => (
        <li key={e._id}>
          <strong>{e.activity}</strong> — {e.carbon_kg} kg
          <div className="date">{new Date(e.date).toLocaleString()}</div>
        </li>
      ))}
    </ul>
  );
}

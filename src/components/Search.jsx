import React from 'react';
import '../style/Search.css';

export default function SearchBar() {
  return (
    <div >
      <input type="text" placeholder="Rechercher une ville..." />
      <button>🔍</button>
    </div>
  );
}

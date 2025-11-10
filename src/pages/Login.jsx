import React, { useState } from 'react';
import '../style/Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulation d'authentification
    if (email === 'admin@example.com' && password === '123456') {
      setMessage('✅ Authentification réussie !');
    } else {
      setMessage('❌ Email ou mot de passe incorrect.');
    }
  };

  return (
    <div className="login-page">
      <h2>🔐 Authentification</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>Email :</label>
        <input
          type="email"
          placeholder="Entrez votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Mot de passe :</label>
        <input
          type="password"
          placeholder="Entrez votre mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Se connecter</button>
      </form>

      {message && <p className="login-message">{message}</p>}
    </div>
  );
}

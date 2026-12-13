import { useState } from 'react';
import { api } from '../api.js';

export default function AuthForm({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.target));
    try {
      const { token } = await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body });
      localStorage.setItem('token', token);
      onLogin();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      {isNew && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength={8} required />
      {error && <p role="alert">{error}</p>}
      <button>{isNew ? 'Create account' : 'Log in'}</button>
      <button type="button" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'I already have an account' : 'I need an account'}
      </button>
    </form>
  );
}

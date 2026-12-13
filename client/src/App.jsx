import { useState } from 'react';
import AuthForm from './components/AuthForm.jsx';
import Board from './components/Board.jsx';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('token')));

  function logout() {
    localStorage.removeItem('token');
    setLoggedIn(false);
  }

  return (
    <main>
      <header>
        <h1>Incident Tracker</h1>
        {loggedIn && <button onClick={logout}>Log out</button>}
      </header>
      {loggedIn ? <Board /> : <AuthForm onLogin={() => setLoggedIn(true)} />}
    </main>
  );
}

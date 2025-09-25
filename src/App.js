import React, { useState } from 'react';
import Counter from './components/Counter';
import UserRegistration from './components/UserRegistration';
import './App.css';

function App() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleRegistrationSuccess = (formData) => {
    setUserData(formData);
    setIsRegistered(true);
  };

  const handleLogout = () => {
    setIsRegistered(false);
    setUserData(null);
  };

  return (
    <div className="App">
      {!isRegistered ? (
        <UserRegistration onRegistrationSuccess={handleRegistrationSuccess} />
      ) : (
        <div>
          <div className="user-info">
            <span>Bem-vindo, {userData?.nome}!</span>
            <button onClick={handleLogout} className="logout-btn">Sair</button>
          </div>
          <Counter />
        </div>
      )}
    </div>
  );
}

export default App;

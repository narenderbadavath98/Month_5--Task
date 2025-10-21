import React from 'react';
import AuthContextProvider from './components/AuthContext';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <AuthContextProvider>
      <div className="app">
        <Dashboard />
      </div>
    </AuthContextProvider>
  );
}

export default App;

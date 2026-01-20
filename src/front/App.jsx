import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
// import supprimerEvenement from './events.jsx'
import Home from './Home';
import Login from './Login.jsx';
import CreateAccount from './CreateAccount.jsx';
import PrivateRoute from './PrivateRoute.jsx';
import Dashboard from './Dashboard.jsx';
import Error from './Error.jsx';

export default function App() {
  return (
    // Dirige vers chacune des pages de l'application, 
    // avec ou sans accès privé
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/create_account' element={<CreateAccount />}/>
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}/>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  )
}



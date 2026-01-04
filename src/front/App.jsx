// import { Component } from 'react';
import Calendrier from './Calendar.jsx'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
// import supprimerEvenement from './events.jsx'
import Home from './Home';
import Login from './Login.jsx';
import CreateAccount from './CreateAccount.jsx';
import PrivateRoute from './PrivateRoute.jsx';
import Dashboard from './Dashboard.jsx';
import Calendar from './Calendar.jsx';
import Error from './Error.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/create_account' element={<CreateAccount />}/>
        <Route path="/dashboard" element={/*<PrivateRoute>*/<Dashboard />/*</PrivateRoute>*/}/>
        <Route path="/" element={<Navigate to="/home" replace />} />
        {/* ========== 404 ========== */}
        {/* Toutes les autres routes inexistantes */}
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  )
}

// function App() {
//  return (
// <BrowserRouter>
// <AuthProvider>
// <Routes>
// <Route path="/login" element={<PublicRoute><Login /></PublicRoute>}/>
// <Route path="/register" element={<PublicRoute><Register /></PublicRoute>}/>
// <Route path="/calendrier" element={<PrivateRoute><PageCalendrier /></PrivateRoute>}/>
// <Route path="/" element={<Navigate to="/calendrier" replace />} />
//  {/* ========== 404 ========== */}
//  {/* Toutes les autres routes inexistantes */}
//  <Route path="*" element={<NotFound />} />
//  </Routes>
//  </AuthProvider>
//  </BrowserRouter>
//  );
// }



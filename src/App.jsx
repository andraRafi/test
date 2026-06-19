import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Beranda from './pages/Beranda';
import Favorit from './pages/Favorit';
import DetailAcara from './pages/DetailAcara';
import Unggah from './pages/Unggah';
import Login from './pages/Login';
import KonfirmasiPesanan from './pages/KonfirmasiPesanan';

import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

function App() {
  return (
    <DataProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Beranda />} />
              <Route path="detail/:id" element={<DetailAcara />} />
              <Route path="favorit" element={<ProtectedRoute><Favorit /></ProtectedRoute>} />
              <Route path="unggah" element={<ProtectedRoute><Unggah /></ProtectedRoute>} />
              <Route path="konfirmasi/:id" element={<ProtectedRoute><KonfirmasiPesanan /></ProtectedRoute>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </DataProvider>
  );
}

export default App;

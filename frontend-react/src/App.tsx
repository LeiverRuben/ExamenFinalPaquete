import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Paquetes from './pages/Paquetes';
import PaqueteForm from './pages/PaqueteForm';
import PaqueteEdit from './pages/PaqueteEdit';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/paquetes" element={<PrivateRoute><Paquetes /></PrivateRoute>} />
          <Route path="/paquetes/new" element={<PrivateRoute><PaqueteForm /></PrivateRoute>} />
          <Route path="/paquetes/:id/edit" element={<PrivateRoute><PaqueteEdit /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/paquetes" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

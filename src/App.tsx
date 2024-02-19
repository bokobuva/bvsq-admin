import { Route, Routes } from 'react-router-dom';
import Login from './components/Login/Login';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import Pricing from './components/Pricing/AllPricings';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/pricing" element={<Pricing />} />
        {/* Handle other routes */}
      </Route>
    </Routes>
  );
};

export default App;

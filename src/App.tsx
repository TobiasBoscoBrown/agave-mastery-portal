import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './state/store';
import RequireAuth from './components/RequireAuth';
import DemoBadge from './components/DemoBadge';
import ScrollToTop from './components/ScrollToTop';

import Landing from './pages/Landing';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Apply from './pages/Apply';
import Admin from './pages/Admin';
import Dashboard from './pages/portal/Dashboard';
import Curriculum from './pages/portal/Curriculum';
import Lesson from './pages/portal/Lesson';
import Resources from './pages/portal/Resources';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/admin" element={<Admin />} />

          <Route path="/app" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/app/curriculum" element={<RequireAuth><Curriculum /></RequireAuth>} />
          <Route path="/app/lesson/:id" element={<RequireAuth><Lesson /></RequireAuth>} />
          <Route path="/app/resources" element={<RequireAuth><Resources /></RequireAuth>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <DemoBadge />
      </BrowserRouter>
    </StoreProvider>
  );
}

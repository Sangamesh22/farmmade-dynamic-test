import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import ShipmentForm from './components/ShipmentForm';
import ReceiveScanner from './components/ReceiveScanner';
import ShipmentTimeline from './components/ShipmentTimeline';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/shipment/new" element={<ShipmentForm />} />
          <Route path="/receive" element={<ReceiveScanner />} />
          <Route path="/shipment/:id" element={<ShipmentTimeline />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

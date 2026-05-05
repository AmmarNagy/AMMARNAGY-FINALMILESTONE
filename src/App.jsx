import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import Dashboard from './Pages/Dashboard.jsx';
import Shipments from './Pages/Shipments.jsx';
import Alerts from './Pages/Alerts.jsx';
import CourierLocation from './Pages/CourierLocation.jsx';
import MapDashBoard from './Pages/MapDashboard.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<Dashboard />} />
            <Route path="shipments" element={<Shipments />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="courierLocation" element={<CourierLocation />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App

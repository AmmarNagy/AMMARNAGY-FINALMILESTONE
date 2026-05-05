import React from 'react';
import '../styles/Sidebar.scss';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li><a href="shipments">Shipments</a></li>
        <li><a href="Alerts">Alerts</a></li>
        <li><a href="courierLocation">Courier Location</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
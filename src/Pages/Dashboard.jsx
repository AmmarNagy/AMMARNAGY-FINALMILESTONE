import React from 'react';
import { Outlet } from 'react-router-dom';
import '../styles/Dashboard.scss';
import Header from './Header';
import Sidebar from './Sidebar';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main-content">
        <Header />
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



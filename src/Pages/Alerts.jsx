import React from 'react';

const Alerts = () => {
  return (
    <div style={{ padding: '20px', marginTop: '40px' }}>
        <h1>Critical Shipment Monitoring</h1>
      <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Arial, sans-serif' }}>
        <thead style={{ backgroundColor: '#003366', color: 'white' }}>
          <tr>
            <th>Shipment ID</th>
            <th>Type of Alert</th>
            <th>Location</th>
            <th>Current Temp</th>
            <th>Limit</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>LHUB-205</td><td>Temperature Breach</td><td>Boston, MA</td><td>12.6°C</td><td>Max 8°C</td><td>2025-12-11 02:35PM</td></tr>
          <tr><td>SHP-1002</td><td>Sensor Failure</td><td>Lowell, MA</td><td>--</td><td>N/A</td><td>2025-12-11 01:50PM</td></tr>
          <tr><td>SHP-1003</td><td>Delayed Arrival</td><td>Worcester, MA</td><td>7.9°C</td><td>Max 8°C</td><td>2025-12-11 12:40PM</td></tr>
          <tr><td>SHP-1004</td><td>Battery Low</td><td>Springfield, MA</td><td>8.1°C</td><td>Max 8°C</td><td>2025-12-11 01:15PM</td></tr>
          <tr><td>SHP-1005</td><td>Temperature Breach</td><td>Cambridge, MA</td><td>10.3°C</td><td>Max 8°C</td><td>2025-12-11 12:05PM</td></tr>
          <tr><td>SHP-1006</td><td>GPS Signal Lost</td><td>Salem, MA</td><td>--</td><td>N/A</td><td>2025-12-11 11:50AM</td></tr>
          <tr><td>LHUB-101</td><td>Humidity Alert</td><td>Concord, MA</td><td>9.2°C</td><td>Max 8°C</td><td>2025-12-11 11:20AM</td></tr>
          <tr><td>SHP-1008</td><td>Temperature Breach</td><td>Nashua, NH</td><td>11.4°C</td><td>Max 8°C</td><td>2025-12-11 10:45AM</td></tr>
          <tr><td>SHP-1009</td><td>Sensor Failure</td><td>Portsmouth, NH</td><td>--</td><td>N/A</td><td>2025-12-11 10:20AM</td></tr>
          <tr><td>SHP-1010</td><td>Package Opened</td><td>Hartford, CT</td><td>7.2°C</td><td>Max 8°C</td><td>2025-12-11 09:55AM</td></tr>
          <tr><td>SHP-1011</td><td>Battery Low</td><td>Providence, RI</td><td>7.8°C</td><td>Max 8°C</td><td>2025-12-11 09:25AM</td></tr>
          <tr><td>SHP-1012</td><td>Temperature Breach</td><td>New Haven, CT</td><td>13.5°C</td><td>Max 8°C</td><td>2025-12-11 08:50AM</td></tr>
        </tbody>
      </table>
    </div>
  );
};

export default Alerts;
import React from 'react';
import MapDashBoard from './MapDashboard';

const CourierLocation = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: '20px', marginTop: '40px' }}>
        <MapDashBoard TrackingId=" LHUB-205" />
        <MapDashBoard TrackingId=" LHUB-101" />
    </div>
    
  );
};

export default CourierLocation;
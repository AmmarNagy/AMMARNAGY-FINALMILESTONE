import React from 'react';
import Card from '../Components/Card';
import '../styles/Shipments.scss';

const Shipments = () => {
    const DelayedIds = "LHUB-101, LHUB-205";
  return (
<div className="shipments-page">
    <h1>Shipments</h1>
    <div  className="card-container">
        <Card title="Active Shipments" amount="12" />
        <Card title="On Time Deliveries" amount="9" />
        <Card title="Delayed Shipments" amount="2" Ids={DelayedIds}/>
        <Card title="Temprature Alert" amount="1" />
    </div>
</div>
  );
};

export default Shipments;
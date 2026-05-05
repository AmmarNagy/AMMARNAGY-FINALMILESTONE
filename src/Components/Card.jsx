import React from 'react';
import '../styles/Card.scss';

export default function Card({ title, amount, Ids }) {
    return (
      <div className="card">
        <h3>{title}</h3>
        <p>{amount}</p>
        <span>{Ids}</span>
      </div>
    );
  }
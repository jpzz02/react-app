// src/components/Card/index.js
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Card.module.css';

// Card agora só precisa de id, title e cover
function Card({ id, title, cover }) {
  return (
    <Link 
      to={`/video/${id}`}
      className={styles.card}
    >
      <img 
        src={cover} 
        alt={title} 
        className={styles.cover}
      />
      <span className={styles.title}>{title}</span>
    </Link>
  );
}

export default Card;

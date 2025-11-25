import React from 'react';
import styles from './Category.module.css';
import Card from '../Card'; 

// Recebe games ao invés de videos
function Category({ categoryName, games }) {
    return (
        <div className={styles.category}>
            <h2>{categoryName}</h2>
            <div className={styles.cardContainer}>
                {/* Mapeia a lista de games */}
                {games.map(game => (
                  <Card 
                    key={game.id} 
                    id={game.id}
                    title={game.title}
                    cover={game.cover}
                  />
                ))}
            </div>
        </div>
    );
}

export default Category;
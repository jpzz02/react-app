import React from 'react';
import styles from './Banner.module.css';

function Banner() {
    return (
        <section className={styles.banner}>
            <div className={styles.slogan}>
                {/* Note que removi os asteriscos ** da string para limpar o visual */}
                <h2>Seu portal para o universo <span className={styles.glitchEffect}>GAMER</span></h2> 
                <p>Notícias, reviews e trailers dos melhores jogos</p>
            </div>
            
            <div className={styles.logo}>
                <img 
                  src="/playlogo.png" 
                  alt="Logo GameZone" 
                  className={styles.logoImage} 
                />
            </div>
        </section>
    );
}

export default Banner;
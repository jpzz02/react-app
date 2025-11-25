import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styles from './Watch.module.css';
import Container from '../../components/Container'; 

function Watch() {
    const { id } = useParams();
    // Renomeado para game para refletir o contexto
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/db.json')
            .then(response => response.json())
            .then(data => {
                // Busca o item na lista 'games'
                const foundGame = data.games.find(g => g.id === id);
                setGame(foundGame);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro ao buscar jogo:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <main className={styles.main}>
                <Container>
                    <h1 className={styles.title} style={{ color: '#00FF99' }}>Carregando Jogo...</h1>
                </Container>
            </main>
        );
    }

    if (!game) {
        return (
            <main className={styles.main}>
                <Container>
                    <h1 className={styles.title} style={{ color: '#FF0000' }}>Jogo não encontrado.</h1>
                    <p style={{ color: '#f1f1f1' }}>O ID <strong>{id}</strong> não corresponde a nenhum jogo na nossa base de dados.</p>
                </Container>
            </main>
        );
    }

    const embedUrl = `https://www.youtube.com/embed/${game.id}?autoplay=1`;

    return (
        <main className={styles.main}>
            <Container>
                {/* Exibe o título do jogo */}
                <h1 className={styles.title}>{game.title}</h1>

                <div className={styles.videoWrapper}>
                    <iframe 
                        src={embedUrl} 
                        title={game.title} 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                    ></iframe>
                </div>
            </Container>
        </main>
    );
}

export default Watch;
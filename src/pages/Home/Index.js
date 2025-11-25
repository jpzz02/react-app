import { useState, useEffect } from 'react';
import Banner from '../../components/Banner';
import Container from '../../components/Container';
import Category from '../../components/Category';
import styles from './Home.module.css';

// Recebe searchTerm como prop
function Home({ searchTerm }) {
  // Renomeado para games para refletir o contexto
  const [games, setGames] = useState([]);

  useEffect(() => {
    // A API/arquivo local db.json agora contém a lista de jogos
    fetch('/db.json')
      .then(response => response.json())
      .then(data => {
        // Assume que a chave é 'games' no db.json
        setGames(data.games);
      })
      .catch(error => console.error("Erro ao buscar jogos:", error));
  }, []);

  // Filtra os jogos
  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Agrupa os jogos
  const groupGamesByCategory = (gamesToGroup) => {
    return gamesToGroup.reduce((acc, game) => {
      if (!acc[game.category]) {
        acc[game.category] = [];
      }
      acc[game.category].push(game);
      return acc;
    }, {});
  };

  const categorizedGames = groupGamesByCategory(filteredGames);
  
  // Verifica se há categorias para exibir
  const hasCategories = Object.keys(categorizedGames).length > 0;

  return (
    <main className={styles.main}>
      <Banner />
      <Container>
        {hasCategories ? (
          Object.keys(categorizedGames).map(categoryName => (
            <Category 
              key={categoryName}
              categoryName={categoryName}
              // Passa a lista de jogos para o componente Category
              games={categorizedGames[categoryName]} 
            />
          ))
        ) : (
          <p style={{ color: '#f1f1f1', textAlign: 'center' }}>Nenhum jogo ou trailer encontrado para "{searchTerm}".</p>
        )}
      </Container>
    </main>
  );
}

export default Home;
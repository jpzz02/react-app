import React from 'react';
import styles from './Sobre.module.css';
import Container from '../../components/Container';

function Sobre() {
  return (
    <main className={styles.main}>
        <Container>
            <h1 className={styles.title}>Sobre a GameZone</h1>
            <div className={styles.content}>
                <p>A GameZone é o seu portal dedicado ao mundo dos jogos! Criada como uma demonstração de habilidades em desenvolvimento Front-end com React JS, nossa plataforma simula uma central de conteúdo para entusiastas de games.</p>
                <p>Aqui, você encontrará reviews, trailers e listas dos maiores lançamentos e dos títulos mais aguardados para todas as plataformas.</p>
                <p>O projeto foi desenvolvido com foco nos seguintes conceitos de React:
                    <ul>
                        <li>**Estrutura de Componentes:** Uso de componentes reutilizáveis para Card, Category, Header e Footer.</li>
                        <li>**Roteamento:** Navegação otimizada com `react-router-dom` para páginas e vídeos/jogos individuais.</li>
                        <li>**Gerenciamento de Estado:** Utilização de `useState` para a barra de pesquisa e para a gestão do catálogo de jogos.</li>
                        <li>**Estilização:** Aplicação de CSS Modules para garantir o escopo dos estilos.</li>
                        <li>**Consumo de Dados:** Simulação de uma API através da leitura de um arquivo JSON local para listar e filtrar o conteúdo.</li>
                    </ul>
                </p>
                <p>Divirta-se explorando o universo gamer!</p>
            </div>
        </Container>
    </main>
  );
}

export default Sobre;
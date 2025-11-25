import React from 'react';
import styles from './Contato.module.css';
import Container from '../../components/Container';

function Contato() {
  return (
    <main className={styles.main}>
        <Container>
            <h1 className={styles.title}>Fale com a GameZone</h1>
            <div className={styles.contactInfo}>
                <p>Para dúvidas, sugestões de jogos, ou parcerias, entre em contato através dos canais abaixo:</p>
                
                <p><strong>Email para Contato:</strong> <a href="">jpzz02@hotmail.com</a></p>
                <p><strong>Desenvolvedor do Projeto: João Paulo Silva</strong> <a href="https://github.com/jpzz02" target="_blank" rel="noopener noreferrer"></a></p>
                
                <p>Agradecemos o seu interesse na GameZone!</p>
            </div>
        </Container>
    </main>
  );
}

export default Contato;
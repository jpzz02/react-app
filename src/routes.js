import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home/Index.js'; 
import Watch from './pages/Watch/Index.js';
import Sobre from './pages/Sobre/Index.js';
import Contato from './pages/Contato/index.js';

function RoutesConfig() {
    // Renomeado para refletir o contexto de jogos
    const [gameTerm, setGameTerm] = useState(''); 
    
    return (
        <BrowserRouter>
            <Header 
                searchTerm={gameTerm} 
                setSearchTerm={setGameTerm} 
            />
            
            <Routes>
                {/* Passando o termo de busca para a Home, agora para filtrar jogos */}
                <Route path="/" element={<Home searchTerm={gameTerm} />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/contato" element={<Contato />} />
                
                <Route path="/video/:id" element={<Watch />} />
                
                {/* Rota curinga ainda aponta para Home */}
                <Route path="*" element={<Home searchTerm={gameTerm} />} /> 
            </Routes>
            
            <Footer />
        </BrowserRouter>
    );
}

export default RoutesConfig;
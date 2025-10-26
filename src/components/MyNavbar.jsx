// src/components/MyNavbar.jsx
import React, { useContext } from 'react'; // 1. Importar useContext
import { Container, Navbar, Nav } from "react-bootstrap"; // Adicionado Nav para link de Logout/Login
import AuthContext from '../contexts/AuthContext'; // 2. Importar AuthContext (ajuste o caminho se necessário)

export default function MyNavbar() {
    // 3. Acessar os dados e funções do contexto
    const { isAuthenticated, user, logout } = useContext(AuthContext);

    return (
        <>
            <Navbar className="bg-dark" variant="dark" expand="lg"> {/* Adicionado variant e expand */}
                <Container>
                    <Navbar.Brand className='text-white' href="/">Delive Keep</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" /> {/* Controle para menu responsivo */}
                    <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                        <Nav> {/* Usar Nav para itens à direita */}
                            {/* 4. Mostrar saudação e botão de logout se autenticado */}
                            {isAuthenticated && user ? (
                                <>
                                    <Navbar.Text className='text-white me-3'> {/* Adicionado margin-end (me-3) */}
                                        {/* 5. Acessar user.nome */}
                                        Olá, {user.nome}
                                    </Navbar.Text>
                                    {/* Botão para Logout */}
                                    <Nav.Link onClick={logout} className="text-white">
                                        Sair
                                    </Nav.Link>
                                </>
                            ) : (
                                // Opcional: Mostrar link de Login se não estiver autenticado
                                <Nav.Link href="/login" className="text-white">
                                    Login
                                </Nav.Link>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
}
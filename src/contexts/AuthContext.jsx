import React, { createContext, useState, useEffect, useCallback } from 'react'; // Adicionado useCallback
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // Começa true para esperar a verificação inicial
    const navigate = useNavigate();

    // Função logout movida para fora e envolvida em useCallback
    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('token');
        delete api.defaults.headers.Authorization; // Melhor usar delete
        navigate('/login');
    }, [navigate]); // Dependência do navigate

    // Modificação principal: Verifica token E busca usuário na inicialização
    useEffect(() => {
        const verifyAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                api.defaults.headers.Authorization = `Bearer ${token}`;
                try {
                    // Tenta buscar os dados do usuário com o token existente
                    console.log("Token encontrado, buscando dados do usuário...");
                    const userResponse = await api.get('/clientes/me');
                    setUser(userResponse.data); // Restaura o estado do usuário
                    console.log("Usuário restaurado:", userResponse.data);
                } catch (error) {
                    // Se a busca falhar (token inválido/expirado), faz logout
                    console.error("Falha ao verificar token/buscar usuário:", error);
                    logout(); // Chama a função logout para limpar tudo
                }
            }
            setLoading(false); // Termina o carregamento APÓS verificar/buscar
        };

        verifyAuth();
        // Incluir logout como dependência para evitar warning do linter, embora não seja estritamente necessário aqui
    }, [logout]);


    const login = async (email, senha) => {
        try {
            const response = await api.post('/clientes/login', { email, senha });
            const { token } = response.data; // usuario_id não parece ser usado

            localStorage.setItem('token', token);
            api.defaults.headers.Authorization = `Bearer ${token}`;

            // Buscando os dados do usuário após o login
            const userResponse = await api.get('/clientes/me');
            setUser(userResponse.data); // Define o usuário logado

            navigate('/profile'); // Ou para a HomePage '/'
        } catch (error) {
            console.error("Erro no login:", error);
            alert('Falha no login. Verifique seu email e senha.');
            // Limpa qualquer estado inconsistente em caso de falha no login
            logout();
        }
    };

    const register = async (userData) => {
        try {
            await api.post('/clientes', userData);
            alert('Cadastro realizado com sucesso! Você já pode fazer o login.');
            navigate('/login');
        } catch (error) {
            console.error("Erro no registro:", error);
             // Tenta extrair a mensagem de erro da API, se disponível
             const apiErrorMessage = error.response?.data?.erro || 'Tente novamente.';
             alert(`Falha no cadastro. ${apiErrorMessage}`);
        }
    };

    // Logout já está definido acima com useCallback

    return (
        // Fornece o estado atualizado e as funções
        // 'loading' agora indica se a verificação inicial está ocorrendo
        <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, register, logout, loading }}>
            {!loading && children} {/* Renderiza os filhos apenas quando loading for false */}
        </AuthContext.Provider>
    );
};

export default AuthContext;
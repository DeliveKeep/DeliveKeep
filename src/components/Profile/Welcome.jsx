import React, { useState, useEffect } from 'react';
// Importa os componentes necessários do react-bootstrap
import { Container, Row, Col, Card, Form, Spinner, Alert } from 'react-bootstrap';
// Não precisaremos mais de um CSS específico se usarmos componentes Bootstrap
import { Link } from 'react-router-dom'; // Adicionado Link

const Welcome = ({ name }) => {
    // --- Lógica das Notificações (Integrada) ---
    const [notificacoesAtivas, setNotificacoesAtivas] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);
    const [salvando, setSalvando] = useState(false);

    // Efeito para buscar estado inicial (simulado)
    useEffect(() => {
        setCarregando(true);
        setErro(null);
        console.log("Welcome montado. Simulando busca do estado inicial...");
        const timer = setTimeout(() => {
            try {
                const estadoVindoDaApi = true; // Mude para false para testar
                setNotificacoesAtivas(estadoVindoDaApi);
                setCarregando(false);
            } catch (apiError) {
                setErro("Falha ao carregar configuração de notificações.");
                setCarregando(false);
            }
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    // Handler para mudança do toggle (simulado)
    const handleToggleChange = async (event) => {
        const novoEstado = event.target.checked;
        // Atualiza o estado visual otimistamente
        setNotificacoesAtivas(novoEstado);
        setSalvando(true);
        setErro(null);
        console.log(`Alterando notificações para: ${novoEstado}. Simulando chamada PUT/PATCH...`);

        // --- Simulação da chamada PUT/PATCH para salvar ---
        // TODO: Substituir pela chamada real com fetch() ou axios()
        await new Promise(resolve => setTimeout(resolve, 1200));
        const sucessoApi = Math.random() > 0.2; // Simula 80% de chance de sucesso

        if (sucessoApi) {
            console.log("Configuração salva com sucesso (simulado).");
            setSalvando(false);
            // Poderia mostrar um feedback rápido de sucesso aqui (Toast, etc.)
        } else {
            console.error("Falha ao salvar configuração (simulado).");
            setErro("Não foi possível salvar a preferência. Tente novamente.");
            // Reverte o estado visual em caso de erro
            setNotificacoesAtivas(!novoEstado);
            setSalvando(false);
        }
        // --- Fim da Simulação ---
    };
    // --- Fim da Lógica das Notificações ---

    return (
        <Container className="text-white my-5">
            <Row>
                <Col>
                    <h1 className="display-4">Olá, {name}.</h1>
                    <p className="lead">Tudo em um só lugar.</p>
                </Col>
            </Row>

            <Row className="mt-4">
                <Col md={6} className="mb-4">
                    <Card className="h-100 bg-dark text-white">
                        <Card.Body className="d-flex flex-column"> {/* Flex column para empurrar o switch para baixo se necessário */}
                            <Card.Title as="h3">Gerencie sua conta</Card.Title>
                            <Card.Text>
                                Aqui você encontra todas as informações do seu perfil,
                                pode atualizar seus dados, adicionar novos endereços e
                                ajustar suas preferências de notificação.
                            </Card.Text>

                            {/* Separador e seção de Notificações */}
                            <hr className="bg-secondary my-3"/>

                            {/* Mostra spinner enquanto carrega o estado inicial */}
                            {carregando && (
                                <div className="text-center text-muted">
                                    <Spinner animation="border" size="sm" className="me-2" />
                                    Carregando preferências...
                                </div>
                            )}

                            {/* Mostra o controle apenas se não estiver carregando */}
                            {!carregando && (
                                <Form.Group className="d-flex align-items-center justify-content-between mt-auto"> {/* mt-auto empurra para baixo */}
                                    {/* Usa Form.Check do react-bootstrap com type="switch" */}
                                    <Form.Check
                                        type="switch"
                                        id="toggle-notificacoes-welcome" // ID único para o switch
                                        label={<span style={{ color: '#e0e0e0' }}>Receber notificações</span>}
                                        checked={notificacoesAtivas}
                                        onChange={handleToggleChange}
                                        disabled={salvando || carregando} // Desabilita durante salvamento/carregamento
                                        className="text-muted" // Estilo leve para o label
                                    />
                                    {/* Status visual (Ativas/Inativas/Salvando) */}
                                    <div className="d-flex align-items-center" style={{ width: '90px' }}> {/* Largura fixa para status */}
                                        {salvando && <Spinner animation="border" size="sm" variant="light" className="me-2" />}
                                        <span className="text-muted fst-italic ms-auto"> {/* ms-auto alinha à direita */}
                                            {salvando ? 'Salvando...' : (notificacoesAtivas ? 'Ativas' : 'Inativas')}
                                        </span>
                                    </div>
                                </Form.Group>
                            )}

                             {/* Mostra alerta de erro se houver */}
                             {erro && (
                                 <Alert variant="warning" className="mt-3 py-2 px-3 small"> {/* Alerta Bootstrap para erros */}
                                     {erro}
                                 </Alert>
                             )}

                        </Card.Body>
                    </Card>
                </Col>

                {/* Card de Encomendas permanece igual */}
                <Col md={6} className="mb-4">
                    <Card className="h-100 bg-dark text-white">
                        <Card.Body>
                            <Card.Title as="h3">Monitore suas encomendas</Card.Title>
                            <Card.Text>
                                Consulte o status das suas entregas, visualize os prazos
                                de retirada e acesse o histórico completo dos seus pedidos.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Welcome;
import React, { useState, useEffect, useContext } from 'react';
import { Container, Table, Spinner, Alert, Card } from 'react-bootstrap';
import AuthContext from '../contexts/AuthContext'; // <-- AJUSTE O CAMINHO se necessário

// Componente ItemEncomenda não precisa de grandes mudanças visuais aqui,
// pois herdará os estilos da tabela pai. Apenas ajustamos text-muted.
function ItemEncomenda({ encomenda }) {
    return (
        <tr>
            <td>{encomenda.descricao || 'N/A'}</td>
            <td>{encomenda.codigo_rastreamento || 'N/A'}</td>
            <td>
                {encomenda.nome_remetente || 'N/A'}
                <br />
                {/* Usar text-light ou uma classe mais clara se text-muted ficar muito escuro */}
                <small className="text-light opacity-75">{encomenda.endereco_remetente || 'N/A'}</small>
            </td>
            <td>
                {encomenda.nome_destinatario || 'N/A'}
                <br />
                <small className="text-light opacity-75">{encomenda.endereco_destinatario || 'N/A'}</small>
            </td>
            <td>{`${encomenda.altura_cm || 0} x ${encomenda.largura_cm || 0} x ${encomenda.comprimento_cm || 0}`}</td>
            <td>{encomenda.peso_kg || 0}</td>
            <td>{encomenda.status_pedido || 'N/A'}</td>
        </tr>
    );
}

function EncomendasPainel() {
    const [encomendas, setEncomendas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);
    const { isAuthenticated, user } = useContext(AuthContext);

    useEffect(() => {
        if (!isAuthenticated || !user) {
            setCarregando(false);
            setEncomendas([]);
            return;
        }

        const fetchEncomendas = async () => {
            console.log("EncomendasPainel: Buscando encomendas...");
            setCarregando(true);
            setErro(null);
            setEncomendas([]);

            try {
                // --- Simulação ---
                await new Promise(resolve => setTimeout(resolve, 1500));
                const sucessoApi = Math.random() > 0.1;
                if (sucessoApi) {
                     const encomendasExemplo = [
                         { id: 1, descricao: "Livros React", codigo_rastreamento: "BR111RRR333GO", nome_remetente: "Livraria Dev", endereco_remetente: "Rua do Código, 10 - SP", nome_destinatario: user.nome, endereco_destinatario: "Av. Principal, 500 - RJ", altura_cm: 10.5, largura_cm: 22.0, comprimento_cm: 15.0, peso_kg: 1.8, status_pedido: "Enviado" },
                         { id: 2, descricao: "Teclado Mecânico", codigo_rastreamento: "BR444TTT666SP", nome_remetente: "Info Store", endereco_remetente: "Av. dos Chips, 1 - Campinas", nome_destinatario: user.nome, endereco_destinatario: "Rua do Perfil, 123 - Cidade", altura_cm: 5.0, largura_cm: 45.0, comprimento_cm: 15.0, peso_kg: 1.2, status_pedido: "Preparando envio" }
                     ];
                    setEncomendas(encomendasExemplo);
                } else {
                     throw new Error("Falha simulada ao buscar encomendas.");
                }
                // --- Fim Simulação ---
            } catch (err) {
                console.error("Erro ao buscar encomendas:", err);
                const apiErrorMessage = err.response?.data?.erro || err.message || "Ocorreu um erro.";
                setErro(`Não foi possível carregar as encomendas: ${apiErrorMessage}`);
            } finally {
                setCarregando(false);
            }
        };
        fetchEncomendas();
    }, [isAuthenticated, user]);

    let conteudo;
    if (carregando) {
        conteudo = (
            // Ajustar cor do Spinner e texto para o fundo escuro
            <div className="text-center my-5 text-light opacity-75">
                <Spinner animation="border" variant="light" size="sm" className="me-2" /> {/* variant="light" */}
                Carregando encomendas...
            </div>
        );
    } else if (erro) {
        // Manter Alert danger, geralmente visível em fundos escuros
        conteudo = <Alert variant="danger" className="my-4">{erro}</Alert>;
    } else if (!isAuthenticated) {
         // Manter Alert warning
         conteudo = <Alert variant="warning" className="my-4">Faça login para ver suas encomendas.</Alert>;
    } else if (encomendas.length === 0) {
        // Usar text-light ou text-muted dependendo do contraste desejado
        conteudo = <p className="text-center text-light opacity-50 my-4">Você ainda não possui encomendas cadastradas.</p>;
    } else {
        conteudo = (
            // Aplicar variant="dark" à tabela para usar o tema escuro do Bootstrap
            <Table striped bordered hover responsive variant="dark" className="mt-3">
                {/* Opcional: Remover className="table-dark" do thead se variant="dark" já for suficiente */}
                <thead>
                    <tr>
                        <th>Descrição</th>
                        <th>Cód. Rastreamento</th>
                        <th>Remetente</th>
                        <th>Destinatário</th>
                        <th>Medidas (AxLxC cm)</th>
                        <th>Peso (Kg)</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {encomendas.map(enc => (
                        <ItemEncomenda key={enc.id} encomenda={enc} />
                    ))}
                </tbody>
            </Table>
        );
    }

    return (
        // Container externo com padding 0
        <Container fluid className="p-0">
            {/* Container interno com o fundo azul */}
            <Container
                fluid
                style={{
                    backgroundColor: '#06205B',
                    color: '#ffffff',
                    minHeight: 'calc(100vh - 56px)', // Ajusta altura descontando a navbar (se tiver 56px de altura)
                    padding: '1.5rem' // Aumentando padding interno
                }}
                className="d-flex flex-column" // Flex para centralizar ou alinhar se necessário
            >
                {/* Card principal com fundo transparente ou escuro */}
                <Card bg="dark" text="white" className="border-secondary"> {/* Adicionado borda sutil */}
                     <Card.Header as="h2" className="text-center border-secondary">Painel de Encomendas</Card.Header> {/* Adicionado borda */}
                     <Card.Body>
                        {conteudo}
                     </Card.Body>
                </Card>
            </Container>
        </Container>
    );
}

export default EncomendasPainel;
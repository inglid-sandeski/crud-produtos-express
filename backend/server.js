import express from 'express';
import { fileURLToPath } from 'node:url';

//Liberar para CORS para todo mundo
import cors from 'cors'; // CORS: Politica de restrição
const app = express();
app.use(cors()); // liberar para CORS para todo mundo
app.use(express.json()); // Habilitar o parsing de JSON no corpo das requisições

// Servir o frontend no mesmo endereço da API (http://localhost:3000)
app.use(express.static(fileURLToPath(new URL('../frontend', import.meta.url))));

// Compara textos sem diferenciar maiúsculas, minúsculas e acentos ("Manutenção" === "manutencao")
const normalizar = (texto = '') =>
    String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const STATUS_VALIDOS = ['disponivel', 'emprestado', 'manutencao'];

//Aqui está meu CRUD de Produtos

const produtos =[]

const p1 = {
    id: 1,
    nome: 'Alienware M15 R7',
    tipo: 'Notebook',
    status: 'Disponivel',
    descricao: 'Notebook gamer.',
}

const p2 = {
    id: 2,
    nome: 'PlayStation 5',
    tipo: 'Console',
    status: 'Manutenção',
    descricao: 'Console de última geração da Sony.',
}

const p3 = {
    id: 3,
    nome: 'Acer Predator Helios 300',
    tipo: 'Notebook',
    status: 'Disponivel',
    descricao: 'Notebook gamer ultima geraçao.',
}

const p4 = {
    id: 4,
    nome: 'Epson Power Lite W39',
    tipo: 'Projetor',
    status: 'Emprestado',
    descricao: 'Projetor portátil com resolução WXGA.',
}

const p5 = {
    id: 5,
    nome: 'Mouse Gamer Logitech G502',
    tipo: 'Mouse',
    status: 'Disponivel',
    descricao: 'Mouse Gamer.',
}

const p6 = {
    id: 6,
    nome: 'Teclado Mecânico Razer BlackWidow',
    tipo: 'Teclado',
    status: 'Manutenção',
    descricao: 'Teclado mecânico para jogos.',
}

const p7 = {
    id: 7,
    nome: 'Monitor LG UltraGear 27GN950',
    tipo: 'Monitor',
    status: 'Disponivel',
    descricao: 'Monitor gamer 4K com alta taxa de atualização.',
}

const p8 = {
    id: 8,
    nome: 'Headset HyperX Cloud II',
    tipo: 'Headset',
    status: 'Emprestado',
    descricao: 'Headset gamer com som surround.',
}

const p9 = {
    id: 9,
    nome: 'Webcam Logitech C920',
    tipo: 'Webcam',
    status: 'Disponivel',
    descricao: 'Webcam Full HD para streaming e videoconferências.',
}

const p10 = {
    id: 10,
    nome: 'Microfone Blue Yeti',
    tipo: 'Microfone',
    status: 'Manutenção',
    descricao: 'Microfone USB de alta qualidade para gravação e streaming.',
}

produtos.push(p1, p2, p3, p4, p5, p6, p7, p8, p9, p10);

//Endpoint para listar todos os produtos

// LISTAR PRODUTOS
app.get('/produtos', (req, res) => {

    const { status, tipo, busca } = req.query;

    let resultado = produtos;

    if(status){
        resultado = resultado.filter(
            p => normalizar(p.status) === normalizar(status)
        );
    }

    if(tipo){
        resultado = resultado.filter(
            p => normalizar(p.tipo) === normalizar(tipo)
        );
    }

    if(busca){
        resultado = resultado.filter(
            p =>
            normalizar(p.nome).includes(normalizar(busca)) ||
            normalizar(p.descricao).includes(normalizar(busca))
        );
    }

    res.json(resultado);
});

// CADASTRAR PRODUTO
app.post('/produtos', (req, res) => {

    const { nome, tipo, status = 'disponivel', descricao = '' } = req.body || {};

    if (!nome || !tipo) {
        return res.status(400).json({
            erro: 'Nome e tipo são obrigatórios.'
        });
    }

    if (!STATUS_VALIDOS.includes(normalizar(status))) {
        return res.status(400).json({
            erro: 'Status inválido.'
        });
    }

    const novo = {
        id: Math.max(0, ...produtos.map(p => p.id)) + 1,
        nome,
        tipo,
        status,
        descricao
    };

    produtos.push(novo);

    return res.status(201).json(novo);
});

// ler produto por id
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const prod = produtos.find(p => Number(p.id) === id);
    if (!prod) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json(prod);
});

// atualizar produto por id
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const idx = produtos.findIndex(p => Number(p.id) === id);
    if (idx === -1) return res.status(404).json({ erro: 'Produto não encontrado.' });

    const { nome, tipo, status, descricao } = req.body || {};
    if (status !== undefined && !STATUS_VALIDOS.includes(normalizar(status))) {
        return res.status(400).json({ erro: 'Status inválido.' });
    }

    if (nome !== undefined) produtos[idx].nome = nome;
    if (tipo !== undefined) produtos[idx].tipo = tipo;
    if (status !== undefined) produtos[idx].status = status;
    if (descricao !== undefined) produtos[idx].descricao = descricao;

    res.json(produtos[idx]);
});

// deletar produto por id
app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const idx = produtos.findIndex(p => Number(p.id) === id);
    if (idx === -1) return res.status(404).json({ erro: 'Produto não encontrado.' });

    produtos.splice(idx, 1);
    res.status(204).end();
});














const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
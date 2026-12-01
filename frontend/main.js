// Quando o arquivo é aberto direto do disco, a API fica em localhost:3000;
// quando a página é servida pelo backend, usa o mesmo endereço.
const API = location.protocol === 'file:' ? 'http://localhost:3000' : '';

const tbody = document.querySelector('#data');

const ROTULOS_STATUS = {
    disponivel: 'Disponível',
    emprestado: 'Emprestado',
    manutencao: 'Manutenção'
};

function rotuloStatus(status = '') {
    const chave = status.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return ROTULOS_STATUS[chave] || status;
}

// LISTAR PRODUTOS
async function getProducts() {

    const params = new URLSearchParams();

    const tipo = document.querySelector('#tipo').value;
    const status = document.querySelector('#status').value;
    const nome = document.querySelector('#nome').value;

    if (tipo !== '') params.set('tipo', tipo);
    if (status !== '') params.set('status', status);
    if (nome !== '') params.set('busca', nome);

    const response = await fetch(`${API}/produtos?${params}`);
    const products = await response.json();

    tbody.innerHTML = '';

    for (const p of products) {

        const tr = document.createElement('tr');

        // textContent evita que o texto cadastrado seja interpretado como HTML
        for (const valor of [p.id, p.nome, p.tipo, rotuloStatus(p.status), p.descricao]) {
            const td = document.createElement('td');
            td.textContent = valor ?? '';
            tr.appendChild(td);
        }

        const acoes = document.createElement('td');

        const botaoEditar = document.createElement('button');
        botaoEditar.textContent = 'Editar';
        botaoEditar.addEventListener('click', () => editarProduto(p.id));

        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.addEventListener('click', () => excluirProduto(p.id));

        acoes.append(botaoEditar, botaoExcluir);
        tr.appendChild(acoes);

        tbody.appendChild(tr);
    }
}

getProducts();

// CADASTRAR PRODUTO
async function salvarProduto() {

    const produto = {
        nome: document.querySelector('#nomeProduto').value,
        tipo: document.querySelector('#tipoProduto').value,
        status: document.querySelector('#statusProduto').value,
        descricao: document.querySelector('#descricaoProduto').value
    };

    const response = await fetch(
        `${API}/produtos`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        }
    );

    if (response.ok) {

        alert('Produto cadastrado com sucesso!');

        limparFormulario();

        getProducts();

    } else {

        const erro = await response.json();

        alert(erro.erro || 'Erro ao cadastrar produto');
    }
}

// EXCLUIR PRODUTO
async function excluirProduto(id) {

    const confirmar = confirm(
        'Deseja realmente excluir este produto?'
    );

    if (!confirmar) return;

    const response = await fetch(
        `${API}/produtos/${id}`,
        {
            method: 'DELETE'
        }
    );

    if (response.ok) {

        alert('Produto excluído com sucesso!');

        getProducts();

    } else {

        alert('Erro ao excluir produto');
    }
}

// CARREGAR PRODUTO PARA EDIÇÃO
async function editarProduto(id) {

    const response = await fetch(
        `${API}/produtos/${id}`
    );

    const produto = await response.json();

    document.querySelector('#idProduto').value =
        produto.id;

    document.querySelector('#nomeProduto').value =
        produto.nome;

    document.querySelector('#tipoProduto').value =
        produto.tipo;

    document.querySelector('#descricaoProduto').value =
        produto.descricao;

    document.querySelector('#statusProduto').value =
        produto.status
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
}

// ATUALIZAR PRODUTO
async function atualizarProduto() {

    const id =
        document.querySelector('#idProduto').value;

    if (!id) {
        alert('Selecione um produto para editar.');
        return;
    }

    const produto = {
        nome: document.querySelector('#nomeProduto').value,
        tipo: document.querySelector('#tipoProduto').value,
        status: document.querySelector('#statusProduto').value,
        descricao: document.querySelector('#descricaoProduto').value
    };

    const response = await fetch(
        `${API}/produtos/${id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        }
    );

    if (response.ok) {

        alert('Produto atualizado com sucesso!');

        limparFormulario();

        getProducts();

    } else {

        alert('Erro ao atualizar produto');
    }
}

// LIMPAR FILTROS
function clearFilters() {

    document.querySelector('#nome').value = '';
    document.querySelector('#tipo').value = '';
    document.querySelector('#status').value = '';

    getProducts();
}

// LIMPAR FORMULÁRIO
function limparFormulario() {

    document.querySelector('#idProduto').value = '';

    document.querySelector('#nomeProduto').value = '';

    document.querySelector('#tipoProduto').value = '';

    document.querySelector('#descricaoProduto').value = '';

    document.querySelector('#statusProduto').value =
        'disponivel';
}
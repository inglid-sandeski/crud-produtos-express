# 🖥️ CRUD de Produtos com Express

Aplicação web para controlar equipamentos de tecnologia (notebooks, consoles, projetores, periféricos) e a situação de cada um: **disponível**, **emprestado** ou **em manutenção**. Tem uma API REST em Node.js com Express e uma interface em HTML, CSS e JavaScript que consome essa API.

Projeto da disciplina de Desenvolvimento Web do curso de Sistemas de Informação (UNEMAT).

![Lista de produtos com filtros](docs/lista-produtos.jpg)

## ✨ Funcionalidades

* **CRUD completo:** cadastrar, listar, buscar por ID, editar e excluir produtos.
* **Filtros combináveis** por status, tipo e texto (busca no nome e na descrição), enviados como *query string* para a API.
* **Busca sem diferenciar acentos e maiúsculas:** filtrar por `manutencao` encontra "Manutenção".
* **Validação no servidor:** nome e tipo obrigatórios e status restrito aos valores permitidos, com respostas `400` e `404` em JSON.
* **Interface protegida contra XSS:** os dados são exibidos com `textContent`.
* O backend também serve o frontend, então tudo roda em um único endereço.

## 🛠️ Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Back-end | Node.js / Bun, Express 5, CORS |
| Front-end | HTML5, CSS3, JavaScript (`fetch`, `async/await`, DOM) |
| Dados | Lista em memória (reinicia a cada execução) |

## 📂 Estrutura

```text
├── backend/
│   ├── server.js      # API REST e servidor do frontend
│   └── package.json
├── frontend/
│   ├── index.html     # filtros, tabela e formulário
│   ├── main.css
│   └── main.js        # chamadas à API e atualização da tela
└── docs/              # imagens usadas neste README
```

## ▶️ Como rodar

Requisito: [Bun](https://bun.sh) ou [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
git clone https://github.com/inglid-sandeski/crud-produtos-express.git
cd crud-produtos-express/backend

bun install   # ou: npm install
bun start     # ou: node server.js
```

Abra **http://localhost:3000** no navegador. Para recarregar o servidor a cada alteração no código, use `bun run dev`.

## 🔗 Rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/produtos` | Lista os produtos. Filtros opcionais: `?status=`, `?tipo=`, `?busca=` |
| `GET` | `/produtos/:id` | Busca um produto pelo ID |
| `POST` | `/produtos` | Cadastra um produto |
| `PUT` | `/produtos/:id` | Atualiza os campos enviados |
| `DELETE` | `/produtos/:id` | Exclui um produto |

Exemplo de corpo para `POST` e `PUT`:

```json
{
  "nome": "Notebook Dell Inspiron",
  "tipo": "Notebook",
  "status": "disponivel",
  "descricao": "Notebook para o laboratório"
}
```

Status aceitos: `disponivel`, `emprestado` e `manutencao`. Erros são devolvidos no formato `{ "erro": "mensagem" }`.

## 🔭 Próximos passos

* Guardar os dados em um banco (como no projeto [CRUD de Livros](https://github.com/inglid-sandeski/crud-livros-node-mysql), que usa MySQL).
* Registrar quem pegou cada equipamento emprestado e a data de devolução.
* Adicionar testes automatizados para as rotas.

## 👩‍💻 Autora

**Inglid Pablina de Almeida Sandeski**, estudante de Sistemas de Informação na UNEMAT.
[Portfólio](https://inglid-sandeski.github.io) · [LinkedIn](https://www.linkedin.com/in/inglid-sandeski-1077861ba/) · [GitHub](https://github.com/inglid-sandeski)

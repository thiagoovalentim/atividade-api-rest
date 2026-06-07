const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 3000;

app.use(express.json());

let produtos = [
  {
    id: 1,
    nome: "Notebook",
    preco: 3500,
    categoria: "Informática"
  },
  {
    id: 2,
    nome: "Mouse Gamer",
    preco: 120,
    categoria: "Periféricos"
  }
];

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API REST - Atividade 08",
      version: "1.0.0",
      description: "API REST criada com Express e Swagger para a disciplina de Sistemas Web"
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local"
      }
    ]
  },
  apis: ["./index.js"]
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * components:
 *   schemas:
 *     Produto:
 *       type: object
 *       required:
 *         - nome
 *         - preco
 *         - categoria
 *       properties:
 *         id:
 *           type: integer
 *           description: ID do produto
 *         nome:
 *           type: string
 *           description: Nome do produto
 *         preco:
 *           type: number
 *           description: Preço do produto
 *         categoria:
 *           type: string
 *           description: Categoria do produto
 *       example:
 *         id: 1
 *         nome: Notebook
 *         preco: 3500
 *         categoria: Informática
 */

/**
 * @swagger
 * /:
 *   get:
 *     summary: Rota inicial da API
 *     tags: [Inicio]
 *     responses:
 *       200:
 *         description: API funcionando
 */
app.get("/", (req, res) => {
  res.json({
    mensagem: "API REST funcionando com Express e Swagger!"
  });
});

/**
 * @swagger
 * /produtos:
 *   get:
 *     summary: Lista todos os produtos
 *     tags: [Produtos]
 *     responses:
 *       200:
 *         description: Lista de produtos cadastrados
 */
app.get("/produtos", (req, res) => {
  res.json(produtos);
});

/**
 * @swagger
 * /produtos/{id}:
 *   get:
 *     summary: Busca um produto pelo ID
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do produto
 *     responses:
 *       200:
 *         description: Produto encontrado
 *       404:
 *         description: Produto não encontrado
 */
app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({
      mensagem: "Produto não encontrado."
    });
  }

  res.json(produto);
});

/**
 * @swagger
 * /produtos:
 *   post:
 *     summary: Cadastra um novo produto
 *     tags: [Produtos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Produto'
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 */
app.post("/produtos", (req, res) => {
  const { nome, preco, categoria } = req.body;

  if (!nome || preco === undefined || !categoria) {
    return res.status(400).json({
      mensagem: "Informe nome, preço e categoria do produto."
    });
  }

  const novoProduto = {
    id: produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1,
    nome,
    preco,
    categoria
  };

  produtos.push(novoProduto);

  res.status(201).json({
    mensagem: "Produto cadastrado com sucesso!",
    produto: novoProduto
  });
});

/**
 * @swagger
 * /produtos/{id}:
 *   put:
 *     summary: Atualiza um produto pelo ID
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do produto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Produto'
 *     responses:
 *       200:
 *         description: Produto atualizado com sucesso
 *       404:
 *         description: Produto não encontrado
 */
app.put("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome, preco, categoria } = req.body;

  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({
      mensagem: "Produto não encontrado."
    });
  }

  produto.nome = nome || produto.nome;
  produto.preco = preco !== undefined ? preco : produto.preco;
  produto.categoria = categoria || produto.categoria;

  res.json({
    mensagem: "Produto atualizado com sucesso!",
    produto
  });
});

/**
 * @swagger
 * /produtos/{id}:
 *   delete:
 *     summary: Remove um produto pelo ID
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do produto
 *     responses:
 *       200:
 *         description: Produto removido com sucesso
 *       404:
 *         description: Produto não encontrado
 */
app.delete("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const produtoExiste = produtos.some((item) => item.id === id);

  if (!produtoExiste) {
    return res.status(404).json({
      mensagem: "Produto não encontrado."
    });
  }

  produtos = produtos.filter((item) => item.id !== id);

  res.json({
    mensagem: "Produto removido com sucesso!"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Documentação Swagger em http://localhost:${PORT}/api-docs`);
});
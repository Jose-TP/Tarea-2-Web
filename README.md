# Pocoes e Solucoes - SCC0219 Atividade Pratica 2

Site da loja de pocoes da Annabelle Merigold, com pagina para o comprador e
pagina de administracao para cadastrar, listar e remover pocoes.

## Tecnologias usadas

- Node.js + Express (servidor / web service), organizado em MVC
- Sequelize + SQLite (banco de dados em memoria)
- Bootstrap 5 (estilizacao do front-end)
- JavaScript puro com AJAX (XMLHttpRequest) para buscar os dados do servidor

## Como configurar e executar

1. Instale as dependencias do projeto:

```
npm install
```

2. Inicie o servidor:

```
node server.js
```

3. Abra no navegador:

- Loja (pagina do comprador): http://localhost:3000
- Pagina de administracao: http://localhost:3000/admin.html

## Estrutura do projeto

```
pocoes-e-solucoes/
  server.js                    -> ponto de entrada do servidor
  seed.js                      -> popula o banco com as pocoes iniciais
  package.json
  config/
    database.js                -> conexao do Sequelize com o SQLite
  models/
    Pocao.js                   -> modelo da tabela de pocoes
  controllers/
    pocaoController.js         -> logica de cada rota (listar, criar, remover)
  routes/
    pocaoRoutes.js              -> definicao das rotas do web service
  frontend/
    index.html                 -> pagina da loja
    admin.html                  -> pagina de administracao
    style.css
    loja.js                     -> AJAX da pagina da loja
    admin.js                    -> AJAX da pagina de administracao
```

## Rotas do web service

| Metodo | Rota         | O que faz                  |
|--------|--------------|-----------------------------|
| GET    | /pocoes      | lista todas as pocoes       |
| GET    | /pocoes/:id  | retorna uma pocao especifica|
| POST   | /pocoes      | cadastra uma nova pocao     |
| DELETE | /pocoes/:id  | remove uma pocao            |

## Observacoes

- O banco de dados e em memoria, ou seja, ele e recriado toda vez que o
  servidor e reiniciado. As pocoes do enunciado ja vem cadastradas
  automaticamente (arquivo seed.js).
- O botao "Comprar" esta presente na pagina da loja mas nao tem
  funcionalidade implementada, conforme pedido no enunciado.
- A imagem das pocoes e salva como uma URL (link), nao como arquivo.

# Product Sales API (TypeScript & Express)

Esta é uma API robusta construída em Node.js para gerenciamento de Produtos, Pedidos e Vendas. O projeto adota princípios **SOLID**, **Injeção de Dependências** e uma arquitetura em camadas (`DAO -> UseCase -> Controller`).

## Tecnologias Utilizadas
- **Node.js** & **TypeScript**
- **Express.js** (Roteamento e Middlewares)
- **better-sqlite3** (Banco de dados relacional de alta performance)
- **Zod** (Validação estrita de esquemas e payloads)

## Estrutura e Arquitetura
O projeto foi refatorado para garantir testabilidade e separação de responsabilidades:
- **DAOs**: Classes que realizam consultas ao banco SQLite via `prepared statements`.
- **UseCases**: Concentram a lógica de negócio (injetam os DAOs).
- **Controllers**: Lidam exclusivamente com as requisições HTTP (injetam os UseCases).
- **Composition Root**: O arquivo `routes.ts` orquestra a injeção de todas as dependências.
- **Migrations**: Controle de schema versionado via arquivos `.sql` na pasta `src/migrations/`.

## Scripts Disponíveis

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Executar as migrations do banco de dados (Criação das Tabelas)
npm run migrate

# Build para Produção
npm run build
npm start
```

## Variáveis de Ambiente
- `PORT`: Porta do servidor (Padrão: 3000)
- `SQLITE_IN_MEMORY`: Defina como `1` para rodar o SQLite em RAM em vez de disco.
- `SQLITE_FILENAME`: Nome do arquivo do banco (Padrão: `data.db`).
- `MIGRATE_ON_START`: Defina como `1` para que o servidor rode as migrations automaticamente ao iniciar.

## Endpoints

A API roda por padrão em `http://localhost:3000`. 
Envie `Content-Type: application/json` nos requests com body. A validação do `Zod` rejeitará payloads malformados com status `400 Bad Request`.

### Products
- `GET /products` — lista todos os produtos
- `GET /products/:id` — obtém produto por `id`
- `POST /products` — cria produto (body JSON: `{ "name": string, "price": number, "description"?: string, "sku"?: string }`)
- `PUT /products/:id` — atualiza produto (aceita payload parcial)
- `DELETE /products/:id` — remove produto

### Orders
- `GET /orders` — lista pedidos (popula os itens do pedido)
- `GET /orders/:id` — obtém pedido por `id`
- `POST /orders` — cria pedido 
  - Exemplo de Body:
    ```json
    {
      "items": [
        { "productId": 1, "quantity": 2, "unitPrice": 50 }
      ],
      "total": 100,
      "status": "pending"
    }
    ```
- `PUT /orders/:id` — atualiza pedido
- `DELETE /orders/:id` — remove pedido

### Sales
- `GET /sales` — lista vendas
- `GET /sales/:id` — obtém venda por `id`
- `POST /sales` — cria venda (Ex: `{ "productId": 1, "orderId": 1, "quantity": 2, "total": 100 }`)
- `PUT /sales/:id` — atualiza venda
- `DELETE /sales/:id` — remove venda

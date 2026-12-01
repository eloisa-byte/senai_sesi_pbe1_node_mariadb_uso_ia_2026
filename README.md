# Sistema de Governança e Uso de IA (API Back-end)

API REST para gerenciamento e monitoramento do uso de Inteligência Artificial nas organizações, controlando usuários, cadastro de ferramentas, níveis de risco, revisão humana e relatórios estatísticos.

## Tecnologias Utilizadas
* **Node.js** & **Express (v5)**
* **MariaDB / MySQL** (Driver `mysql`)
* **CORS** & **Thunder Client / Insomnia / Postman**

## Diagrama de Classes

![diagrama](./docs/diagrama.jpg)

## Passo a Passo para Testar
1. **Pré-requisitos:** Instale o [Node.js](https://nodejs.org) e um servidor **MariaDB/MySQL**.
2. **Clonar o repositório:**
   ```bash
   git clone https://github.com
   cd sesi_pbe1_node_mariadb_uso_ia_2026
   ```
3. **Banco de Dados:** Execute o script `script.sql` na pasta do projeto para criar o banco `usos_ia` e as tabelas.
4. **Rodar o servidor:**
   ```bash
   npm install
   npm run dev
   ```
   O servidor iniciará em `http://localhost:3000`.

## Endpoints da API
* **Usuários:** `POST /login`, `POST /usuarios`, `GET /usuarios`, `PUT /usuarios/:id`, `DELETE /usuarios/:id`
* **Uso de IA:** `POST /usoia`, `GET /usoia`, `PUT /usoia/:id`, `DELETE /usoia/:id`, `GET /usoia/resumo`

## Prints dos Testes
### Usuarios (login, cadastrar, listar, atualizar, excluir
![login](./docs/login_usuario.jpg)
![cadatsrar](./docs/cadastrar_usuario.jpg)
![listar](./docs/listar_usuario.jpg)
![atualizar](./docs/atualizar_usuario.jpg)
![excluir](./docs/excluir_usuario.jpg)

### Usos (cadastrar, listar, atualizar, excluir, resumo)
![cadastrar](./docs/cadstrar_uso.jpg)
![listar](./docs/listar_uso.jpg)
![atualizar](./docs/atualizar_uso.jpg)
![excluir](./docs/excluir_uso.jpg)
![resumo](./docs/resumo_uso.jpg)
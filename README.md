# 🎬 API Filmes e Séries - Node.js + Express

API REST simples para gerenciar **filmes e séries**.

---

## 📋 Pré-requisitos

* Node.js instalado
* Postman (opcional, para testar a API)

---

# 🚀 Como rodar

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/api-filmes-series.git
```

### 2️⃣ Entrar na pasta do projeto

```bash
cd api-filmes-series
```

### 3️⃣ Instalar dependências

```bash
npm i
```

### ▶️ Iniciar o servidor

```bash
node index.js
```

### 🌐 Acessar

Abra o navegador em:
`http://localhost:3000`

---

# 📡 Endpoints

## 🎬 Filmes

| Método | Endpoint         | Descrição                     |
| ------ | ---------------- | ----------------------------- |
| GET    | `/filmes`        | Lista todos os filmes         |
| GET    | `/filmes?genre=` | Filtra filmes por gênero      |
| GET    | `/filmes/:id`    | Buscar um filme específico    |
| POST   | `/filmes`        | Criar um novo filme           |

---

## 📺 Séries

| Método | Endpoint         | Descrição                      |
| ------ | ---------------- | ------------------------------ |
| GET    | `/series`        | Lista todas as séries          |
| GET    | `/series?genre=` | Filtra séries por gênero       |
| GET    | `/series/:id`    | Buscar uma série específica    |
| POST   | `/series`        | Criar uma nova série           |

---

# 🗂️ Estrutura dos dados

Tanto **filmes** quanto **séries** possuem as seguintes propriedades:

* id
* title
* description
* image
* genre
* releaseYear


---

# 🛠️ Tecnologias

* Node.js
* Express

---

# ⚠️ Notas

* Os dados são armazenados em memória (reiniciar o servidor apaga tudo)
* A API valida se todos os campos foram enviados ao criar filmes ou séries
* O título deve possuir mais de **1 caractere**

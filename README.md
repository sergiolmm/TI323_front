# 📦 Tutorial ReactJS — CRUD com Backend Spring Boot

Frontend React completo com CRUD (Consultar, Inserir, Alterar, Apagar) conectado
a uma API REST Spring Boot no endpoint `/api/produtos`.

---

## 📋 Estrutura do Projeto

```
react-crud-tutorial/
├── public/
│   └── index.html                  ← HTML base
├── src/
│   ├── components/
│   │   ├── Consultar.js            ← GET    /api/produtos
│   │   ├── Inserir.js              ← POST   /api/produtos
│   │   ├── Alterar.js              ← PUT    /api/produtos/{id}
│   │   └── Apagar.js               ← DELETE /api/produtos/{id}
│   ├── services/
│   │   └── api.js                  ← Toda comunicação HTTP com o backend
│   ├── App.js                      ← Menu principal (4 opções)
│   ├── App.css                     ← Estilos globais
│   └── index.js                    ← Ponto de entrada React
└── package.json                    ← "proxy" aponta para o Spring Boot
```

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+ → https://nodejs.org
- Backend Spring Boot rodando na porta **8080**

### Passos

```bash
# 1. Entre na pasta do projeto
cd react-crud-tutorial

# 2. Instale as dependências (apenas na primeira vez)
npm install

# 3. Inicie o frontend React (porta 3000)
npm start
```

Acesse: **http://localhost:3000**

> O Spring Boot deve estar rodando em **http://localhost:8080** antes de usar o app.

---

## 🌐 Como o Proxy funciona (sem CORS)

Em desenvolvimento, o React roda na porta 3000 e o Spring Boot na 8080.
Sem configuração extra, o browser bloquearia as requisições por política CORS.

A solução é a linha `"proxy"` no `package.json`:

```json
"proxy": "http://localhost:8080"
```

Com isso, toda requisição para `/api/produtos` feita pelo React é
**redirecionada pelo servidor de desenvolvimento** para `http://localhost:8080/api/produtos`,
sem passar pelo browser — logo, sem CORS.

```
Browser → React Dev Server (3000) → Spring Boot (8080)
                    ↑ proxy transparente ↑
```

**Em produção** (após `npm run build`): copie a pasta `build/` para
`src/main/resources/static/` do Spring Boot. Tudo fica na mesma origem e
o proxy não é necessário.

---

## 🌐 API REST — Endpoints consumidos

| Operação  | Método   | Endpoint             | Corpo (JSON)                             |
|-----------|----------|----------------------|------------------------------------------|
| Listar    | GET      | /api/produtos        | —                                        |
| Buscar    | GET      | /api/produtos/{id}   | —                                        |
| Criar     | POST     | /api/produtos        | {"nome":"...","preco":0.0,"estoque":0}   |
| Atualizar | PUT      | /api/produtos/{id}   | {"nome":"...","preco":0.0,"estoque":0}   |
| Deletar   | DELETE   | /api/produtos/{id}   | —                                        |

### Estrutura do Produto

```json
{
  "id":      1,
  "nome":    "Notebook",
  "preco":   4599.90,
  "estoque": 15
}
```

---

## 🎓 Conceitos React Ensinados

### 1. Componentes Funcionais
```jsx
export default function MeuComponente({ prop1, onVoltar }) {
  return <div>{prop1} <button onClick={onVoltar}>Voltar</button></div>;
}
```

### 2. useState — Gerenciamento de Estado
```jsx
const [produtos, setProdutos] = useState([]);
const [loading, setLoading]   = useState(false);
const [form, setForm]         = useState({ nome: "", preco: "", estoque: "" });

// Atualizar um campo sem perder os outros (spread operator)
setForm(prev => ({ ...prev, nome: "Notebook" }));
```

### 3. useEffect — Carregar dados ao montar
```jsx
useEffect(() => {
  carregarProdutos(); // executa UMA vez ao montar o componente
}, []);
```

### 4. fetch com async/await
```jsx
async function carregarProdutos() {
  try {
    setLoading(true);
    const response = await fetch("/api/produtos");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    setProdutos(data);
  } catch (err) {
    setErro(err.message);
  } finally {
    setLoading(false);
  }
}
```

### 5. POST com JSON no corpo
```jsx
const response = await fetch("/api/produtos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ nome: "Notebook", preco: 4599.90, estoque: 15 }),
});
```

### 6. Formulário controlado com handler genérico
```jsx
function handleChange(e) {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, [name]: value }));
}

<input name="nome"    value={form.nome}    onChange={handleChange} />
<input name="preco"   value={form.preco}   onChange={handleChange} />
<input name="estoque" value={form.estoque} onChange={handleChange} />
```

---

## 🔧 Dicas de Integração com Spring Boot

### Habilitar CORS no Spring Boot (alternativa ao proxy)
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/produtos")
public class ProdutoController { ... }
```

### Deploy integrado (produção)
```bash
npm run build
cp -r build/* src/main/resources/static/
./mvnw spring-boot:run   # serve frontend + API juntos
```

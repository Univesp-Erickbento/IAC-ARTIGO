# 🏗️ IaC Explorer — Catálogo Dinâmico de Ferramentas DevOps

**Projeto acadêmico:** Catálogo interativo em React com gerenciamento de estado, renderização dinâmica e busca em tempo real.

---

## 📌 Sobre o Projeto

**IaC Explorer** é um catálogo dinâmico de ferramentas e serviços de **Infrastructure as Code (IaC)** e **DevOps**. O projeto demonstra:

- ✅ Renderização dinâmica com `map()`
- ✅ Gerenciamento de estado com `useState`
- ✅ Busca e filtros em tempo real
- ✅ Tipagem segura com **TypeScript**
- ✅ Interface responsiva com **Bootstrap 5**
- ✅ Arquitetura educacional e profissional

O catálogo é contextualizado para um **TCC sobre Automação de Provisionamento de Infraestrutura** usando Terraform e Ansible, incluindo ferramentas reais (Docker, Kubernetes, GitHub Actions) e Cloud Providers (AWS, Azure, GCP).

---

## 🎯 Requisitos Atendidos

| Requisito | Status |
|-----------|--------|
| Catálogo TCC-relevante (ferramentas DevOps) | ✅ |
| Renderização dinâmica com `map()` | ✅ |
| Uso correto de `key` com ids únicos | ✅ |
| `useState` para gerenciar estado e busca | ✅ |
| Busca e filtros em tempo real | ✅ |
| Interface TypeScript tipada | ✅ |
| Separação clara entre dados e props | ✅ |
| Estilização Bootstrap responsiva | ✅ |
| Tratamento de "sem resultados" | ✅ |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/react-tcc.git
cd react-tcc

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em: **http://localhost:5174/**

### Build para Produção

```bash
npm run build
npm run preview
```

---

## 🛠️ Tecnologias

- **React 19** — Framework frontend
- **TypeScript** — Tipagem estática
- **Vite 8** — Build tool e dev server
- **Bootstrap 5** — Estilos e componentes
- **Bootstrap Icons** — Ícones SVG

---

## 📂 Estrutura do Projeto

```
src/
├── App.tsx                    # Componente principal (ferramentas, estado)
├── components/
│   └── FerramentaCard.tsx    # Componente de card individual
├── main.tsx                   # Entry point React
css/
├── style.css                  # Estilos customizados
index.html                      # HTML base
package.json                    # Dependências
tsconfig.json                   # Configuração TypeScript
vite.config.ts                  # Configuração Vite
```

---

## 💡 Funcionalidades Principais

### 1. Renderização Dinâmica (map)

```typescript
ferramentasFiltradas.map(f => (
    <FerramentaCard key={f.id} ferramenta={f} />
))
```

- Converte array de ferramentas em componentes React
- Usa `key={f.id}` para otimizar re-renderização
- Renderiza 5+ ferramentas e 3 cloud providers

### 2. Gerenciamento de Estado (useState)

```typescript
const [busca, setBusca] = useState("");
const [activeFilter, setActiveFilter] = useState<string>("Todas");
const [ferramentas] = useState<Ferramenta[]>([...]);
```

- **busca**: termo digitado no input
- **activeFilter**: qual categoria está selecionada
- **ferramentas**: array de dados

### 3. Busca e Filtros em Tempo Real

```typescript
const ferramentasFiltradas = ferramentas.filter(f => {
    const matchesSearch = 
        f.nome.toLowerCase().includes(busca.toLowerCase()) ||
        f.categoria.toLowerCase().includes(busca.toLowerCase());
    
    if (activeFilter === "Todas") return matchesSearch;
    return f.categoria === activeFilter && matchesSearch;
});
```

- Busca por nome OU categoria
- Case-insensitive
- Combina busca + filtro
- Re-executa automaticamente quando estado muda

### 4. Categorias e Filtros

- **Todas** — Exibe todas as ferramentas
- **Provisionamento** — Terraform
- **Configuração** — Ansible
- **CI/CD** — GitHub Actions
- **Containers** — Docker
- **Orquestração** — Kubernetes
- **Provedores** — AWS, Azure, Google Cloud

---

## 🎨 Interface

### Seções Principais

1. **Hero Section** — Título e descrição
2. **Estatísticas** — 4 cards com métricas (Cloud Providers, Ferramentas, Ambientes, Automação %)
3. **Filtros** — Botões interativos por categoria
4. **Busca** — Input em tempo real
5. **Fluxo de Arquitetura** — Visual do pipeline
6. **Timeline** — Etapas de provisionamento
7. **Trabalhos Relacionados** — Referências acadêmicas
8. **Benefícios** — Lista com ícones
9. **Gráfico** — Distribuição de tecnologias
10. **Catálogo** — Cards dinâmicas ou provedores

---

## 📝 Dados de Exemplo

### Ferramenta

```typescript
interface Ferramenta {
    id: number;
    nome: string;
    categoria: string;
    descricao: string;
    status?: string;
}

// Exemplo
{
    id: 1,
    nome: "Terraform",
    categoria: "Provisionamento",
    descricao: "Provisionamento automatizado de recursos em nuvem...",
    status: "Produção"
}
```

### Cloud Provider

```typescript
{
    id: "aws",
    nome: "AWS",
    descricao: "Amazon Web Services"
}
```

---

## 🧪 Verificação de Requisitos

Para validar se todos os requisitos estão atendidos, veja: **[ANALISE_REQUISITOS.md](ANALISE_REQUISITOS.md)**

Checklist visual dos pontos cobertos:
- ✅ 5 ferramentas (>4 mínimo)
- ✅ 3 cloud providers
- ✅ 7 filtros funcionais
- ✅ Busca case-insensitive
- ✅ Sem resultados tratado
- ✅ TypeScript tipado
- ✅ Bootstrap responsivo (mobile-first)

---

## 🎬 Vídeo de Apresentação

Para entender a implementação em detalhes, veja o roteiro: **[ROTEIRO_VIDEO.md](ROTEIRO_VIDEO.md)**

Tópicos cobertos no vídeo (3-4 min):
1. Relação com o TCC
2. Renderização dinâmica (`map()`)
3. Gerenciamento de estado (`useState`)
4. Busca em tempo real (interação)
5. TypeScript e tipagem
6. Desafios enfrentados

---

## ✍️ Autor

**Matheus Bento**  
TCC: *Automação de Provisionamento de Infraestrutura em Nuvem utilizando Terraform e Ansible*

---

## 📄 Licença

Este projeto é fornecido como parte de atividade acadêmica.

---

## 📞 Contato & Repositório

- **GitHub:** [seu-usuario/react-tcc](https://github.com/seu-usuario/react-tcc)
- **SIGAA:** [Link da atividade]

---

## 🔗 Recursos Adicionais

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.0/)
- [Vite Guide](https://vitejs.dev/guide/)

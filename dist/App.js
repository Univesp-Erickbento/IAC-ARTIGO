import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ProjectSummaryCard } from "./components/ProjectSummaryCard";
function App() {
    const projeto = {
        title: "Painel de Provisionamento IaC",
        description: "Componente que apresenta o foco do TCC: automação de infraestrutura na nuvem usando Terraform e Ansible.",
        cloudProvider: "AWS / Azure / GCP",
        tool: "Terraform + Ansible",
        environment: "Desenvolvimento e Produção",
        isActive: true,
        features: [
            "Versionamento de infraestrutura",
            "Configuração automatizada de servidores",
            "Monitoramento de estados e deploys",
        ],
    };
    return (_jsxs("div", { className: "container py-5", children: [_jsxs("header", { className: "text-center mb-5", children: [_jsx("h1", { className: "display-6 fw-bold", children: "IaC Explorer" }), _jsx("p", { className: "lead text-secondary", children: "Componente React para destacar o prop\u00F3sito do seu TCC de provisionamento em nuvem." })] }), _jsx("div", { className: "row justify-content-center", children: _jsx("div", { className: "col-lg-8", children: _jsx(ProjectSummaryCard, { ...projeto }) }) })] }));
}
export default App;

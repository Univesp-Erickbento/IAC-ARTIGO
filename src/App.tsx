import { ProjectSummaryCard } from "./components/ProjectSummaryCard";

function App() {
    const projeto = {
        title: "Painel de Provisionamento IaC",
        description:
            "Componente que apresenta o foco do TCC: automação de infraestrutura na nuvem usando Terraform e Ansible.",
        cloudProvider: "AWS / Azure / GCP",
        tool: "Terraform + Ansible",
        environment: "Desenvolvimento e Produção",
        isActive: false,
        features: [
            "Versionamento de infraestrutura",
            "Configuração automatizada de servidores",
            "Monitoramento de estados e deploys",
        ],
    };

    return (
        <div className="container py-5">
            <header className="text-center mb-5">
                <h1 className="display-6 fw-bold">IaC Explorer</h1>
                <p className="lead text-secondary">
                    Componente React para destacar o propósito do seu TCC de provisionamento em nuvem.
                </p>
            </header>

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <ProjectSummaryCard {...projeto} />
                </div>
            </div>
        </div>
    );
}

export default App;

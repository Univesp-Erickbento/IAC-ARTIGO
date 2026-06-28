import { useState } from "react";
import FerramentaCard from "./components/FerramentaCard";

interface Ferramenta {
    id: number;
    nome: string;
    categoria: string;
    descricao: string;
    status?: string;
}

function App() {

    const [busca, setBusca] = useState("");
    const [activeFilter, setActiveFilter] = useState<string>("Todas");

    const [ferramentas] = useState<Ferramenta[]>([
        {
            id: 1,
            nome: "Terraform",
            categoria: "Provisionamento",
            descricao:
                "Provisionamento automatizado de recursos em nuvem utilizando Infraestrutura como Código.",
            status: "Produção"
        },
        {
            id: 2,
            nome: "Ansible",
            categoria: "Configuração",
            descricao:
                "Automação de configuração de servidores através de Playbooks YAML.",
            status: "Produção"
        },
        {
            id: 3,
            nome: "Docker",
            categoria: "Containers",
            descricao:
                "Empacotamento de aplicações em containers padronizados.",
            status: "Homologação"
        },
        {
            id: 4,
            nome: "Kubernetes",
            categoria: "Orquestração",
            descricao:
                "Gerenciamento e orquestração de containers em escala.",
            status: "Planejado"
        },
        {
            id: 5,
            nome: "GitHub Actions",
            categoria: "CI/CD",
            descricao:
                "Automação de pipelines de integração e entrega contínua.",
            status: "Produção"
        }
    ]);

    const cloudProviders = [
        { id: "aws", nome: "AWS", descricao: "Amazon Web Services" },
        { id: "azure", nome: "Azure", descricao: "Microsoft Azure" },
        { id: "gcp", nome: "Google Cloud", descricao: "Google Cloud Platform" }
    ];

    const filters = [
        "Todas",
        "Provisionamento",
        "Configuração",
        "CI/CD",
        "Containers",
        "Orquestração",
        "Provedores"
    ];

    const ferramentasFiltradas = ferramentas.filter(f => {
        const matchesSearch =
            f.nome.toLowerCase().includes(busca.toLowerCase()) ||
            f.categoria.toLowerCase().includes(busca.toLowerCase());

        if (activeFilter === "Todas") return matchesSearch;
        if (activeFilter === "Provedores") return false;
        return f.categoria === activeFilter && matchesSearch;
    });

    return (
        <div className="container py-4">

            {/* Hero */}
            <div className="hero bg-dark text-white rounded p-4 mb-4 shadow-sm">
                <div className="d-md-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="mb-2">IaC Explorer</h1>
                        <p className="mb-0">
                            Automação de Provisionamento de Infraestrutura em Nuvem
                            utilizando Terraform e Ansible — Perspectiva de Engenharia de Software
                        </p>
                    </div>
                    <div className="mt-3 mt-md-0">
                        <button className="btn btn-primary btn-lg">
                            Explorar Tecnologias
                        </button>
                    </div>
                </div>
            </div>

            {/* Objetivo */}
            <div className="alert alert-info shadow-sm">
                <h5>Infrastructure as Code (IaC)</h5>

                <p className="mb-0">
                    Infrastructure as Code (IaC) é uma abordagem onde a infraestrutura de TI (servidores, redes, bancos de 
                    dados e serviços) é definida e gerenciada por meio de código, em vez de configurações manuais. Em vez de 
                    configurar tudo “na mão”, você descreve o estado desejado em arquivos e ferramentas automatizam a criação 
                    do ambiente.
                </p>
            </div>

            {/* Estatísticas mais relevantes ao TCC */}
            <div className="row g-3 my-4">
                <div className="col-sm-6 col-md-3">
                    <div className="card text-center shadow stat-card p-3">
                        <h3>3</h3>
                        <p className="mb-0">Cloud Providers</p>
                    </div>
                </div>

                <div className="col-sm-6 col-md-3">
                    <div className="card text-center shadow stat-card p-3">
                        <h3>5</h3>
                        <p className="mb-0">Ferramentas DevOps</p>
                    </div>
                </div>

                <div className="col-sm-6 col-md-3">
                    <div className="card text-center shadow stat-card p-3">
                        <h3>12</h3>
                        <p className="mb-0">Ambientes Provisionados</p>
                    </div>
                </div>

                <div className="col-sm-6 col-md-3">
                    <div className="card text-center shadow stat-card p-3">
                        <h3>98%</h3>
                        <p className="mb-0">Automação</p>
                    </div>
                </div>
            </div>

            {/* Filtros */}
            <div className="mb-3 d-flex gap-2 flex-wrap">
                {filters.map(f => (
                    <button
                        key={f}
                        className={`btn btn-sm ${activeFilter === f ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setActiveFilter(f)}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Busca */}
            <div className="mb-4 d-md-flex gap-3">
                <input
                    type="text"
                    className="form-control mb-2 mb-md-0"
                    placeholder="Pesquisar por nome ou categoria..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
                <div>
                    <button className="btn btn-outline-primary ms-0">Nova Busca</button>
                </div>
            </div>

            {/* Catálogo principal (moved up so filters show immediately) */}
            <div className="mt-3">
                {activeFilter === 'Provedores' ? (
                    <div className="row mb-4">
                        {cloudProviders.map(p => (
                            <div key={p.id} className="col-md-4">
                                <div className="card mb-3 shadow-sm">
                                    <div className="card-body">
                                        <h5>{p.nome}</h5>
                                        <p className="mb-0 text-muted">{p.descricao}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    ferramentasFiltradas.length > 0 ? (
                        ferramentasFiltradas.map(f => (
                            <FerramentaCard key={f.id} ferramenta={f} />
                        ))
                    ) : (
                        <div className="alert alert-warning">Nenhuma ferramenta encontrada.</div>
                    )
                )}
            </div>

            <div className="row">
                <div className="col-lg-8">

                    {/* Arquitetura visual */}
                    <div className="card shadow mb-4 p-3">
                        <h5>Fluxo de Arquitetura</h5>
                        <div className="d-flex flex-column align-items-center py-3">
                            <div className="flow-item p-2 mb-2 bg-light rounded w-100 text-center">GitHub</div>
                            <i className="bi bi-chevron-down fs-4 text-muted"></i>
                            <div className="flow-item p-2 mb-2 bg-light rounded w-100 text-center">GitHub Actions</div>
                            <i className="bi bi-chevron-down fs-4 text-muted"></i>
                            <div className="flow-item p-2 mb-2 bg-light rounded w-100 text-center">Terraform</div>
                            <i className="bi bi-chevron-down fs-4 text-muted"></i>
                            <div className="flow-item p-2 mb-2 bg-light rounded w-100 text-center">Ansible</div>
                            <i className="bi bi-chevron-down fs-4 text-muted"></i>
                            <div className="flow-item p-2 mb-2 bg-light rounded w-100 text-center">AWS / Azure / GCP</div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="card shadow mb-4 p-3">
                        <h5>Timeline de Provisionamento</h5>
                        <ol className="timeline-list">
                            <li>Commit realizado</li>
                            <li>Pipeline iniciada</li>
                            <li>Terraform provisiona infraestrutura</li>
                            <li>Ansible configura servidores</li>
                            <li>Ambiente disponível</li>
                        </ol>
                    </div>

                    {/* Trabalhos Relacionados */}
                    <div className="card shadow mb-4 p-3">
                        <h5>Trabalhos Relacionados</h5>
                        <ul>
                            <li><strong>Citadin e Lorenzon (2024)</strong> — Automação com IaC em pipelines</li>
                            <li><strong>Noll e Pretto (2020)</strong> — Infraestrutura automatizada DevOps</li>
                            <li><strong>Pathak (2024)</strong> — Benefícios e desafios do Terraform e Ansible</li>
                        </ul>
                    </div>

                </div>

                <div className="col-lg-4">

                    {/* Benefícios */}
                    <div className="card shadow mb-4 p-3">
                        <h6>Benefícios da Solução</h6>
                        <ul className="list-unstyled mb-0">
                            <li><i className="bi bi-check-circle-fill text-success me-2"></i>Padronização dos ambientes</li>
                            <li><i className="bi bi-check-circle-fill text-success me-2"></i>Redução de erros humanos</li>
                            <li><i className="bi bi-check-circle-fill text-success me-2"></i>Escalabilidade</li>
                            <li><i className="bi bi-check-circle-fill text-success me-2"></i>Recuperação rápida</li>
                            <li><i className="bi bi-check-circle-fill text-success me-2"></i>Automação completa</li>
                        </ul>
                    </div>

                    {/* Gráfico simples */}
                    <div className="card shadow mb-4 p-3">
                        <h6>Tecnologias Utilizadas</h6>
                        <div className="mb-2 small">Terraform <span className="float-end">40%</span></div>
                        <div className="progress mb-3" style={{height: '10px'}}>
                            <div className="progress-bar bg-success" role="progressbar" style={{width: '40%'}} aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}></div>
                        </div>

                        <div className="mb-2 small">Ansible <span className="float-end">30%</span></div>
                        <div className="progress mb-3" style={{height: '10px'}}>
                            <div className="progress-bar bg-info" role="progressbar" style={{width: '30%'}} aria-valuenow={30} aria-valuemin={0} aria-valuemax={100}></div>
                        </div>

                        <div className="mb-2 small">CI/CD <span className="float-end">20%</span></div>
                        <div className="progress mb-3" style={{height: '10px'}}>
                            <div className="progress-bar bg-primary" role="progressbar" style={{width: '20%'}} aria-valuenow={20} aria-valuemin={0} aria-valuemax={100}></div>
                        </div>

                        <div className="mb-2 small">Monitoramento <span className="float-end">10%</span></div>
                        <div className="progress" style={{height: '10px'}}>
                            <div className="progress-bar bg-warning" role="progressbar" style={{width: '10%'}} aria-valuenow={10} aria-valuemin={0} aria-valuemax={100}></div>
                        </div>
                    </div>

                    {/* Provedores de Nuvem */}
                    <div className="card shadow mb-4 p-3">
                        <h6>Provedores de Nuvem</h6>
                        <div className="d-flex flex-column gap-2">
                            {cloudProviders.map(p => (
                                <div key={p.id} className="d-flex align-items-center gap-2 p-2 bg-light rounded">
                                    <i className="bi bi-cloud-fill fs-4"></i>
                                    <div>
                                        <div className="fw-bold">{p.nome}</div>
                                        <div className="small text-muted">{p.descricao}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>

            {/* Catálogo principal */}
            <div className="mt-3">
                {activeFilter === 'Provedores' ? (
                    <div className="row">
                        {cloudProviders.map(p => (
                            <div key={p.id} className="col-md-4">
                                <div className="card mb-3 shadow-sm">
                                    <div className="card-body">
                                        <h5>{p.nome}</h5>
                                        <p className="mb-0 text-muted">{p.descricao}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    ferramentasFiltradas.length > 0 ? (
                        ferramentasFiltradas.map(f => (
                            <FerramentaCard key={f.id} ferramenta={f} />
                        ))
                    ) : (
                        <div className="alert alert-warning">Nenhuma ferramenta encontrada.</div>
                    )
                )}
            </div>

        </div>
    );
}

export default App;
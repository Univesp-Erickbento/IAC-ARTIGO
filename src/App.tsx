import { useEffect, useMemo, useState } from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import FormProvisionamento from "./components/FormProvisionamento";
import ProvisionamentoCard from "./components/ProvisionamentoCard";

import { Provisionamento } from "./types/Provisionamento";

function App() {

    const [provisionamentos, setProvisionamentos] =
        useState<Provisionamento[]>([]);

    const [mensagem, setMensagem] = useState("");

    function receberProvisionamento(
        dados: Provisionamento
    ) {

        setProvisionamentos((prev) => [dados, ...prev]);
        setMensagem("✔ Provisionamento solicitado com sucesso!");

    }

    const ultimoProvisionamento = provisionamentos[0] ?? null;

    useEffect(() => {

        document.title = ultimoProvisionamento
            ? `IaC Explorer - ${ultimoProvisionamento.nomeAmbiente}`
            : "IaC Explorer";

    }, [ultimoProvisionamento]);

    const estatisticas = useMemo(() => {
        const total = provisionamentos.length;

        const contagem = provisionamentos.reduce(
            (acc, item) => {
                acc.cloud[item.cloudProvider] =
                    (acc.cloud[item.cloudProvider] || 0) + 1;
                acc.ferramenta[item.ferramenta] =
                    (acc.ferramenta[item.ferramenta] || 0) + 1;
                return acc;
            },
            {
                cloud: {} as Record<string, number>,
                ferramenta: {} as Record<string, number>,
            }
        );

        const maisUsada = (map: Record<string, number>) =>
            Object.entries(map)
                .sort(([, a], [, b]) => b - a)
                .map(([key]) => key)[0] ?? "—";

        return {
            total,
            cloudMaisUtilizada: maisUsada(contagem.cloud),
            ferramentaMaisUtilizada: maisUsada(contagem.ferramenta),
        };
    }, [provisionamentos]);

    return (

    <div className="container py-5">

        <div className="dashboard-header text-center mb-5 rounded-4 shadow-sm overflow-hidden">
            <div className="pb-4 pt-5 px-4">
                <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                    <span className="dashboard-icon">☁</span>
                    <h1 className="display-5 fw-bold mb-0">IaC Explorer</h1>
                </div>
                <p className="lead text-white mb-1">
                    Sistema de Provisionamento Automatizado
                </p>
                <p className="text-white-50 mb-0">
                    Terraform, Ansible e histórico de solicitações para seu TCC
                </p>
            </div>
        </div>

        {

            mensagem && (

                <div className="alert alert-success shadow">

                    {mensagem}

                </div>

            )

        }

        <div className="row gy-4">

            <div className="col-xl-4">

                <FormProvisionamento
                    onProvisionar={receberProvisionamento}
                />

            </div>

            <div className="col-xl-8">

                <div className="row g-4">

                    <div className="col-md-6">
                        {ultimoProvisionamento ? (
                            <ProvisionamentoCard
                                provisionamento={ultimoProvisionamento}
                            />
                        ) : (
                            <div className="card shadow-sm border-0 h-100">
                                <div className="card-body d-flex align-items-center justify-content-center">
                                    <div className="text-center">
                                        <i className="bi bi-cloud fs-1 text-secondary"></i>
                                        <h5 className="mt-3">Nenhum provisionamento realizado</h5>
                                        <p className="text-muted mb-0">
                                            Preencha o formulário ao lado para iniciar.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="col-md-6">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-header bg-secondary text-white">
                                <h4 className="mb-0">
                                    <i className="bi bi-bar-chart-line me-2"></i>
                                    Estatísticas
                                </h4>
                            </div>
                            <div className="card-body">
                                <div className="stat-item mb-3">
                                    <span className="stat-value">{estatisticas.total}</span>
                                    <p className="stat-label mb-0">Provisionamentos</p>
                                </div>
                                <div className="stat-item mb-3">
                                    <span className="stat-value">{estatisticas.cloudMaisUtilizada}</span>
                                    <p className="stat-label mb-0">Cloud mais utilizada</p>
                                </div>
                                <div className="stat-item mb-0">
                                    <span className="stat-value">{estatisticas.ferramentaMaisUtilizada}</span>
                                    <p className="stat-label mb-0">Ferramenta mais usada</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12">
                        <div className="card shadow-sm border-0">
                            <div className="card-header bg-dark text-white">
                                <h4 className="mb-0">
                                    <i className="bi bi-clock-history me-2"></i>
                                    Histórico de Provisionamentos
                                </h4>
                            </div>
                            <div className="card-body">
                                {provisionamentos.length === 0 ? (
                                    <p className="text-muted mb-0">
                                        Nenhuma solicitação ainda. Faça uma provisão para ver o histórico.
                                    </p>
                                ) : (
                                    <div className="history-list">
                                        {provisionamentos.map((item) => (
                                            <div key={item.id} className="history-item p-3 mb-3 rounded-4 shadow-sm">
                                                <div className="d-flex align-items-start justify-content-between gap-3">
                                                    <div>
                                                        <h6 className="mb-1 fw-bold">{item.nomeAmbiente}</h6>
                                                        <small className="text-muted">{item.tipoAmbiente}</small>
                                                    </div>
                                                    <span className="badge bg-success">✔</span>
                                                </div>
                                                <div className="mt-3 row g-2">
                                                    <div className="col-sm-6">
                                                        <span className="badge bg-primary me-1">{item.cloudProvider}</span>
                                                        <span className="badge bg-white text-dark border">Cloud</span>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <span className="badge bg-info text-dark me-1">{item.ferramenta}</span>
                                                        <span className="badge bg-white text-dark border">Ferramenta</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </div>

    </div>

);
}

export default App;
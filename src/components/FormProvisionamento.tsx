import { useState } from "react";
import { Provisionamento } from "../types/Provisionamento";

interface FormProvisionamentoProps {
    onProvisionar: (dados: Provisionamento) => void;
}

function FormProvisionamento({ onProvisionar }: FormProvisionamentoProps) {

    const [nomeAmbiente, setNomeAmbiente] = useState("");
    const [cloudProvider, setCloudProvider] = useState("AWS");
    const [ferramenta, setFerramenta] = useState("Terraform");
    const [tipoAmbiente, setTipoAmbiente] = useState("Desenvolvimento");

    function enviarFormulario(event: React.FormEvent) {
        event.preventDefault();

        const novoProvisionamento: Provisionamento = {
            id: Date.now(),
            nomeAmbiente,
            cloudProvider,
            ferramenta,
            tipoAmbiente
        };

        onProvisionar(novoProvisionamento);

        // Limpa o formulário
        setNomeAmbiente("");
        setCloudProvider("AWS");
        setFerramenta("Terraform");
        setTipoAmbiente("Desenvolvimento");
    }

    return (

        <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">

                <h4 className="mb-0">
                    <i className="bi bi-cloud-upload me-2"></i>
                    Solicitação de Provisionamento
                </h4>

            </div>

            <div className="card-body">

                <form onSubmit={enviarFormulario}>

                    <div className="mb-3">

                        <label className="form-label fw-bold">
                            Nome do Ambiente
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ex.: Ambiente Desenvolvimento"
                            value={nomeAmbiente}
                            onChange={(e) => setNomeAmbiente(e.target.value)}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-bold">
                            Cloud Provider
                        </label>

                        <select
                            className="form-select"
                            value={cloudProvider}
                            onChange={(e) => setCloudProvider(e.target.value)}
                        >
                            <option>AWS</option>
                            <option>Azure</option>
                            <option>Google Cloud</option>
                        </select>

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-bold">
                            Ferramenta
                        </label>

                        <select
                            className="form-select"
                            value={ferramenta}
                            onChange={(e) => setFerramenta(e.target.value)}
                        >
                            <option>Terraform</option>
                            <option>Ansible</option>
                        </select>

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-bold">
                            Tipo de Ambiente
                        </label>

                        <select
                            className="form-select"
                            value={tipoAmbiente}
                            onChange={(e) => setTipoAmbiente(e.target.value)}
                        >
                            <option>Desenvolvimento</option>
                            <option>Homologação</option>
                            <option>Produção</option>
                        </select>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100"
                    >
                        <i className="bi bi-rocket-takeoff me-2"></i>
                        Solicitar Provisionamento
                    </button>

                </form>

            </div>

        </div>

    );
}

export default FormProvisionamento;
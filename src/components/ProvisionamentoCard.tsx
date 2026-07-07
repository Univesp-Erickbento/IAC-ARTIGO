import { Provisionamento } from "../types/Provisionamento";

interface ProvisionamentoCardProps {
    provisionamento: Provisionamento;
}

function ProvisionamentoCard({
    provisionamento
}: ProvisionamentoCardProps) {

    const data = new Date().toLocaleString("pt-BR");

    return (

        <div className="card shadow border-0 h-100">

            <div className="card-header bg-success text-white">

                <h4 className="mb-0">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Última Solicitação
                </h4>

            </div>

            <div className="card-body">

                <div className="mb-3">

                    <small className="text-muted">
                        Nome do Ambiente
                    </small>

                    <h5>
                        {provisionamento.nomeAmbiente}
                    </h5>

                </div>

                <hr />

                <div className="row">

                    <div className="col-6 mb-3">

                        <small className="text-muted">

                            <i className="bi bi-cloud me-1"></i>

                            Cloud

                        </small>

                        <h6>
                            {provisionamento.cloudProvider}
                        </h6>

                    </div>

                    <div className="col-6 mb-3">

                        <small className="text-muted">

                            <i className="bi bi-tools me-1"></i>

                            Ferramenta

                        </small>

                        <h6>
                            {provisionamento.ferramenta}
                        </h6>

                    </div>

                </div>

                <div className="mb-3">

                    <small className="text-muted">

                        <i className="bi bi-hdd-network me-1"></i>

                        Tipo de Ambiente

                    </small>

                    <h6>
                        {provisionamento.tipoAmbiente}
                    </h6>

                </div>

                <div className="mb-3">

                    <small className="text-muted">

                        <i className="bi bi-clock-history me-1"></i>

                        Data da Solicitação

                    </small>

                    <p className="mb-0">
                        {data}
                    </p>

                </div>

                <hr />

                <span className="badge bg-success fs-6">

                    Provisionamento Solicitado

                </span>

            </div>

        </div>

    );

}

export default ProvisionamentoCard;
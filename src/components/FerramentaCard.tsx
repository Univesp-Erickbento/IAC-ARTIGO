interface Ferramenta {
    id: number;
    nome: string;
    categoria: string;
    descricao: string;
    status?: string;
}

interface FerramentaCardProps {
    ferramenta: Ferramenta;
}

function FerramentaCard({
    ferramenta
}: FerramentaCardProps) {

    const corStatus =
        ferramenta.status === "Produção"
            ? "success"
            : ferramenta.status === "Homologação"
            ? "warning"
            : "secondary";

    return (
        <div className="card ferramenta-card shadow-sm mb-4">

            <div className="card-body">

                <div className="d-flex justify-content-between align-items-center">

                    <h4 className="mb-2">
                        {ferramenta.nome}
                    </h4>

                    {
                        ferramenta.status && (

                            <span className={`badge bg-${corStatus}`}>
                                {ferramenta.status}
                            </span>

                        )
                    }

                </div>

                <span className="badge bg-primary mb-3">
                    {ferramenta.categoria}
                </span>

                <p>
                    {ferramenta.descricao}
                </p>

            </div>

        </div>
    );
}

export default FerramentaCard;
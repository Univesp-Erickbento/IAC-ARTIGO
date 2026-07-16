export interface ProjectSummaryCardProps {
    title: string;
    description: string;
    cloudProvider: string;
    tool: string;
    environment: string;
    isActive?: boolean;
    features?: string[];
}

export function ProjectSummaryCard({
    title,
    description,
    cloudProvider,
    tool,
    environment,
    isActive = false,
    features = [],
}: ProjectSummaryCardProps) {
    return (
        <div className={`card shadow-sm border-0 ${isActive ? "border-primary" : ""}`}>
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">{title}</h5>
                {isActive ? (
                    <span className="badge bg-success">Ativo</span>
                ) : (
                    <span className="badge bg-secondary">Planejado</span>
                )}
            </div>
            <div className="card-body">
                <p className="card-text">{description}</p>
                <div className="mb-3">
                    <span className="badge bg-info text-dark me-2">{cloudProvider}</span>
                    <span className="badge bg-secondary">{tool}</span>
                </div>
                <div className="mb-3">
                    <strong>Ambiente:</strong> {environment}
                </div>

                {features.length > 0 ? (
                    <div className="list-group list-group-flush">
                        {features.map((feature) => (
                            <div key={feature} className="list-group-item bg-transparent border-0 px-0 py-1">
                                • {feature}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="alert alert-warning py-2 mb-0">
                        Nenhuma funcionalidade extra definida ainda.
                    </div>
                )}
            </div>
            {isActive && (
                <div className="card-footer text-muted">
                    O sistema de provisionamento está em desenvolvimento contínuo.
                </div>
            )}
        </div>
    );
}

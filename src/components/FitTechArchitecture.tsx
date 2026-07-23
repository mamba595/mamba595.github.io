export function FitTechArchitecture() {
  return (
    <div className="architecture-panel" aria-label="Evolución de la arquitectura de FitTech">
      <div className="architecture-header">
        <p>La misma API con dos enfoques de orquestación.</p>
      </div>
      <div className="architecture-grid">
        <figure>
          <div className="architecture-stage">
            <div>
              <strong>ECS Fargate</strong>
              <small>ALB · tareas gestionadas · RDS</small>
            </div>
          </div>
          <img
            src="/images/fittech-ecs-architecture.png"
            alt="Arquitectura de FitTech en AWS con ECS Fargate, RDS, balanceador y dos zonas de disponibilidad"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <figure>
          <div className="architecture-stage">
            <div>
              <strong>EKS + Helm</strong>
              <small>Node group · Service · probes</small>
            </div>
          </div>
          <img
            src="/images/fittech-eks-architecture.png"
            alt="Arquitectura migrada de FitTech en AWS con EKS, nodos EC2, RDS y balanceador"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </div>
  )
}

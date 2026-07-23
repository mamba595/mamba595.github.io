export interface ProjectLink {
  label: string
  href: string
}

export interface FeaturedProject {
  id: string
  title: string
  summary: string
  challenge: string
  decisions: string[]
  scope: string
  learning?: string
  technologies: string[]
  links: ProjectLink[]
  accent: 'blue' | 'cyan' | 'violet' | 'amber'
}

export interface AdditionalProject {
  id: string
  title: string
  summary: string
  technologies: string[]
  links: ProjectLink[]
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'fittech',
    title: 'FitTech: API REST e infraestructura en AWS',
    summary:
      'API de fitness y nutrición con contenedores, Terraform, CI/CD y dos variantes de despliegue: ECS Fargate y EKS.',
    challenge:
      'Construir una API con autenticación y persistencia, y llevarla más allá del entorno local con una entrega automatizada y una red cloud diseñada explícitamente.',
    decisions: [
      'FastAPI, SQLAlchemy y PostgreSQL para separar API, validación y persistencia.',
      'VPC multi-AZ con subredes públicas y privadas, RDS y tareas sin exposición directa.',
      'Terraform para expresar la infraestructura de ECS y su posterior evolución a EKS.',
      'GitHub Actions para lint, pruebas, análisis de dependencias, escaneo de imagen, integración y despliegue efímero.',
      'Helm, probes de salud y un node group gestionado para la migración a Kubernetes.',
    ],
    scope:
      'El historial público conserva ejecuciones completas del pipeline: construcción y publicación de imagen, pruebas de integración, despliegue y health check.',
    learning:
      'Este proyecto me permitió recorrer el ciclo completo: programar el backend, contenerizarlo, definir la infraestructura, desplegarlo y automatizar las comprobaciones de entrega.',
    technologies: [
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL',
      'Alembic',
      'Docker',
      'Terraform',
      'AWS',
      'ECS',
      'EKS',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
      'pytest',
    ],
    links: [
      { label: 'Repositorio original', href: 'https://github.com/mamba595/FitTech' },
      {
        label: 'Migración a EKS',
        href: 'https://github.com/mamba595/FitTech---Kubernetes-migration',
      },
    ],
    accent: 'blue',
  },
  {
    id: 'processorshub',
    title: 'ProcessorsHub: buscador y comparador de CPU y GPU',
    summary:
      'Proyecto académico colaborativo de tres personas para reunir especificaciones, benchmarks y precios de hardware en una aplicación web con backend, frontend y persistencia.',
    challenge:
      'Unificar datos de varias fuentes con formatos y disponibilidad diferentes, normalizar los modelos y ofrecer búsquedas y comparaciones reutilizando la información ya almacenada.',
    decisions: [
      'Arquitectura por capas con blueprints de Flask, servicios, repositorios SQLAlchemy y adaptadores externos.',
      'Adaptadores independientes para especificaciones, benchmarks y precios, con un conjunto curado de respaldo.',
      'Consultas en paralelo para reducir latencia y una capa de normalización para nombres, precios y resultados.',
      'PostgreSQL y Alembic en despliegue, con SQLite en memoria y adaptadores simulados durante las pruebas.',
      'Frontend con React, TypeScript y Vite; Docker multi-stage, Gunicorn y configuración para Google Cloud.',
      'Rate limiting, cabeceras de seguridad, health check, métricas y respuestas de error homogéneas.',
    ],
    scope:
      'Participé desde la arquitectura hasta la implementación.',
    technologies: [
      'Python',
      'Flask',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL',
      'Alembic',
      'React',
      'TypeScript',
      'Docker',
      'Gunicorn',
      'Google Cloud',
      'Cloud SQL',
      'Flask-Limiter',
      'Google Cloud Logging',
      'pytest',
      'Ruff',
    ],
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/pablofleitas/ProcessorsHub',
      },
    ],
    accent: 'amber',
  },
  {
    id: 'etl',
    title: 'Pipeline ETL para comercio electrónico brasileño',
    summary:
      'Procesamiento distribuido y controles de calidad para los datos públicos de Olist, orquestados como una secuencia reproducible de trabajos.',
    challenge:
      'Limpiar fuentes heterogéneas, validar relaciones y convertir los datos en tablas que puedan responder preguntas de negocio sin perder trazabilidad.',
    decisions: [
      'Seis trabajos de limpieza independientes ejecutables en paralelo.',
      'AWS Glue y PySpark para transformar DynamicFrames y DataFrames.',
      'Airflow para bloquear la transformación final si falla una dependencia.',
      'Parquet en S3 y Glue Data Catalog como capa de almacenamiento y descubrimiento.',
      'Consultas SQL para huérfanos, conciliación financiera, reglas de negocio y tablas de hechos.',
    ],
    scope:
      'Los notebooks conservan ejecuciones de Glue y el código incluye trece transformaciones SQL y trece salidas catalogadas.',
    learning:
      'El proyecto me enseñó el ciclo completo de los datos y la importancia de entender el dominio: los datos reales suelen llegar sucios, pero bien transformados pueden aportar mucho valor a un negocio.',
    technologies: [
      'Python',
      'PySpark',
      'AWS Glue',
      'Apache Airflow',
      'S3',
      'Glue Data Catalog',
      'SQL',
      'Parquet',
    ],
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/mamba595/ETL',
      },
    ],
    accent: 'cyan',
  },
  {
    id: 'victuai',
    title: 'VictuAI: QLoRA/NF4 sobre un modelo de 7B parámetros',
    summary:
      'Proyecto personal de aprendizaje supervisado para recomendaciones de dieta, con ajuste QLoRA/NF4 en Kaggle sobre dos GPU T4.',
    challenge:
      'Preparar los datos, ajustar un modelo de lenguaje de 7B parámetros y conectar el adaptador resultante a varias interfaces de inferencia.',
    decisions: [
      'Cuantización NF4 a 4 bits y LoRA para reducir el coste de entrenamiento.',
      'Bucle PyTorch propio con acumulación de gradiente y scheduler coseno.',
      'Adaptador publicado en Hugging Face en lugar de duplicar el modelo base.',
      'FastAPI, Gradio y una interfaz React como demostraciones de inferencia.',
    ],
    scope:
      'Existe un adaptador LoRA público con configuración, pesos SafeTensors y tokenizer.',
    learning:
      'Aprendí el flujo de deep learning alrededor de un LLM: preparación, ajuste eficiente, optimización de memoria, publicación del adaptador e integración de una demo mediante Python y túneles con ngrok.',
    technologies: [
      'Python',
      'PyTorch',
      'Transformers',
      'Hugging Face',
      'PEFT',
      'LoRA',
      'QLoRA',
      'bitsandbytes',
      'FastAPI',
      'Gradio',
      'React',
      'ngrok',
    ],
    links: [
      { label: 'Ver repositorio', href: 'https://github.com/mamba595/VictuAI' },
      { label: 'Adaptador en Hugging Face', href: 'https://huggingface.co/sse3ele3/VictuAI-v5' },
    ],
    accent: 'violet',
  },
]

export const additionalProjects: AdditionalProject[] = [
  {
    id: 'irrgarten',
    title: 'Irrgarten en Java y Ruby',
    summary:
      'Dos implementaciones de un juego de laberinto para Programación Dirigida y Orientada a Objetos, con dominio, turnos, combates, MVC, herencia y polimorfismo.',
    technologies: ['Java', 'Ruby', 'Swing', 'MVC', 'POO'],
    links: [
      { label: 'Java', href: 'https://github.com/mamba595/irrgarten' },
      { label: 'Ruby', href: 'https://github.com/mamba595/irrgarten-ruby' },
    ],
  },
  {
    id: 'neural-c',
    title: 'Red neuronal desde cero en C',
    summary:
      'Implementación didáctica desde cero de capas densas, memoria dinámica, operaciones con CBLAS y funciones de activación.',
    technologies: ['C', 'CBLAS', 'OpenBLAS', 'Memoria dinámica'],
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/mamba595/Deep-Neural-Net-from-scratch-in-C',
      },
    ],
  },
  {
    id: 'ml-algorithms',
    title: 'Algoritmos de Machine Learning',
    summary:
      'Colección de notebooks para regresión, clasificación y clustering sobre competiciones de Kaggle, combinando pipelines de scikit-learn y bucles de entrenamiento en PyTorch.',
    technologies: ['Python', 'scikit-learn', 'PyTorch', 'Pandas', 'Kaggle'],
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/mamba595/Machine-Learning-Algorithms',
      },
    ],
  },
]

export const technologies = [
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Oracle SQL',
  'SQL',
  'SQLAlchemy',
  'REST',
  'Pydantic',
  'Flask',
  'Alembic',
  'Uvicorn',
  'Gunicorn',
  'PyJWT',
  'OAuth2',
  'Passlib',
  'bcrypt',
  'Requests',
  'AWS',
  'Google Cloud',
  'Docker',
  'Terraform',
  'Kubernetes',
  'GitHub Actions',
  'Linux',
  'Git',
  'GitHub',
  'pytest',
  'Ruff',
  'Trivy',
  'Docker Compose',
  'ECS Fargate',
  'Amazon EKS',
  'Helm',
  'Amazon VPC',
  'Application Load Balancer',
  'Amazon ECR',
  'IAM',
  'Amazon RDS',
  'Cloud SQL',
  'Amazon S3',
  'CloudWatch',
  'Google Cloud Logging',
  'Secret Manager',
  'App Engine',
  'Cloud Run',
  'PySpark',
  'AWS Glue',
  'Apache Airflow',
  'Glue Data Catalog',
  'Parquet',
  'Pandas',
  'PyTorch',
  'scikit-learn',
  'Transformers',
  'Hugging Face',
  'PEFT',
  'LoRA',
  'QLoRA',
  'NF4',
  'bitsandbytes',
  'Accelerate',
  'Datasets',
  'Kaggle',
  'Gradio',
  'ngrok',
  'React',
  'TypeScript',
  'Vite',
  'HTML',
  'CSS',
  'Flask-Limiter',
  'C++',
  'C',
  'Java',
  'Ruby',
  'POO',
  'MVC',
  'Swing',
  'CBLAS',
  'OpenBLAS',
] as const

---
type: Reference
calendar: false
area:
  - "[[1. Personal]]"
date: 2026-11-17
updated: 2026-11-18
source: https://news.microsoft.com/events/ignite/2026/book-of-news/
---
# Microsoft Ignite 2026 - Mapa mental

Fuente: [Microsoft Ignite 2026 - Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/), consultado el 18 de noviembre de 2026. Evento: 17-20 de noviembre, San Francisco y online.

Incluye las 59 noticias de los ocho bloques originales y las ideas adicionales de sus introducciones. Los enlaces "Learn more" conservan el destino publicado por Microsoft; las siete noticias sin uno específico enlazan al original. "Versión preliminar" corresponde a preview; Frontier identifica el programa de acceso anticipado. Las fechas de disponibilidad son las anunciadas por Microsoft.

## 1. Azure

- Azure integra procesadores, infraestructura, datos y operaciones para ejecutar IA y agentes en producción. Cobalt 200, Azure HorizonDB, Rayfin y Fabric apps llegan a disponibilidad general; las novedades de Foundry sobre AKS, Azure SRE Agent y computación confidencial amplían las opciones de ejecución, operación y protección.

### 1.1. Infraestructura, procesadores y computación confidencial

#### 1.1.1. Chaos Studio: espacios de trabajo y extensión para AKS

- Ambos componentes están en disponibilidad general y permiten comprobar la recuperación de aplicaciones mediante fallos controlados.

- Los espacios de trabajo organizan los recursos y escenarios reutilizables: pérdida de una zona de disponibilidad, conmutación de una base de datos y otras interrupciones repetibles.

- La extensión para Azure Kubernetes Service (AKS) introduce fallos en pods con menos permisos y permite observar su respuesta y recuperación.

- Facilitan detectar debilidades antes de una interrupción real y verificar las mejoras de resiliencia.

[Learn more](https://aka.ms/chaosstudio/workspaces-ga)

#### 1.1.2. Computación confidencial para proteger datos durante su procesamiento

- Tres ofertas en versión preliminar amplían la protección a los datos en uso, además del almacenamiento y las comunicaciones.

- VR72 incorpora computación confidencial con varias GPU para proteger modelos que superan la capacidad de una sola GPU.

- Azure Confidential Enclaves y los contenedores confidenciales AKS Kata CoCo crean entornos de ejecución de confianza reducidos dentro de una máquina virtual, limitando los componentes que deben verificarse.

- Azure Confidential Clean Room permite análisis conjuntos entre organizaciones, protegiendo los datos originales de cada participante frente a los demás colaboradores y los operadores de la nube.

[Learn more](https://aka.ms/acc-ignite2026)

#### 1.1.3. Cobalt 200: máquinas virtuales Arm en disponibilidad general

- El procesador propio de Microsoft acelera el trabajo de CPU que rodea al modelo: creación de espacios temporales y ejecución de tareas de agentes. Ofrece hasta un 50 % más de rendimiento de CPU que Cobalt 100.

- Cada máquina puede configurarse con velocidad constante o modo boost para rendimiento máximo.

- Nuevos tipos: Mpsv4 para grandes bases de datos en memoria y Lpsv5 para cargas intensivas en almacenamiento, como búsquedas, con hasta 23 TB integrados.

- Llegará a 24 regiones de Azure antes de terminar 2026. Ya existen despliegues en Australia East, Central US, East US, Indonesia Central, Italy North, South Central US, Spain Central, Sweden Central, UK South, West US 2 y West US 3.

[Learn more](https://aka.ms/Cobalt200VMs-GA)

### 1.2. Operaciones, modernización y plataformas de ejecución

#### 1.2.1. Operaciones con agentes en Azure Monitor, Copilot y SRE Agent

- Azure Monitor incorpora dos capacidades en disponibilidad general: lenguaje natural para planificar y desplegar cargas, y modelos de salud. Estos modelos convierten telemetría en un grafo de arquitectura, dependencias y prioridades de negocio; distinguen fallos de plataforma y aplicación y ayudan a investigar causas, priorizar incidentes y automatizar correcciones.

- Los espacios y skills personalizados de Azure Copilot, en versión preliminar, conservan contexto y adaptan los agentes al trabajo del equipo.

- Azure Workload Center, en versión preliminar privada, extiende la supervisión de salud y validación de configuración a Oracle y SAP.

- Azure SRE Agent añade, en versión preliminar, claves administradas por el cliente; identidad, gobierno, auditoría y gestión del ciclo de vida con Entra Agent ID y Agent 365; intercambio de contexto y tareas entre agentes; integración con Teams e investigaciones multinube. Los equipos mantienen el control humano.

[Learn more](https://aka.ms/ignite2026/agenticops)

#### 1.2.2. Infraestructura de IA para ejecutar modelos y agentes en producción

- Foundry permite pasar de ejecución administrada a modelos de pesos abiertos y agentes en clústeres AKS propios, reutilizando infraestructura, políticas de seguridad y gobierno. Foundry configura el despliegue; el cliente elige GPU y región por coste, latencia y residencia de datos, manteniendo el flujo de desarrollo.

- Agent Grid aplica políticas centralizadas a las interacciones entre agentes, modelos, herramientas y servicios de Azure.

- Agent Sandbox para AKS aísla en máquinas virtuales el código generado por agentes. Flex nodes extiende los clústeres AKS a servidores del cliente fuera de Azure.

- Estas capacidades están en versión preliminar; Cobalt 200, que aporta CPU para los servicios asociados al modelo, está en disponibilidad general.

- vLLM, Ray y Kubernetes facilitan la portabilidad. Microsoft afirma ser el mayor contribuidor de nube pública a proyectos CNCF durante los últimos tres años.

[Learn more](https://aka.ms/ai-infra-ignite26)

#### 1.2.3. Azure Catalyst: modernización conjunta de infraestructura, aplicaciones y datos

- Nueva experiencia en disponibilidad general que conecta Azure y GitHub: descubrimiento, planificación, migración y modernización con IA, desde el inventario tecnológico hasta la ejecución con Azure Copilot y GitHub Copilot.

- Permite reutilizar la lógica de negocio de aplicaciones existentes en nuevas experiencias de IA y procesos con agentes.

- Azure Catalyst agent, antes Azure Copilot migration agent, está en disponibilidad general. Sus novedades en versión preliminar añaden análisis del entorno, descubrimiento de aplicaciones, comparación de estrategias y costes y planificación y ejecución sobre aplicaciones, bases de datos, almacenamiento y redes.

- GitHub Copilot modernization ofrece en disponibilidad general reglas de gobierno para agentes y modelos aportados por el cliente en terminales y entornos de desarrollo. Las versiones preliminares amplían la modernización conjunta de aplicaciones y bases de datos y la migración de BizTalk a Azure Logic Apps.

[Learn more](https://aka.ms/modernization-ignite26)

#### 1.2.4. Windows Server 2028: seguridad, rendimiento e IA híbrida

- En versión preliminar, amplía Windows Server para aplicaciones críticas desde el centro de datos hasta el edge e inferencia empresarial próxima a los datos.

- Seguridad: Server Core reforzado por defecto, nueva configuración base de seguridad, Trusted Launch para máquinas virtuales, criptografía poscuántica y gestión automatizada de certificados.

- Rendimiento: NVMe over Fabrics, almacenamiento NVMe nativo y arranque desde Resilient File System (ReFS).

- Administración a escala mediante Intune, Azure Arc, Windows Admin Center y vMode, en centros de datos, nube y ubicaciones remotas.

- IA híbrida: Windows ML, Foundry Local, vLLM y Llama.cpp; Microsoft Execution Containers y protección en hardware, sistema operativo, hipervisor y runtimes; gobierno con Agent 365; aceleradores AMD MI350P y NVIDIA GB300 Grace Blackwell Ultra Desktop Superchip, con conexión opcional a Azure.

- Seguridad, rendimiento y gestión se prueban mediante Windows Server Insider Program. La inteligencia híbrida se limita a clientes seleccionados de acceso anticipado y exige hardware compatible.

[Learn more](https://aka.ms/WindowsServer2028Announcement)

### 1.3. Bases de datos, aplicaciones de datos y analítica

#### 1.3.1. Cosmos DB: desarrollo, relevancia de búsqueda y protección de datos

- Cosmos DB Shell, en disponibilidad general en VS Code y Azure Portal, permite explorar recursos, consultar y gestionar datos y activar flujos asistidos por IA mediante MCP.

- El modelador de datos asistido por IA y otras mejoras de la extensión de VS Code, en versión preliminar, aportan información de cuentas, recomendaciones y diseño guiado de claves de partición y contenedores.

- El SDK de Rust llega a disponibilidad general con cliente nativo y mecanismos de rendimiento y resiliencia para aplicaciones distribuidas.

- También están en disponibilidad general el reranker semántico, que reordena resultados por significado y contexto, y la exposición de puntuaciones FuzzyBM25 a las aplicaciones para búsqueda de texto completo.

- Azure Backup añade protección independiente mediante almacenes de copias, con políticas, supervisión, retención y recuperación centralizadas; está en disponibilidad general.

El original anuncia siete actualizaciones, pero enumera seis; se recogen aquí las seis descritas.

[Learn more](https://aka.ms/ignite26/cosmosdb)

#### 1.3.2. DocumentDB: desarrollo, despliegue híbrido y permisos granulares

- La extensión de Azure DocumentDB para VS Code está en disponibilidad general: conexión a clústeres, exploración de bases de datos y colecciones, inspección de documentos y consultas.

- El aprovisionamiento casi inmediato está disponible de forma general para clústeres M10 a M30, acelerando pruebas, experimentos y puesta en producción para desarrolladores y agentes.

- DocumentDB mediante Azure Arc, en versión preliminar, permite ejecutar cargas compatibles con MongoDB en entornos híbridos y multinube, atendiendo requisitos de soberanía, residencia y control de infraestructura.

- DocumentDB sobre Azure Local, también en versión preliminar, mantiene esas cargas, aplicaciones y datos en infraestructura propia para responder a requisitos regulatorios.

- Los roles y permisos personalizados por base de datos y colección, en versión preliminar, facilitan el mínimo privilegio sin conceder acceso a todo el clúster.

[Learn more](https://aka.ms/ignite26/documentdb)

#### 1.3.3. Azure HorizonDB: PostgreSQL administrado para aplicaciones críticas

- Servicio en disponibilidad general compatible con PostgreSQL, con búsqueda vectorial e IA integradas, seguridad empresarial y capacidad de escalado.

- Identidad y aislamiento mediante Entra ID, endpoints privados e identidades administradas asignadas por el usuario. Cifra datos en reposo con claves de servicio o del cliente y conexiones en tránsito; la replicación multizona y el almacenamiento distribuido facilitan resiliencia y recuperación rápida.

- Gestión de modelos generativos y de ranking, AI Functions y AI Pipelines están en versión preliminar: permiten administrar modelos junto a los datos e invocarlos desde SQL sin afectar al rendimiento de las aplicaciones.

- La extensión PostgreSQL para VS Code está en disponibilidad general, con gestión asistida por IA, planes de consulta y supervisión. El mirroring hacia Fabric, en versión preliminar, incorpora los datos operativos a la analítica empresarial.

[Learn more](https://aka.ms/ignite26/horizondb)

#### 1.3.4. Azure Managed Redis: Redis 8 y kit para agentes

- Dos novedades en versión preliminar.

- Redis 8 reúne JSON, búsqueda, series temporales, búsqueda vectorial y otros tipos de datos en una misma versión administrada. Permite encontrar información relacionada, recomendar, reutilizar respuestas a peticiones de IA similares y proporcionar contexto y memoria a agentes.

- Azure Managed Redis agent kit revisa cómo las aplicaciones se conectan al servicio y lo utilizan. Detecta configuraciones que pueden afectar a fiabilidad, conectividad de red y rendimiento y propone cambios que el desarrollador debe evaluar, para aplicar prácticas consistentes.

[Learn more](https://aka.ms/ignite26/AMR)

#### 1.3.5. Azure SQL: resiliencia, migración y desarrollo local

- Azure SQL Managed Instance Next-gen General Purpose incorpora en disponibilidad general redundancia de zona en regiones compatibles, sin cambiar la lógica de las aplicaciones, y memoria ajustable independientemente de los núcleos para instancias redundantes con hardware Premium-series. El servicio administra copias, parches y actualizaciones del motor.

- Managed Instance link replica casi en tiempo real grupos Always On con varias bases de datos desde SQL Server: un enlace para todo el grupo, migración con mínima interrupción y recuperación ante desastres. Está en disponibilidad general y permite extender grupos existentes compatibles o crearlos desde bases independientes.

- Azure SQL Database container, en versión preliminar, ejecuta localmente el mismo motor, dialecto T-SQL, vistas de sistema, protocolo y comportamiento de controladores, sin suscripción Azure, instancia de nube compartida ni tarjeta.

- Incluye Always Encrypted con enclaves seguros, ledger, búsqueda vectorial y embeddings, herramientas habituales y pruebas de integración continua. El desarrollo local es gratuito; la base de datos y los modelos en la nube conservan sus cargos.

[Learn more](https://aka.ms/ignite26/mssql)

#### 1.3.6. Database Hub en Fabric y agentes para SQL y PostgreSQL

- Database Hub está en disponibilidad general como punto único para descubrir, supervisar y administrar bases de datos de Azure, Fabric, instalaciones propias y otras nubes; permite detectar cuellos de botella, priorizar trabajo y aplicar gobierno consistente.

- Los agentes de bases de datos, en versión preliminar, observan señales operativas continuamente, detectan problemas específicos de cada motor, explican su impacto y recomiendan correcciones o ejecutan acciones aprobadas.

- Utilizan skills de Microsoft para rendimiento y salud y respetan permisos de identidad existentes, límites de aprobación y acciones auditables, con supervisión humana.

- Estarán disponibles en Database Hub para investigar SQL y PostgreSQL en servicios Microsoft compatibles y en la extensión PostgreSQL de VS Code para investigar sin salir del entorno de desarrollo.

[Learn more](https://aka.ms/ignite26/databases)

#### 1.3.7. Fabric HorizonDB: PostgreSQL serverless dentro de Fabric

- Nueva oferta en versión preliminar para aplicaciones, analítica e IA. Las bases de datos se crean en segundos, escalan automáticamente, se pausan al quedar inactivas y se reanudan con la siguiente consulta; encaja en prototipos y tareas temporales de demanda irregular.

- Proporcionará a Fabric apps un backend administrado con PostgreSQL, API de datos, autenticación, almacenamiento y alojamiento.

- Las consultas translytical combinarán datos operativos en directo y datos analíticos de OneLake en una sola consulta PostgreSQL, ejecutada sobre el cómputo distribuido de Fabric Data Warehouse.

- El mirroring copiará tablas a Fabric para analítica sin pipelines independientes.

- Reverse ETL devolverá los datos enriquecidos de Fabric Data Warehouse a HorizonDB para lectura rápida por aplicaciones y agentes.

[Learn more](https://aka.ms/AAncdv4)

#### 1.3.8. PostgreSQL en Azure: migración, computación y continuidad

- Azure Database Migration Service (DMS), en versión preliminar, migra datos de Oracle a PostgreSQL. Se combina con evaluación y conversión de esquemas y aplicaciones en la extensión PostgreSQL de VS Code.

- DMS también prepara migraciones de Azure Database for PostgreSQL a Azure HorizonDB: valida conectividad, copia datos, sincroniza continuamente migraciones en línea, supervisa y planifica el cambio definitivo; en versión preliminar.

- Burstable v2, en versión preliminar, adapta el cómputo a demanda variable. Cobalt 200 está en disponibilidad general para PostgreSQL, añadiendo Arm64 a las opciones Intel y AMD x64.

- AMD v6 confidential compute protege datos en uso y la inmutabilidad de restauración a un momento dado impide cambios o borrado de copias; ambos en disponibilidad general.

- Azure Backup para flexible server y elastic clusters v2, en versión preliminar, añade instantáneas y restauración directa para bases mayores. Convertir alta disponibilidad de una zona a redundancia multizona sin recrear servidores está en disponibilidad general.

[Learn more](https://aka.ms/Ignite26/Postgres_on_Azure)

#### 1.3.9. Power BI: aplicaciones de datos con creación asistida por IA

- En versión preliminar, los clientes Power BI Pro pueden crear aplicaciones de datos en Power BI Desktop, con sus opciones de licencia existentes.

- Partiendo de un modelo semántico gobernado que define datos y métricas de negocio, describen la aplicación en lenguaje natural.

- Las aplicaciones combinan análisis y acciones: introducir información, actualizar registros y escribir cambios en el origen de datos sin cambiar de herramienta.

- El acceso a capacidades de Fabric Database permite escenarios analíticos y transaccionales, como planificación, aprobaciones, seguimiento y recogida de datos, con aplicaciones adaptadas y seguras.

[Learn more](https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/microsoft-fabric-is-fueling-frontier-transformation/5422989)

#### 1.3.10. Rayfin y Fabric apps: aplicaciones completas en disponibilidad general

- Desde su versión preliminar se han creado más de 100.000 aplicaciones con Rayfin. Rayfin y Fabric apps llegan a disponibilidad general para desarrollar y desplegar aplicaciones con datos, seguridad y gobierno empresarial integrados.

- El backend reúne bases de datos, autenticación y servicios: permite elegir Microsoft SQL database o Fabric HorizonDB, conectar modelos semánticos, warehouses y lakehouses y reutilizar definiciones de negocio y controles de acceso.

- El OneLake Governance hub centraliza el gobierno de aplicaciones; se añaden controles de seguridad mejorados y observabilidad integrada, en disponibilidad general.

- La integración con Microsoft Copilot permite crear aplicaciones mediante lenguaje natural; La integración de Fabric apps con Copilot Managed Runtime da acceso a bases de datos y servicios backend para aplicaciones de mayor alcance.

- La integración con Power BI Pro y Desktop convierte modelos semánticos fiables en aplicaciones empresariales interactivas.

[Learn more](https://aka.ms/FabricApps-Ignite26)

## 2. Microsoft Foundry

- Foundry combina señales reales, evaluación y cambios en los agentes y sus modelos, según la definición de buenos resultados de cada organización. Añade entrenamiento automatizado o programable, modelos Microsoft AI y de terceros y el grafo de conocimiento empresarial de Foundry IQ sobre datos no estructurados y de aplicaciones.

### 2.1. Mejora continua de agentes y modelos

#### 2.1.1. De las trazas de producción a agentes mejores

- La evaluación fija referencias de calidad, seguridad, latencia y coste; las trazas muestran el comportamiento real y cada mejora desplegada pasa a ser la referencia siguiente, comprobando regresiones.

- La evaluación de conversaciones completas está en disponibilidad general. También permite generar evaluadores con rúbricas a partir de conjuntos verificados de referencia; el nuevo soporte de seguridad está en versión preliminar.

- Insights, en disponibilidad general, agrupa fallos repetidos, como alucinaciones o aumentos de tokens, y prioriza problemas y posibles soluciones.

- La anotación humana, en versión preliminar, incorpora valoraciones expertas, comentarios, respuestas esperadas y conjuntos de referencia al proceso.

- Agent optimizer, en disponibilidad general, propone y prueba cambios contra las evaluaciones del equipo; el desarrollador compara y elige qué desplegar.

- Managed Training, en versión preliminar, adapta modelos compatibles con datos propios y gestiona todo el entrenamiento y permite comprobar el modelo resultante contra la misma referencia. Programmed Training permite escribir bucles de ajuste supervisado y aprendizaje por refuerzo sobre modelos de pesos abiertos compatibles, con cómputo administrado por Foundry; también en versión preliminar.

[Learn more](https://aka.ms/miq-ignitelaunchblog)

### 2.2. Modelos especializados y elección del modelo

#### 2.2.1. Microsoft-Decision-1.1: decisiones estructuradas rápidas y económicas

- En disponibilidad general en Foundry, OpenRouter y Vercel. Automatiza enrutamiento, clasificación, priorización, verificación y control de flujos dentro de acciones y restricciones definidas por el desarrollador.

- Devuelve confianza calibrada para permitir que la aplicación posponga decisiones inciertas; reduce coste y latencia y reserva modelos mayores para razonamiento complejo.

- Evoluciona la versión de octubre con base Gemma 4 26B A4B y entradas de imagen en las instrucciones, manteniendo el precio y más que duplicando la velocidad.

- Según el Book of News, obtiene 68 puntos en Artificial Analysis Decision Index v2.1, seis más que la versión anterior y por delante de Jev 1.14, Gemini-Decision-1 y GPT-6 Luna (Decisions).

- En Copilot decide si una solicitud corresponde a Copilot o Cowork. En el modo Auto de Cowork ajusta dinámicamente el esfuerzo de razonamiento.

[Learn more](https://aka.ms/decision-model-ga)

#### 2.2.2. Nuevos modelos para código, imágenes, ciberseguridad y vídeo

- MAI-Code-2 se orienta a programación compleja con agentes y MAI-Code-2-Flash a programación cotidiana de gran volumen. Ambos están en disponibilidad general en GitHub; Flash está en versión preliminar privada en Foundry.

- MAI-Image-2.7 y MAI-Image-2.7-Flash, en versión preliminar, mejoran edición y consistencia visual para campañas de marca.

- MAI-Cyber-2-Flash está en versión preliminar exclusivamente en Codename MDASH para descubrir, validar y corregir vulnerabilidades de código con menor coste.

- Microsoft-Decision-1.1, junto con Laya y Decisions API, amplía las opciones de decisiones y su integración en agentes y flujos.

- Model router incorpora los 50 principales modelos de Foundry, integración con AI Gateway y más soporte de las API messages y responses: selección por calidad, coste y rendimiento sin gestionar cada modelo manualmente.

- El catálogo supera 11.000 modelos de OpenAI, Claude, Muse, Mistral, comunidad abierta y otros. Los modelos de vídeo Kling, LTX y MiniMax mediante fal están en versión preliminar.

- Baseten on Foundry, en versión preliminar, aporta inferencia de modelos abiertos optimizada para velocidad, rendimiento y coste, con despliegue serverless de pago por uso global o en US Data Zone. Los modelos compatibles utilizan el mismo proceso de evaluación y mejora continua que los agentes.

[Learn more](https://aka.ms/foundrymodelsignite2026)

## 3. GitHub

### 3.1. SDK y ejecución de agentes

#### 3.1.1. Microsoft Copilot SDK 2.0: seguridad y escalabilidad para aplicaciones con agentes

- En disponibilidad general, utiliza un harness mejorado con runtime nativo en Rust, ya empleado en producción por Microsoft y GitHub.

- Permite integrar agentes directamente en aplicaciones, incluidas aplicaciones con varios clientes y despliegues de gran escala que necesitan seguridad empresarial.

- Está disponible en seis lenguajes de programación y proporciona a los desarrolladores la misma tecnología de ejecución probada en los productos de Microsoft y GitHub.

[Learn more](https://aka.ms/copilot-sdk/blog-2.0)

### 3.2. Aplicación GitHub Copilot: Azure DevOps y pruebas de navegador

- Trabaja con repositorios Azure DevOps desde la clonación hasta la integración de cambios.

- Añade pruebas sobre un navegador real con sesión iniciada, para comprobar el funcionamiento en un contexto autenticado.

[Fuente en el Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/). La introducción de GitHub no incluye un enlace "Learn more" específico.

### 3.3. Copilot code review: revisión local y contexto entre repositorios

- Añade revisiones locales de código desde la terminal y la aplicación y detección de secretos.

- Ajusta el esfuerzo de revisión e incorpora contexto entre repositorios e información del repositorio para detectar problemas antes.

[Fuente en el Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/). La introducción de GitHub no incluye un enlace "Learn more" específico.

## 4. Microsoft Copilot

Copilot reúne Home, Chat, Cowork, creación de archivos Office, Code y Autopilot. Auto selecciona modelos y esfuerzo según calidad, velocidad y coste; Copilot Managed Runtime ejecuta y gobierna las aplicaciones creadas con Cowork, Code y Copilot Studio. [Learn more](https://aka.ms/MicrosoftIgnite26Blog).

### 4.1. Agent 365: FinOps para medir costes y valor de la IA

- Agent 365 reúne observabilidad, administración, gobierno, seguridad y medición del valor empresarial de agentes y servicios de IA.

- **Cost Management, en versión preliminar:** centraliza en el [Microsoft admin center](https://aka.ms/microsoftadmincenter) el consumo de Cowork, Code, GitHub Copilot CLI, Copilot Studio, Managed Runtime, Autopilot y las API de Work IQ. Permite identificar costes, establecer políticas, límites y alertas, y usar Fabric para informes e imputación interna de gastos.

- **Frontier en noviembre de 2026:** previsión de gasto, consultas en lenguaje natural y recomendaciones de optimización. En diciembre se ampliará con información sobre el valor de agentes Microsoft y de terceros, y delegación a responsables de negocio.

- **Business Analytics, disponible en Frontier:** desglosa costes por agentes, servicios, modelos y usuarios; mide tareas y puestos mediante tasa de éxito, satisfacción y horas asistidas; permite simular costes, hacer preguntas en lenguaje natural, consultar recomendaciones y coordinar con TI las reglas de imputación.

- Requiere al menos una licencia Microsoft 365 Copilot en el tenant para analizar servicios Microsoft; para servicios de terceros exige una licencia Agent 365. La [aplicación Business Analytics](https://aka.ms/a365analytics) ya permite empezar.

[Learn more](https://aka.ms/a365analytics).

### 4.2. Autopilot: agente persistente para productividad personal

- Comienza su despliegue mediante Frontier. Funciona dentro del tenant de la organización, con identidad propia, memoria y herramientas.

- Puede seguir conversaciones, ejecutar trabajo recurrente y continuar proyectos sin esperar una nueva instrucción.

- Los compañeros pueden mencionar el Autopilot de una persona en canales o chats de grupo de Teams para solicitar información y acciones compatibles.

- Sus acciones, incluidas las realizadas en nombre del usuario, quedan asociadas al identificador del agente y pasan controles de seguridad. Los administradores pueden verlo y gestionarlo.

- Se accede desde la navegación izquierda de la aplicación Copilot.

[Learn more](https://aka.ms/MicrosoftIgnite26Blog).

### 4.3. Copilot Managed Runtime: ejecución administrada y datos opcionales en Fabric

- **Disponibilidad general.** Proporciona alojamiento, ejecución y gobierno de aplicaciones administrados por Microsoft, independientemente de dónde se creen: Code, Cowork, Copilot Studio o herramientas de terceros compatibles.

- La integración nueva con Fabric aporta un backend opcional para datos persistentes, bases de datos, almacenamiento y API de datos. Managed Runtime mantiene el alojamiento de la aplicación y su administración empresarial.

- **Agents and Workflows:** su primera versión permitirá crear agentes y flujos personalizados de Copilot Studio localmente, modificarlos con la herramienta de desarrollo elegida y publicarlos en Copilot Studio mediante la CLI.

- Este proceso facilita el desarrollo colaborativo y el control de versiones con plataformas como GitHub. La fuente anuncia esta capacidad sin concretar un estado de disponibilidad independiente.

[Learn more](https://aka.ms/CopilotManagedRuntime-Ignite-Blog).

### 4.4. Copilot Workspaces: colaboración de equipos y agentes

- **Disponible en Frontier dentro de Copilot.** Evoluciona Copilot Notebooks hacia espacios compartidos para equipos, documentos y trabajo continuado.

- Work IQ recomienda espacios relevantes según los proyectos en curso. Copilot identifica cambios, cuestiones sin resolver y acciones que requieren atención mientras el equipo colabora en documentos.

- Próximamente permitirá incorporar el Autopilot personal de los miembros para coordinar personas y agentes en el mismo espacio.

[Learn more](https://aka.ms/MicrosoftIgnite26Blog).

### 4.5. Plugins de Dynamics 365: CRM y ERP dentro de Copilot

- **Dynamics 365 Sales, en disponibilidad general:** permite elaborar planes de cuenta, preparar reuniones, revisar oportunidades y priorizar la cartera comercial desde Copilot. Los nuevos análisis siguen el avance frente a la previsión trimestral, identifican decisores y carencias de interacción, y señalan operaciones y riesgos que requieren atención.

- El plugin también crea presentaciones PowerPoint, adapta las existentes a clientes nuevos y actualiza datos de diapositivas, con comprobación de los requisitos de aprobación y compartición.

- **Dynamics 365 ERP apps, en disponibilidad general:** incorpora contexto y acciones de finanzas y operaciones a Copilot Cowork y Excel. Sus skills de negocio permiten, por ejemplo, gestionar solicitudes de compra, peticiones de ofertas y pedidos en el proceso Source-to-Pay.

[Learn more](https://aka.ms/A365AnalyticsLearn).

### 4.6. Copilot Code: aplicaciones creadas con lenguaje natural

- Permite crear aplicaciones, cuadros de mando y registros de seguimiento con la tecnología de agentes de GitHub Copilot.

- Los proyectos en la nube se ejecutan en entornos aislados dentro del tenant y se comparten internamente; se pueden utilizar también desde iOS y Android.

- Un nuevo entorno aislado local limita qué pueden leer, escribir y consultar en la red Code y los procesos que ejecuta.

- Las aplicaciones compatibles pueden publicarse mediante Copilot Managed Runtime, con identidad, seguridad y gobierno Microsoft 365 y administración desde Microsoft 365 admin center.

- **Disponible en Frontier:** Windows, web, iOS y Android. El aislamiento local está disponible en Windows y llegará próximamente a macOS. **Disponibilidad general prevista para diciembre de 2026.**

[Learn more](https://aka.ms/MicrosoftIgnite26Blog).

### 4.7. Home: Chat, Cowork, selección de modelos y Office

- Home, [anunciado en septiembre](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/), se está desplegando mundialmente como punto inicial común de Chat y Cowork.

- **Auto, en disponibilidad general:** recomienda pasar de Chat a Cowork cuando la tarea es compleja; al aceptar, conserva el contexto.

- **Auto en Cowork, disponible en Frontier:** utiliza Microsoft-Decision-1.1 para dividir tareas, asignar un modelo a cada parte y determinar dinámicamente el esfuerzo necesario con rapidez y menor coste.

- Cowork recomendará tareas a partir de señales recientes de Work IQ y podrá invocar agentes declarativos de la empresa. Los agentes declarativos están en **versión preliminar privada mediante Frontier**.

- **Office en Copilot, en disponibilidad general:** incorpora Word, Excel y PowerPoint a la conversación para crear y editar archivos, comentar y colaborar en tiempo real; permite pasar después a las aplicaciones completas. Los archivos se guardan en OneDrive y heredan permisos, etiquetas de sensibilidad y controles de cumplimiento Microsoft 365.

[Learn more](https://aka.ms/MicrosoftIgnite26Blog).

### 4.8. Dynamics 365 Activate: migración asistida por agentes de CRM y ERP

- Amplía Activate desde CRM hacia ERP para evaluar SAP ECC y migrar a Dynamics 365; la migración CRM desde Salesforce alcanza la **disponibilidad general**.

- El final próximo del mantenimiento principal de SAP ECC obliga a decidir qué procesos, personalizaciones e integraciones trasladar, simplificar o rediseñar. Los equipos de implantación y sus partners revisan y validan todas las recomendaciones de los agentes.

- Las nuevas capacidades empiezan a desplegarse el **17 de noviembre de 2026** y continuarán durante las semanas siguientes: descubrimiento de procesos, configuración, personalizaciones y dependencias de SAP ECC; identificación de complejidad, carencias y aspectos por evaluar; traducción de necesidades de negocio a requisitos Dynamics 365; configuración del destino y migración de datos.

- Conserva el contexto del proyecto desde la evaluación hasta la implantación y se basa en la metodología **Success by Design**.

[Learn more](https://aka.ms/D365Ignite2026).

### 4.9. Salesforce: integraciones con Copilot, Teams y Fabric

- **Salesforce en Copilot, en versión preliminar:** incorpora más de 38 skills comerciales predefinidas. Permite recuperar datos y realizar acciones compatibles mediante acceso MCP autenticado, respetando los permisos Salesforce existentes. Work IQ añade contexto de reuniones Teams, correos Outlook y documentos.

- **Sales Cloud en Teams, en piloto:** muestra contexto de clientes, cartera y cumplimiento de cuota en tiempo real, avisos de oportunidades y materiales de preparación dentro del espacio de colaboración.

- Microsoft y Salesforce anuncian una conexión bidireccional **Zero Copy** entre Data 360 y Fabric. **Data Federation, en disponibilidad general**, permite consultar y analizar desde Salesforce Data 360 los datos compatibles de OneLake, sin trasladarlos fuera de Fabric. Aporta información operativa y financiera al contexto de los procesos de clientes y del CRM.

[Learn more](https://aka.ms/AA1457n5).

### 4.10. Today: prioridades y trabajo preparado para revisión

- Empezará a desplegarse en **versión preliminar privada mediante Frontier**, dentro de Copilot y Outlook.

- Combina correos, calendarios, chats y reuniones en una vista personalizada de prioridades; prepara borradores de correos, mensajes y cambios de agenda para revisión y aprobación del usuario.

- **Today Brief:** resumen matinal personalizado y preparación de pasos siguientes, con actualización diaria incluida en Microsoft 365 Copilot.

- **Today Feed:** actualiza esa información automáticamente durante el día cuando llegan correos, mensajes y reuniones. Estas actualizaciones recurrentes requieren créditos Copilot.

[Learn more](https://aka.ms/MicrosoftIgnite26Blog).

## 5. Microsoft Edge

Microsoft señala que aproximadamente el 85 % del trabajo ocurre en el navegador. Afirma que Edge for Business es el navegador empresarial más utilizado según la cuota mundial de minutos de navegación en dispositivos Windows de organizaciones con más de 1.000 empleados.

### 5.1. Edge for Business: agentes gobernados y seguridad del navegador

#### 5.1.1. Automatización y navegación de agentes

- **Skills recorder, en versión preliminar con Cowork:** graba un proceso del navegador y lo convierte en una skill reutilizable y compartible. Repite los mismos pasos y respeta permisos y políticas existentes; TI controla su activación.

- **Navegación administrada de agentes, en versión preliminar:** permite exigir Edge for Business a agentes Microsoft y de terceros. Cada agente utiliza una ventana dedicada, identidad Entra propia y los permisos del usuario, dentro de las políticas de la organización; una indicación visual identifica sus ventanas.

#### 5.1.2. Extensiones, detección y acceso seguro

- **Extension safety, en disponibilidad general:** inventaría extensiones de toda la organización e incorpora puntuaciones de riesgo Akamai y Spin.AI por extensión y versión para decidir cuáles permitir o bloquear.

- **Extension leak control, en versión preliminar:** impide a determinadas extensiones instaladas por la organización leer páginas protegidas.

- **Conector nativo con Sentinel, en versión preliminar:** incorpora eventos de seguridad y registros de auditoría del navegador a las investigaciones y búsquedas de amenazas.

- **Entra Global Secure Access en Edge, en versión preliminar:** permite acceder desde el perfil de trabajo de PCs Windows a aplicaciones web privadas sin cliente VPN, agente de red ni extensión adicionales.

[Learn more](https://aka.ms/EdgeIgnite26). [Recursos visuales oficiales](https://msftglobalcomms-my.sharepoint.com/:f:/g/personal/global_msftglobalcomms_onmicrosoft_com/IgCu2rsoKP-1QIRcGw-FZ_uTAS8sy4r_vXCOOD-74p3FEYU?e=z38MOs).

## 6. Microsoft IQ

Microsoft IQ reúne datos, conocimiento, experiencia y formas de trabajo de la organización para reutilizarlos en aplicaciones y agentes. Combina gestión del contexto empresarial, componentes reutilizables y mejora continua mediante Foundry.

### 6.1. Microsoft IQ: plataforma de contexto y mejora continua

- **Disponibilidad general**, basada en productos existentes, **sin nueva referencia comercial (SKU) ni suscripción**.

- **Gestión del contexto empresarial:** conecta la forma de trabajar, los datos de negocio, el contenido no estructurado y la información externa mediante Work IQ, Fabric IQ, Foundry IQ y Web IQ. Los plugins de negocio organizan skills, herramientas y agentes reutilizables por escenario.

- **Mejora continua en Foundry:** relaciona evaluaciones y señales de producción con optimización de agentes y entrenamiento de modelos.

- Agent 365 aporta gobierno. Las organizaciones pueden conservar y reutilizar contexto, conocimientos y mejoras al cambiar de modelos, herramientas o necesidades.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

### 6.2. Contexto empresarial y componentes reutilizables

- **Disponibilidad general** de capacidades de contexto en Microsoft Copilot, GitHub Copilot, Foundry y cualquier harness de agentes mediante MCP: Work IQ aporta datos de trabajo y contexto de decisiones; Fabric IQ, métricas y significado operativo; Foundry IQ, contenido no estructurado; Web IQ, información externa.

- Los componentes se descubren y reutilizan en Copilot y mediante API de Microsoft IQ: plugins que empaquetan capacidades; **skills** con instrucciones, experiencia y recursos para tareas; **herramientas** invocables para consultar o actuar; y **agentes** publicables para toda la organización. Estas capacidades están en disponibilidad general.

- **Plugins de negocio, disponibles en Frontier:** añaden una jerarquía administrada de instrucciones específicas que determina qué contexto, herramientas, skills y fuentes autorizadas usar. Expertos autorizados organizan la guía por organización, unidad o proyecto; los agentes heredan instrucciones comunes y añaden contexto específico.

- Etiquetas de sensibilidad, auditoría de cambios e información de gobierno permiten administrar esa guía. Se busca mejorar resultados y reducir costes de tokens evitando contexto innecesario.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

### 6.3. Foundry IQ: búsqueda y recuperación de contenido no estructurado

- Combina búsqueda por palabras clave, vectorial e híbrida con clasificación semántica para aplicaciones, y recuperación mediante agentes que planifican y repiten consultas entre fuentes para preguntas complejas.

- **Grafos de conocimiento, en versión preliminar:** relacionan entidades entre documentos y organizan contenidos por temas. Permiten seguir conexiones, por ejemplo de una regulación a proveedores y productos afectados, con citas; la recuperación temática responde preguntas sobre una colección completa.

- **Microsoft-Retriever-1, en versión preliminar:** realiza búsquedas iterativas y planificación de consultas para fundamentar respuestas con mayor rapidez y eficiencia.

- **Recurso Foundry IQ en cada proyecto Foundry nuevo, en versión preliminar:** facilita fundamentación desde el inicio mediante un plan serverless de pago por uso.

- **Fuente indexada de SharePoint, en disponibilidad general:** incorpora contenido de SharePoint respetando los permisos de origen.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

### 6.4. Fabric IQ: datos empresariales con significado compartido

- Reúne datos unificados de OneLake, métricas de modelos semánticos Power BI y contexto operativo de ontologías, incluidas reglas para decidir acciones. Sus agentes de datos especializados responden preguntas en lenguaje natural con ese contexto.

- **Integraciones con Microsoft Copilot y Fabric apps, en disponibilidad general.** Copilot permite consultar contexto empresarial y modelos semánticos Power BI; Fabric apps incorpora experiencias conversacionales con esos modelos y agentes de datos en aplicaciones propias.

- **Excel, en versión preliminar:** Fabric IQ en "Edit with Copilot" consulta modelos semánticos gobernados y crea tablas dinámicas conectadas en directo con Fabric.

- **Ontologías en GitHub Copilot, en versión preliminar:** incorporan significado de negocio al desarrollo de aplicaciones.

- **Conectores para ChatGPT y Claude, en versión preliminar:** permiten preguntar por datos empresariales sin abrir un informe; utilizan las medidas mantenidas por los analistas para conservar cifras coherentes con los informes de la organización.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

### 6.5. Web IQ: información web y datos especializados

- **Disponibilidad general para todos los clientes Azure, con un precio menor.** Aporta información reciente de páginas, noticias, imágenes, vídeos y fuentes especializadas a aplicaciones y agentes, complementando modelos y datos empresariales.

- **Auto, en disponibilidad general:** reúne Web, Images, Videos, News y las nuevas categorías Places y Weather sin obligar a elegir ni coordinar API individuales.

- **Auto Advanced, en disponibilidad general:** evalúa resultados insuficientes, reformula consultas y busca información adicional para preguntas complejas.

- **Scopes, en disponibilidad general:** permite incluir o excluir URL, dominios, sitios y rutas para controlar las fuentes accesibles por los agentes.

- **Places, en disponibilidad general:** ofrece información de **207,5 millones de entidades del mundo real** para búsquedas locales, recomendaciones y experiencias basadas en ubicación, reduciendo el mantenimiento de esos datos.

- **Weather, en disponibilidad general:** incorpora información meteorológica Microsoft para planificar, recomendar y responder a cambios de condiciones.

- **Commerce, en versión preliminar privada:** aporta datos estructurados de **más de 40.000 millones de ofertas de productos**, con identificadores, imágenes, descripciones, precios, disponibilidad y ofertas de distintos vendedores para comparar y recomendar compras.

- **Clasificación sanitaria, en disponibilidad general:** prioriza fuentes creíbles y citables mediante señales basadas en principios independientes de la National Academy of Medicine de EE. UU.; da prioridad a esas fuentes frente a foros y blogs. Funciona en la API Web IQ, sin integración nueva ni SKU separado.

[Learn more](https://aka.ms/webiqnews).

### 6.6. Work IQ: más contexto, acciones y control

- **Contexto ampliado, en disponibilidad general:** recupera información relevante de Microsoft 365 y aplicaciones de negocio respetando permisos; la memoria hace reutilizable el contexto útil del usuario y la organización entre experiencias.

- **Acciones ampliadas, en disponibilidad general:** permite crear y editar contenidos de trabajo, gestionar tareas de larga duración y ejecutar flujos más complejos.

- **Listen, en versión preliminar:** permitirá iniciar respuestas ante eventos relevantes, como mensajes nuevos o acontecimientos del negocio, sin que el usuario tenga que iniciar cada interacción.

- **Controles empresariales ampliados, en versión preliminar:** políticas más detalladas y opciones de aprobación humana para gobernar accesos y acciones.

- Se amplía el acceso desde plataformas de IA de terceros; las integraciones con **OpenAI y Anthropic están previstas próximamente**. La fuente añade una mención a disponibilidad general en este mismo punto, sin aclarar el alcance de esa disponibilidad.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

### 6.7. Mejora continua: optimización de agentes y entrenamiento de modelos

- Foundry convierte señales de producción en cambios de configuración y modelos. Los equipos definen éxito y miden calidad, latencia y coste por resultado satisfactorio; **aprueban los cambios antes del despliegue**.

- **Agent Optimizer** evalúa el agente, genera configuraciones alternativas y las ordena según esos criterios. Si ajustar la configuración deja de mejorar resultados, las mismas señales y criterios permiten pasar al postentrenamiento del modelo.

- **Managed Training, en versión preliminar:** automatiza la adaptación del modelo para la mayoría de necesidades de personalización.

- **Programmed Training, en versión preliminar:** permite escribir bucles propios, incluido ajuste fino supervisado y aprendizaje por refuerzo, sobre modelos de pesos abiertos compatibles; Foundry administra la infraestructura de cómputo.

- Capacidades Foundry ya en **disponibilidad general**: comenzar en Copilot, GitHub o Foundry; comparar modelos por calidad y coste y adaptarlos con datos propios; conectar modelos, conocimiento y herramientas mediante Foundry Agent Service; ejecutar agentes compatibles con identidad y autorización; y operar con trazas, evaluaciones, controles de seguridad e integración con el gobierno empresarial.

- Contexto, skills y evaluaciones que demuestran utilidad se reutilizan entre agentes y flujos mediante la gestión del contexto empresarial.

[Learn more](https://aka.ms/miq-ignitelaunchblog).

## 7. Seguridad

Microsoft combina agentes especializados y playbooks de Perception con controles de Agent 365, Entra, Intune, Defender y Purview para administrar identidades, herramientas, acceso y datos de los agentes.

### 7.1. Agent 365

#### 7.1.1. Dynamic Agent Risk: evaluación continua del riesgo

- En versión preliminar. Utilizará el motor de contexto de seguridad de Microsoft para combinar señales de ejecución de identidad, acceso, datos, dispositivos, nube y red con la postura de seguridad y el alcance potencial de un incidente.

- Actualizará el riesgo cuando el agente actúe, reciba ataques o cambie su código o modelo. La evaluación y Agent Registry serán visibles desde Microsoft 365 Admin Center, Defender, Entra, Intune y Purview.

- Check Point, Cyera, Darktrace y Zenity aportarán señales a Sentinel mediante conectores específicos y un esquema acordado. Las reglas analíticas generarán alertas; Microsoft correlacionará las compatibles con cada agente y calculará un riesgo unificado bajo, medio o alto. Los proveedores seguirán identificados como fuentes.

- Las señales de socios aportarán evidencia de ejecución; el cálculo también considerará exposición y alcance. Perception utilizará esta información para mitigar y contener riesgos de forma continua, las 24 horas.

[Learn more](https://aka.ms/secureAIannounce)

#### 7.1.2. Métricas básicas de agentes sin licencia Agent 365

- En disponibilidad general: Microsoft Admin Center amplía el acceso al resumen de agentes, usuarios activos y métricas de actividad, sesiones, excepciones y duración para agentes de Microsoft y construidos en sus plataformas, independientemente de la licencia Agent 365.

- Viva Insights retirará el requisito de Agent 365 para estas métricas, pero mantendrá el mínimo de 50 licencias Copilot asignadas. Permitirá consultar métricas de agentes, usuarios y sesiones, exportarlas y analizarlas con consultas flexibles.

- La gestión, seguridad y gobierno completos seguirán requiriendo Agent 365 o ME7. Agent 365 continuará siendo necesario para información de riesgo y seguridad de Defender, Agent Map en Advanced Hunting, Purview y métricas completas de agentes de terceros.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

#### 7.1.3. Gobierno de agentes, plugins, skills y herramientas MCP

- Action center reunirá agentes inactivos o sin propietario que requieren revisión y limpieza; su versión preliminar privada está prevista para diciembre de 2026.

- Agent Map incorpora en versión preliminar clasificación por caso de negocio y tarea, para identificar qué hacen los agentes, detectar trabajo similar y decidir cuáles conservar o consolidar.

- El gobierno centralizado de plugins y skills de Copilot y Cowork ya está en disponibilidad general. Los administradores podrán determinar su disponibilidad y asignar acceso por usuarios y grupos desde Microsoft 365 Admin Center.

- En versión preliminar, el gobierno de servidores y herramientas MCP incorporará Azure AI Gateway y gateways externos como LiteLLM. Mostrará uso y dependencias, permitirá controlar disponibilidad y anticipar qué plugins resultarían afectados al bloquear un servidor.

- El gobierno de agentes locales y agentes fuera de la supervisión de TI ("shadow agents"), en versión preliminar, añadirá controles más granulares que el bloqueo. Permitirá observar servidores MCP locales o fuera de supervisión y su actividad para investigar las herramientas detectadas.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

#### 7.1.4. Business Analytics para evaluar la inversión en IA

- Agent 365 Business Analytics está disponible en versión preliminar Frontier para responsables de tecnología, negocio y seguridad.

- Amplía el análisis del valor de la inversión, los costes y los resultados de agentes de Microsoft y de terceros, con recomendaciones para mejorar eficiencia y resultados empresariales.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

### 7.2. Codename MDASH

#### 7.2.1. Seguridad del código mediante más de 100 agentes especializados

- En versión preliminar para organizaciones elegibles. Su proceso de cuatro etapas utiliza más de 100 agentes: identifica la superficie de ataque, analiza código, valida hallazgos mediante debate entre agentes, elimina duplicados y, cuando puede, reproduce la vulnerabilidad con una entrada que la active.

- Las mejoras reducen falsos positivos y resultados de baja calidad. Repository sharding divide repositorios grandes en unidades lógicas y consume menos tokens por análisis.

- Ofrece mayor visibilidad de etapas, trabajo completado, tiempo transcurrido y disponibilidad de resultados.

- Amplía el soporte de la familia MAI Cyber, incluido MAI Cyber 1.1 Flash; incorporará MAI-Cyber-2 cuando termine su evaluación, buscando eficiencia sin perder calidad en los hallazgos.

[Learn more](https://aka.ms/perceptionignite)

### 7.3. Defender

#### 7.3.1. SOC integrado y protección temporal de vulnerabilidades

- Las capacidades principales del Integrated Security Operations Center, ISOC, están en disponibilidad general. El conjunto completo de capacidades SIEM y 90 días de retención de datos de Defender incluidos están en versión preliminar.

- ISOC reúne SIEM y protección frente a amenazas para que personas y agentes compartan información y capacidad de respuesta en el SOC.

- Vulnerability shielding, en versión preliminar, amplía la interrupción de ataques: además de contener activos comprometidos, aplicará automáticamente controles temporales y dirigidos a sistemas vulnerables durante un ataque activo.

- Esta protección impedirá explotar vulnerabilidades todavía sin parchear y dará tiempo para instalar la corrección permanente.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

#### 7.3.2. Protección de agentes locales durante su ejecución en Windows

- En disponibilidad general, la protección nativa de agentes cubre Claude Code, GitHub Copilot CLI, GitHub Copilot app, Claude Desktop (Code), la extensión GitHub Copilot de VS Code y la extensión Claude Code de VS Code.

- La protección basada en red está en disponibilidad general para Open Claw, Ollama Desktop, ChatGPT Classic y ChatGPT Desktop (Chat).

- Defender analiza las llamadas de los agentes para detectar instrucciones maliciosas ocultas en el contenido que procesan. Junto con Network DLP, Entra y Purview, protege datos y acceso y ayuda a impedir filtraciones o extracción de información por la red.

- Se configura en Defender o Intune, con modos Audit o Block. La protección estará disponible para clientes de Defender for Endpoint P2.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

#### 7.3.3. Inteligencia sobre amenazas zero-day y emergentes

- Nueva experiencia en versión preliminar dentro de Defender para priorizar vulnerabilidades explotadas antes de disponer de corrección y amenazas nuevas o en rápida evolución.

- Identificará claramente los artículos sobre estas amenazas y mostrará investigación de Microsoft Security Research poco después del descubrimiento mediante un widget zero-day y una vista de últimas amenazas. Permitirá filtrar por sector y región.

- Los equipos podrán suscribirse a avisos por correo.

- Desde un artículo de threat analytics podrán ejecutar el playbook "Protect against a threat" de Perception: comprobará la cobertura existente y creará detecciones específicas para su entorno, complementando las protecciones incorporadas.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

#### 7.3.4. Reducción del riesgo de servidores locales

- La iniciativa comienza con versiones soportadas de Exchange Server, SharePoint Server y Skype for Business Server; sus orientaciones aparecerán próximamente en Secure Now.

- Combina recomendaciones, apoyo a la migración a Microsoft 365 e inversiones para proteger los sistemas que deban permanecer en las instalaciones del cliente.

- On-Premises Baseline Security Mode incorporará configuraciones de seguridad recomendadas, reduciendo ajustes manuales y mantenimiento.

- Tres líneas de mejora: distribuir actualizaciones más rápido a servidores conectados; facilitar configuraciones seguras duraderas; y aplicar mitigaciones temporales hasta disponer de corrección definitiva.

- Ya existen actualizaciones, guías de refuerzo, herramientas de salud y mitigaciones de emergencia donde el producto las admite. El resto llegará gradualmente según producto y carga de trabajo.

- Microsoft recomienda migrar las cargas elegibles; para las restantes, mantener versiones soportadas, actualizar pronto, habilitar protecciones disponibles y comprobar los planes de recuperación.

[Learn more](https://aka.ms/OnpremSecInitiativeBlog)

### 7.4. Entra

#### 7.4.1. Identidad y acceso para personas, agentes y organizaciones

##### 7.4.1.1. Entra Agent ID

- En versión preliminar: asignación automática de Agent ID a agentes locales descubiertos, empezando por GitHub Copilot CLI y Claude Code, para distinguir su actividad de la humana y controlar su acceso.

- En versión preliminar: Agent ID se amplía a agentes Microsoft Autopilot en la nube.

##### 7.4.1.2. Entra ID

- Microsoft MCP Server for Enterprise, en disponibilidad general, ofrece acceso a datos de Entra mediante lenguaje natural, una interfaz controlada y permisos.

- Conditional Access policy plans, en versión preliminar, permitirá expresar una vez la intención de acceso y aplicar controles granulares de forma consistente a distintas identidades.

- High assurance credentials, en versión preliminar, verificará identidad y procedencia de credenciales durante incorporación, registro de credenciales de alto riesgo, acceso privilegiado y recuperación de cuentas.

- Entra Backup and Recovery Premium, en versión preliminar, añadirá retención de copias durante 30 días e integración con Microsoft 365 Backup.

##### 7.4.1.3. Entra Tenant Governance

- La gestión de configuración entre tenants, en versión preliminar, permitirá desplegar, supervisar y exigir configuraciones de recursos, identidad y seguridad de todos los tenants desde una interfaz común.

##### 7.4.1.4. Entra ID Governance

- Privileged Identity Management, en versión preliminar, amplía la activación de roles y grupos justo cuando se necesitan, el acceso con privilegios mínimos desde MyAccess, la conexión segura a máquinas virtuales Azure y el control de permisos permanentes y sesiones privilegiadas.

- Los grupos de pertenencia dinámica, en versión preliminar, incorporan MemberOf Next y Transitive Reports To para reducir mantenimiento manual.

##### 7.4.1.5. Entra Global Secure Access

- Integra Internet Access y Private Access con controles Zero Trust basados en identidad para aplicaciones privadas, internet, SaaS, IA y agentes.

- Agentic traffic acquisition está en disponibilidad general: captura selectivamente tráfico de agentes para aumentar visibilidad y capacidad de aplicar políticas.

- En versión preliminar: visibilidad y control de agentes locales, sus destinos, servidores MCP y recursos; MCP Firewall para controlar servidores, herramientas, recursos, prompts, protocolos y transportes; coordinación de agentes no autorizados entre Intune, Defender y Global Secure Access mediante Agent 365; y acceso adaptativo que ajusta políticas de red al riesgo cambiante.

##### 7.4.1.6. Entra External ID

- En versión preliminar: autenticación nativa de aplicaciones, opciones de inicio de sesión alojado, desarrollo asistido por IA y controles de seguridad mejorados para identidades de clientes.

[Learn more](https://aka.ms/ignite/entra)

#### 7.4.2. AI Readiness Initiatives para cerrar carencias de seguridad

- Versión preliminar prevista para enero de 2027. Perception ofrecerá planes estructurados compartidos por agentes y equipos de seguridad, alineados con Secure Now, para reducir exposición en identidades, dispositivos, datos, agentes, código y redes.

- Medirá avances con datos actuales del tenant para comprobar que las carencias se han corregido y el riesgo ha disminuido.

- Tres iniciativas: parches y gestión de vulnerabilidades; modernización de la autenticación mediante passkeys resistentes al phishing para administradores; y descubrimiento y gobierno de agentes.

- Para las vulnerabilidades de Monthly Windows Update, los agentes evaluarán exposición y prioridad, aplicarán protección temporal cuando corresponda y coordinarán la corrección mediante Intune. Los administradores mantendrán el control del despliegue y los agentes ayudarán a verificar la reducción del riesgo.

[Learn more](https://aka.ms/exposurenewsignite)

### 7.5. Intune

#### 7.5.1. Descubrimiento y control de agentes locales

- Nuevos controles en versión preliminar para descubrir, mediante Agent 365, los agentes que se ejecutan en dispositivos administrados.

- Las políticas de cumplimiento de software de Intune podrán declarar no conformes los dispositivos con agentes no aprobados. Entra Conditional Access podrá bloquearles el acceso a datos corporativos.

- Para agentes aprobados, las políticas de Intune delimitarán datos y acciones permitidos mediante Microsoft Execution Containers.

- Entra Global Secure Access extenderá los controles a la red, con políticas granulares para acceso a internet, SaaS y recursos privados.

La fuente no incluye un enlace Learn more específico. [Noticia original](https://news.microsoft.com/events/ignite/2026/book-of-news/)

### 7.6. Perception

#### 7.6.1. Disponibilidad general y nuevas capacidades de seguridad con agentes

- Microsoft Perception, antes Project Perception, ya está en disponibilidad general, incluidos los agentes y playbooks anunciados en julio.

- Utiliza agentes red team para buscar debilidades como un atacante, blue team para clasificar alertas, investigar, detectar y producir inteligencia, y green team para priorizar debilidades. Los playbooks coordinan tareas especializadas.

##### 7.6.1.1. Clasificación, investigación y detección

- Triage Agent cubre aproximadamente el 80 % de las alertas de una cola típica de Defender. Investigation Agent sigue ataques entre dispositivos, identidades, correo, Active Directory y recursos en la nube, y recomienda respuestas priorizadas.

- Triage Agent admite alertas e incidentes de AWS y Salesforce; Investigation Agent analiza datos de AWS y Okta; Detection Authoring Agent analiza AWS, Salesforce y Okta. Threat Intelligence Agent convierte investigación externa en perfiles estructurados y acciones recomendadas.

- El playbook "detect emerging threats" utiliza inteligencia de amenazas estructurada para generar recomendaciones de detección KQL adaptadas al tenant, las prueba con datos históricos y propone ajustes.

##### 7.6.1.2. Pruebas y vulnerabilidades

- Web App Pen Test Agent, en versión preliminar, validará vulnerabilidades explotables en pruebas autorizadas, con evidencias y correcciones mediante los playbooks "Run web pen test" y "Protect web app".

- Codename MDASH descubre y valida vulnerabilidades a escala de repositorio, con soporte para flujos de desarrollo y seguridad en Defender, GitHub, Azure DevOps, CI/CD y Security Exposure Management.

- Posture Prioritization Agent y los playbooks para planificar correcciones y proteger frente a amenazas ayudarán a priorizar exposiciones críticas y coordinar protección.

- "Reduce exposure risk", en versión preliminar, empleará Risk Reduction Agent para recomendar respuestas: coordinar parches mediante Intune bajo control de TI o aplicar protección temporal dirigida cuando parchear aún no sea posible o resulte disruptivo.

##### 7.6.1.3. Seguridad de agentes, integración y gobierno

- En versión preliminar privada: investigación y reducción del riesgo de agentes de IA. Perception y Microsoft 365 combinarán señales, contexto y registro; los playbooks priorizarán correcciones y coordinarán respuesta según cambien el comportamiento y los accesos.

- Los playbooks pueden ejecutarse automáticamente o directamente desde Defender.

- Las API y MCP permiten iniciarlos desde herramientas ITSM, SIEM y SOAR y devolver sesiones y artefactos a los procesos existentes.

- Acceso con privilegios mínimos, aprobaciones, auditoría, vistas de consumo y calculadora de costes permiten controlar actividad y gasto.

[Learn more](https://aka.ms/perceptionignite)

### 7.7. Purview

#### 7.7.1. Protección de datos sensibles en Copilot y agentes

- Nuevas capacidades en versión preliminar para clasificar y etiquetar automáticamente información sensible con mayor precisión, escala y actualización continua, incluidos datos financieros, personales y documentos confidenciales, reduciendo ajustes manuales.

- Grounding protection reforzará DLP para impedir que Copilot utilice archivos con información sensible aunque carezcan de etiqueta. La protección de prompts se ampliará a adjuntos, archivos enlazados y texto.

- Purview extenderá la seguridad de datos a agentes que se ejecutan en dispositivos Windows. Permitirá aplicar políticas a un agente o a grupos de agentes, controlar qué datos acceden y comparten e impedir exposiciones mediante conversaciones y conexiones con otras herramientas.

[Learn more](https://aka.ms/SecureData/Blog)

## 8. Windows

Microsoft amplía las opciones de ejecución de IA entre PC local, Cloud PC y servidores, con contexto local para Copilot y controles de aislamiento, seguridad y gestión para aplicaciones y agentes.

### 8.1. Copilot: archivos locales, diagnóstico y búsqueda

- Todas estas novedades están en versión preliminar. Copilot utilizará contexto del dispositivo para buscar, organizar, mover, copiar y renombrar archivos mediante instrucciones en lenguaje natural.

- Analizará información de diagnóstico de Windows para explicar posibles causas de problemas del PC y recomendar pasos de resolución.

- La nueva experiencia Windows Search permitirá abrir Copilot desde la barra de tareas, hacer preguntas, ejecutar acciones compatibles y buscar información de la organización.

- El usuario podrá activar esta integración en Configuración; TI podrá administrarla mediante políticas.

[Learn more](https://aka.ms/WindowsAtIgnite2026)

### 8.2. Windows 365: streaming, asistencia y protección

- Decenas de miles de organizaciones ya utilizan Windows 365 Cloud PC.

- Direct Stream mejora conectividad y calidad multimedia en redes variables para usuarios de Cloud PC; estas mejoras están en disponibilidad general. La tecnología también sustenta Azure Virtual Desktop.

- Las mejoras con NVIDIA para Cloud PC con GPU admitirán hasta dos flujos 4K a 60 fotogramas por segundo y baja latencia incluso en redes deficientes; su versión preliminar está prevista para principios de 2027 en regiones seleccionadas.

- Windows 365 admin assistant, en versión preliminar dentro de Intune, ayudará a supervisar salud, investigar problemas, identificar causas probables y resolver incidencias de Cloud PC.

- Windows Mobile Application Management, en versión preliminar, aplicará políticas de seguridad y datos a Windows App sin exigir que el dispositivo Windows de acceso esté administrado.

- Las redirecciones según contexto, en disponibilidad general, permitirán autorizar o restringir portapapeles, unidades, impresoras y USB según la confianza de la conexión, usando el contexto de autenticación de Entra.

[Learn more](https://aka.ms/W365Ignite26Blog)

### 8.3. Seguridad y administración de Windows con Intune

- Windows baseline protection, en versión preliminar privada, mantendrá configuraciones críticas desde el arranque, reducirá superficie de ataque y exigirá seguridad e integridad basadas en hardware.

- Windows Endpoint Security Platform, en disponibilidad general, ofrece a productos de seguridad aprobados una forma más segura y fiable de proteger dispositivos.

- Intune y Windows Autopatch admitirán Windows Server 2028 en escenarios similares a los de PC, en versión preliminar privada. Enterprise App Management ampliará actualizaciones automáticas a todas las aplicaciones Windows, incluidas las que TI no desplegó, también en versión preliminar privada.

- La gestión declarativa de dispositivos, en versión preliminar, permitirá definir el resultado deseado para que Windows lo aplique y mantenga.

- Los controles de nuevas experiencias, en versión preliminar privada, permitirán a TI evaluarlas e introducirlas a su ritmo con controles recomendados.

- Los nuevos informes de fiabilidad del sistema operativo en Windows Autopatch, en versión preliminar privada, mostrarán errores de detención, patrones recurrentes y dispositivos afectados para acelerar parches y mantener cumplimiento.

[Learn more](https://aka.ms/WindowsAtIgnite2026)

### 8.4. Windows 365 for Agents: Foundry y Cloud PC persistentes

- Ofrece entornos administrados para agentes que usan interfaces de ordenador, especialmente útiles con aplicaciones heredadas sin API.

- Ya admite Copilot Credits, con facturación por consumo y gestión común de costes, gobierno e informes para los servicios elegibles.

- Ya se integra con Copilot Studio: está disponible como herramienta de uso del ordenador en Standard harness y llegará en versión preliminar al Microsoft Copilot harness en diciembre de 2026. La integración MCP con Microsoft Foundry está prevista en versión preliminar para principios de 2027.

- A principios de 2027, una versión preliminar del MCP de Windows 365 for Agents permitirá a desarrolladores de Foundry ejecutar tareas de ordenador en Cloud PC gobernados.

- En versión preliminar, los agentes podrán acceder a aplicaciones locales mediante identidades de agente.

- Los Cloud PC persistentes llegarán en versión preliminar Frontier para desplegar, administrar y proteger agentes personales siempre activos y automatizaciones prolongadas, manteniendo seguridad y cumplimiento empresarial.

[Learn more](https://aka.ms/W365Ignite26Blog)

### 8.5. Ejecución local e híbrida de modelos

- Windows amplía la ejecución local de modelos, la orquestación híbrida y las alternativas de Cloud PC y servidores para elegir dónde ejecutar cada carga de IA.

- En disponibilidad general: Windows 365 admite modelos locales recientes, Cloud PC de hasta 32 vCPU y equipos con GPU para desarrollo e IA. Foundry Local permite ejecutar modelos compatibles en Cloud PC dimensionados adecuadamente, con costes de suscripción previsibles para cargas que necesitan más capacidad o rendimiento.

- Windows Server 2025 con AVD Hybrid, en versión preliminar privada, permitirá entornos de desarrollo de IA multiusuario gestionados mediante Windows Server y Azure Virtual Desktop. Las organizaciones podrán ejecutar modelos compatibles en infraestructura que administran directamente.

[Learn more](https://aka.ms/WindowsAtIgnite2026)

### 8.6. Contenedores de procesos para aislar y gobernar agentes

- En versión preliminar: controles de contenedor con gobierno de Component Object Model, COM, y comunicación entre procesos, IPC; políticas de red granulares; y comprobación de identidad.

- Cada agente o aplicación tendrá un entorno protegido con límites sobre servicios con los que puede comunicarse, redes accesibles e identidad. El objetivo es reducir accesos indebidos a datos, suplantaciones e impacto sobre el resto del dispositivo, con actividad observable y gobernada.

- Learning and permissive mode ya está en disponibilidad general: permite observar la comunicación normal con servicios del sistema antes de imponer restricciones, para preparar políticas sin interrumpir procesos legítimos durante el despliegue.

[Learn more](https://aka.ms/WindowsAtIgnite2026)

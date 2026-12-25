---
name: MASAGEH
title: MASAGEH
full_title: Mesoscale And Submesoscale Activity in the La Gomera–El Hierro islands corridor
description: Proyecto sobre la actividad de meso y submesoscala en el corredor La Gomera–El Hierro (AEI, 2025–2028).
role: Investigador principal
years: 2025–2028
funding: Agencia Estatal de Investigación (AEI)
team: N. Hernández-Hernández, L. Gómez-Navarro, B. Barceló-Llul, J. Coca-Sáez, R. Kiko, P.-A. Auger, S. Berthet
# Opcionales: si se dejan sin valor, no se muestran.
reference:
budget:
links:
  - {title: {es: Ficha en accedaCRIS (ULPGC), en: accedaCRIS record (ULPGC), fr: Fiche accedaCRIS (ULPGC)}, url: "https://accedacris.ulpgc.es/handle/10553/178597"}
# DOI de publicaciones que ya estén en _data/publications.yml
related:
  - 10.3389/fmars.2021.592703
  - 10.1016/j.pocean.2020.102322
---
MASAGEH estudia la actividad de meso y submesoscala en el corredor entre La Gomera y El Hierro.

<style>
  .masageh-wrapper {
    --ms-text: #1e293b;
    --ms-text-muted: #475569;
    --ms-heading: #0c4a6e;
    --ms-accent: #0284c7;
    --ms-accent-sub: #0369a1;
    --ms-hero-bg: linear-gradient(135deg, #f0f7ff 0%, #e0f2fe 100%);
    --ms-hero-border: #bae6fd;
    --ms-card-bg: #ffffff;
    --ms-card-border: #cbd5e1;
    --ms-box-bg: #f8fafc;
    --ms-box-border: #e2e8f0;

    font-family: inherit;
    color: var(--ms-text);
    line-height: 1.65;
    max-width: 900px;
    margin: 0 auto;
  }

  /* Adaptación automática a Modo Oscuro (sistema o botón de la plantilla web) */
  @media (prefers-color-scheme: dark) {
    .masageh-wrapper {
      --ms-text: #e2e8f0;
      --ms-text-muted: #94a3b8;
      --ms-heading: #7dd3fc;
      --ms-accent: #38bdf8;
      --ms-accent-sub: #bae6fd;
      --ms-hero-bg: linear-gradient(135deg, rgba(12, 74, 110, 0.45) 0%, rgba(15, 23, 42, 0.85) 100%);
      --ms-hero-border: #0369a1;
      --ms-card-bg: rgba(30, 41, 59, 0.65);
      --ms-card-border: #334155;
      --ms-box-bg: rgba(30, 41, 59, 0.45);
      --ms-box-border: #334155;
    }
  }

  html[data-theme="dark"] .masageh-wrapper,
  body.dark .masageh-wrapper,
  body.dark-mode .masageh-wrapper,
  .dark .masageh-wrapper {
    --ms-text: #e2e8f0;
    --ms-text-muted: #94a3b8;
    --ms-heading: #7dd3fc;
    --ms-accent: #38bdf8;
    --ms-accent-sub: #bae6fd;
    --ms-hero-bg: linear-gradient(135deg, rgba(12, 74, 110, 0.45) 0%, rgba(15, 23, 42, 0.85) 100%);
    --ms-hero-border: #0369a1;
    --ms-card-bg: rgba(30, 41, 59, 0.65);
    --ms-card-border: #334155;
    --ms-box-bg: rgba(30, 41, 59, 0.45);
    --ms-box-border: #334155;
  }

  .masageh-hero {
    display: flex;
    align-items: center;
    gap: 28px;
    flex-wrap: wrap;
    background: var(--ms-hero-bg);
    padding: 28px;
    border-radius: 14px;
    border: 1px solid var(--ms-hero-border);
    margin-bottom: 32px;
  }

  .masageh-badge {
    display: inline-block;
    background-color: #0284c7;
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 4px 10px;
    border-radius: 20px;
    text-transform: uppercase;
    margin-bottom: 10px;
  }

  .masageh-h2 {
    margin: 0 0 8px 0;
    color: var(--ms-heading);
    font-size: 1.55rem;
    line-height: 1.25;
  }

  .masageh-h3 {
    color: var(--ms-heading);
    border-bottom: 2px solid var(--ms-box-border);
    padding-bottom: 6px;
    margin-top: 32px;
  }

  .masageh-figure {
    margin: 28px 0;
    text-align: center;
    background: var(--ms-box-bg);
    padding: 16px;
    border-radius: 10px;
    border: 1px solid var(--ms-box-border);
  }

  .masageh-figcaption {
    font-size: 0.88rem;
    color: var(--ms-text-muted);
    margin-top: 10px;
    text-align: left;
  }

  .masageh-callout {
    background-color: var(--ms-box-bg);
    border-left: 4px solid var(--ms-accent);
    padding: 16px 20px;
    border-radius: 0 8px 8px 0;
    margin: 24px 0;
  }

  .masageh-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin: 20px 0;
  }

  .masageh-card {
    background: var(--ms-card-bg);
    border: 1px solid var(--ms-card-border);
    border-radius: 10px;
    padding: 16px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  }

  .masageh-card h4 {
    margin: 0 0 8px 0;
    color: var(--ms-accent);
    font-size: 1rem;
  }

  .masageh-card p {
    margin: 0;
    font-size: 0.88rem;
    color: var(--ms-text-muted);
  }

  .masageh-team {
    columns: 2;
    -webkit-columns: 2;
    -moz-columns: 2;
    column-gap: 32px;
    padding-left: 20px;
    font-size: 0.92rem;
    margin-bottom: 28px;
  }

  @media (max-width: 640px) {
    .masageh-team {
      columns: 1;
    }
  }
</style>

<div class="masageh-wrapper">
  <!-- CABECERA DEL PROYECTO -->
  <div style="display: flex; align-items: center; gap: 28px; flex-wrap: wrap; background: linear-gradient(135deg, #f0f7ff 0%, #e0f2fe 100%); padding: 28px; border-radius: 14px; border: 1px solid #bae6fd; margin-bottom: 32px;">
    <div style="flex: 0 0 170px; text-align: center; margin: 0 auto;">
      <!-- Sustituye src por la ruta donde guardes el logo de MASAGEH -->
      <img src="/assets/images/masageh_logo.png" alt="Logo del proyecto MASAGEH" style="width: 100%; max-width: 170px; border-radius: 50%; box-shadow: 0 4px 12px rgba(14, 116, 144, 0.15);">
    </div>
    <div style="flex: 1; min-width: 280px;">
      <span style="display: inline-block; background-color: #0284c7; color: #ffffff; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.05em; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; margin-bottom: 10px;">
        Proyecto AEI · PID2024-161413NA-I00
      </span>
      <h2 style="margin: 0 0 8px 0; color: #0c4a6e; font-size: 1.55rem; line-height: 1.25;">
        MASAGEH: Actividad de Meso y Submesoescala en el Corredor La Gomera – El Hierro
      </h2>
      <p style="margin: 0 0 12px 0; color: #0369a1; font-weight: 500; font-size: 1.05rem;">
        Impactos sobre la dinámica regional, la productividad y los flujos biogeoquímicos
      </p>
      <p style="margin: 0; font-size: 0.9rem; color: #475569;">
        <strong>Investigador Principal:</strong> Dr. Yeray Santana-Falcón (<a href="https://ulpgc.es" style="color: #0284c7; text-decoration: none;">GOB / IOCAG – ULPGC</a>)
      </p>
    </div>
  </div>

  <!-- CONTEXTO E HIPÓTESIS -->
  <h3 style="color: #0c4a6e; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 32px;">
    ¿Por qué estudiar el corredor La Gomera – El Hierro?
  </h3>
  <p>
    El archipiélago canario actúa como un obstáculo frente al flujo hacia el suroeste de la Corriente de Canarias y los vientos alisios, generando el conocido <strong>Corredor de Remolinos de Canarias</strong>. Observaciones recientes han revelado un fenómeno singular en el canal de ~40–50 km que separa <strong>La Gomera y El Hierro</strong>: la formación de <strong>remolinos ciclónicos semi-estáticos</strong> (~25 km de diámetro) que quedan atrapados entre ambas islas durante semanas.
  </p>
  <p>
    A diferencia de los remolinos que se propagan hacia mar abierto, la estructura observada anclada entre La Gomera y El Hierro presentaba un máximo profundo de clorofila anormalmente somero y tasas de producción primaria hasta <strong>dos órdenes de magnitud superiores</strong>.
  </p>

  <!-- FIGURA 1: ÁREA DE ESTUDIO / REMOLINO GARAJONAY -->
  <figure style="margin: 28px 0; text-align: center; background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
    <!-- Sustituye src por la figura del mapa de clorofila / detección satelital (Diapositiva 4 o 14) -->
    <img src="/assets/images/masageh-study-area.png" alt="Mapa de clorofila superficial y transectos de muestreo entre La Gomera y El Hierro" style="width: 100%; max-width: 720px; border-radius: 6px;">
    <figcaption style="font-size: 0.88rem; color: #475569; margin-top: 10px; text-align: left;">
      <strong>Figura 1.</strong> Temperatura superficial, concentración superficial de Clorofila-<em>a</em>, y vorticidad relativa en el corredor La Gomera – El Hierro mostrando el intenso afloramiento local asociado al remolino ciclónico semi-estático.
    </figcaption>
  </figure>

  <div style="background-color: #f8fafc; border-left: 4px solid #0284c7; padding: 16px 20px; border-radius: 0 8px 8px 0; margin: 24px 0;">
    <strong style="color: #0c4a6e; display: block; margin-bottom: 4px;">Hipótesis Central</strong>
    <span style="font-size: 0.96rem;">
      Nuestra hipótesis es que la interacción continua entre la Corriente de Canarias y la isla de La Gomera genera remolinos ciclónicos que quedan bloqueados por El Hierro. Este forzamiento continuo intensifica el bombeo de nutrientes hacia la zona eufótica, disparando la producción primaria. Al disiparse el remolino, la subducción de esta materia orgánica potencia la <strong>bomba biológica de carbono</strong> y su secuestro en profundidad.
    </span>
  </div>

  <!-- OBJETIVOS -->
  <h3 style="color: #0c4a6e; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 32px;">
    Objetivos Científicos
  </h3>
  <ul style="padding-left: 20px; margin-bottom: 24px;">
    <li style="margin-bottom: 8px;"><strong>Dinámica física:</strong> Determinar los mecanismos de formación, anclaje, evolución y disipación de estos remolinos, resolviendo los movimientos verticales y horizontales de meso y submesoescala.</li>
    <li style="margin-bottom: 8px;"><strong>Variabilidad planctónica:</strong> Caracterizar la biomasa, pigmentos y estructura comunitaria del fitoplancton y zooplancton, cuantificando tasas de producción primaria y respiración.</li>
    <li style="margin-bottom: 8px;"><strong>Flujos de carbono:</strong> Evaluar la distribución de tamaños del carbono orgánico particulado (POC) y cuantificar la exportación vertical de materia orgánica hacia el océano profundo.</li>
    <li style="margin-bottom: 8px;"><strong>Impacto regional:</strong> Integrar la dinámica física y biogeoquímica para evaluar su repercusión en niveles tróficos superiores, pesquerías artesanales y conservación marina.</li>
  </ul>

  <!-- METODOLOGÍA MULTIPLATAFORMA -->
  <h3 style="color: #0c4a6e; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 32px;">
    Enfoque Metodológico Multiplataforma
  </h3>
  <p>
    Para capturar procesos efímeros y de escala kilométrica, MASAGEH combina observación autónoma de última generación con modelización acoplada de ultra-alta resolución:
  </p>

  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin: 20px 0;">
    <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.03);">
      <h4 style="margin: 0 0 8px 0; color: #0369a1; font-size: 1rem;">🛰️ Teledetección y SWOT</h4>
      <p style="margin: 0; font-size: 0.88rem; color: #475569;">
        Análisis histórico (1998–2025) para identificar ventanas óptimas (junio–octubre) y seguimiento en tiempo real mediante altimetría 2D de alta resolución (<strong>misión SWOT</strong>, SST y Clorofila-<em>a</em>).
      </p>
    </div>

    <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.03);">
      <h4 style="margin: 0 0 8px 0; color: #0369a1; font-size: 1rem;">🚤 Planeadores Submarinos</h4>
      <p style="margin: 0; font-size: 0.88rem; color: #475569;">
        Dos campañas de 3 semanas con <em>gliders</em> <strong>SeaExplorer</strong> (CTD, O₂, fluorescencia, nitratos SUNA y cámara de partículas <strong>UVP6</strong>) para cartografiar su estructura 3D y evolución temporal.
      </p>
    </div>

    <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.03);">
      <h4 style="margin: 0 0 8px 0; color: #0369a1; font-size: 1rem;">🌡️ Perfilador Bio-Argo</h4>
      <p style="margin: 0; font-size: 0.88rem; color: #475569;">
        Despliegue en el núcleo del remolino de una boya <strong>Bio-Argo</strong> equipada con sensor óptico UVP6, perfilando parámetros biogeoquímicos y partículas hasta 2000 m de profundidad.
      </p>
    </div>

    <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.03);">
      <h4 style="margin: 0 0 8px 0; color: #0369a1; font-size: 1rem;">💻 Modelización CROCO-PISCES</h4>
      <p style="margin: 0; font-size: 0.88rem; color: #475569;">
        Simulaciones acopladas físico-biogeoquímicas con anidamiento telescópico desde el Atlántico Norte (10 km) y Canarias (2 km) hasta los <strong>400 m de resolución</strong> en el corredor.
      </p>
    </div>
  </div>

  <!-- FIGURA 2: DETECCIÓN HISTÓRICA / RESULTADOS PRELIMINARES -->
  <figure style="margin: 28px 0; text-align: center; background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
    <!-- Sustituye src por la figura de frecuencia mensual / detección satelital (Diapositiva 14) -->
    <img src="/assets/images/masageh-climatology.png" alt="Frecuencia mensual de detección del remolino entre La Gomera y El Hierro" style="width: 100%; max-width: 720px; border-radius: 6px;">
    <figcaption style="font-size: 0.88rem; color: #475569; margin-top: 10px; text-align: left;">
      <strong>Figura 2.</strong> Climatología satelital (1998–2025) de detección del remolino ciclónico en el corredor La Gomera – El Hierro, mostrando una marcada estacionalidad con máxima probabilidad de ocurrencia entre julio y octubre (hasta el 50 % de los años en agosto).
    </figcaption>
  </figure>

  <!-- EQUIPO MULTIDISCIPLINAR -->
  <h3 style="color: #0c4a6e; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 32px;">
    Equipo Investigador
  </h3>
  <p style="font-size: 0.95rem;">
    MASAGEH reúne a un consorcio internacional especialista en dinámica oceánica, observación autónoma, teledetección y modelización biogeoquímica:
  </p>
  <ul style="columns: 2; -webkit-columns: 2; -moz-columns: 2; column-gap: 32px; padding-left: 20px; font-size: 0.92rem; margin-bottom: 28px;">
    <li style="margin-bottom: 6px;"><strong>Yeray Santana-Falcón</strong> (PI, ULPGC) – Acoplamiento físico-biogeoquímico</li>
    <li style="margin-bottom: 6px;"><strong>Nauzet Hernández-Hernández</strong> (ULPGC) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Bàrbara Barceló-Llull</strong> (IMEDEA) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Laura Gómez-Navarro</strong> (ICM) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Josep Coca Sáez</strong> (GRAFCAN) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Rainer Kiko</strong> (GEOMAR) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Sarah Berthet</strong> (CNRM-MétéoFrance) – Submesoescala y UVP6</li>
    <li style="margin-bottom: 6px;"><strong>Pierre-Amaël Augier</strong> (IRD) – Submesoescala y UVP6</li>

---
layout: default
title: Inicio
---
<div class="hero">
  <img src="{{ '/assets/img/Yeray_mirador_LaPalma.jpg' | relative_url }}" alt="Yeray Santana-Falcón">
  <div class="txt">
    <h1 style="border:0;margin-top:0">Yeray Santana-Falcón</h1>
    <p><strong>Profesor Distinguido</strong> · GOB-IOCAG, Universidad de Las Palmas de Gran Canaria</p>
    <p>Soy oceanógrafo (PhD, ULPGC 2017). Estudio eventos extremos marinos, impactos del cambio climático en el océano y estructuras a meso y submesoscala, combinando modelos acoplados físico-biogeoquímicos y del sistema Tierra (PISCES, NEMO, ROMS) con observaciones.</p>
    <div class="links">
      <a href="mailto:yeray.santana@ulpgc.es">Email</a>
      <a href="https://github.com/ysantanaf">GitHub</a>
      <a href="https://scholar.google.com/">Google Scholar</a>
      <a href="https://orcid.org/0000-0002-2627-1947">ORCID</a>
    </div>
  </div>
</div>

## Trayectoria

Antes de volver a Gran Canaria trabajé en CNRM–Météo-France (Toulouse, 2020–2024) sobre eventos compuestos, proyecciones climáticas y predictibilidad, y en la Université Grenoble Alpes (2017–2020) sobre asimilación de datos y modelos acoplados.

Soy investigador principal del proyecto **MASAGEH** (AEI, 2025–2028) sobre la actividad de meso y submesoscala en el corredor La Gomera–El Hierro.

## Novedades
<ul>
{% for n in site.data.news %}<li><strong>{{ n.date }}</strong> — {{ n.text }}</li>{% endfor %}
</ul>

## Publicaciones destacadas
{% for p in site.data.publications %}{% if p.selected %}
<div class="pub sel"><div class="t">{{ p.title }}</div><div class="m">{{ p.authors | replace: "Santana-Falcón, Y.", "<strong>Santana-Falcón, Y.</strong>" }} · <em>{{ p.journal }}</em> ({{ p.year }})</div></div>
{% endif %}{% endfor %}
[Ver todas →]({{ '/publications/' | relative_url }})

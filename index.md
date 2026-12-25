---
layout: default
title: Inicio
---
<section class="hero">
<div class="intro">
<h1>Yeray Santana-Falcón</h1>
<p class="role">Profesor Distinguido en el <a href="https://www.gob-iocag.ulpgc.es/es/yeray-santana-falc%C3%B3n">GOB-IOCAG</a>, Universidad de Las Palmas de Gran Canaria</p>
<p>Soy oceanógrafo (PhD, ULPGC 2017). Estudio eventos extremos marinos, impactos del cambio climático en el océano y estructuras a meso y submesoscala, combinando modelos acoplados físico-biogeoquímicos y del sistema Tierra (PISCES, NEMO, ROMS) con observaciones.</p>
<div class="links">
<a class="btn primary" href="mailto:{{ site.email }}">Escribir un email</a>
{% for l in site.profiles %}<a class="btn" href="{{ l.url }}">{{ l.title }}</a>
{% endfor %}</div>
</div>
<div class="portrait">
{% include eddies.svg %}
<img src="{{ '/assets/img/yeray-640.jpg' | relative_url }}" width="640" height="640" alt="Retrato de Yeray Santana-Falcón">
</div>
</section>

<div class="split">
<section markdown="1">

## Trayectoria

Antes de volver a Gran Canaria trabajé en CNRM–Météo-France (Toulouse, 2020–2024) sobre eventos compuestos, proyecciones climáticas y predictibilidad, y en la Université Grenoble Alpes (2017–2020) sobre asimilación de datos y modelos acoplados.

[Ver el CV completo]({{ '/cv/' | relative_url }})

</section>
<section>
<h2>Novedades</h2>
<ul class="news">
{% for n in site.data.news %}<li><span class="when">{{ n.date }}</span> {{ n.text }}</li>
{% endfor %}</ul>
</section>
</div>

<section>
<h2>Proyecto actual</h2>
{% assign p = site.data.projects | first %}
<a class="card project" href="{{ '/projects/' | relative_url }}">
<strong class="name">{{ p.name }}</strong>
<span>{{ p.title }}</span>
<span class="meta">{{ p.role }}, {{ p.years }}. {{ p.funding }}.</span>
</a>
</section>

<section>
<h2>Publicaciones destacadas</h2>
<ul class="pubs">
{% for p in site.data.publications %}{% if p.selected %}{% include publication.html pub=p year=true %}{% endif %}{% endfor %}
</ul>
<p><a class="btn" href="{{ '/publications/' | relative_url }}">Ver todas las publicaciones</a></p>
</section>

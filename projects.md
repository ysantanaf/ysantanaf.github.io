---
layout: default
title: Proyectos
permalink: /projects/
---
<div>
{% for p in site.projects %}<a class="card project" href="{{ p.url | relative_url }}">
<strong class="name">{{ p.name }}</strong>
<span>{{ p.full_title }}</span>
<span class="meta">{{ p.role }}, {{ p.years }}. {{ p.funding }}.</span>
<span class="more">Ver el proyecto</span>
</a>
{% endfor %}</div>

## Líneas de trabajo

<div class="cards">
{% for r in site.data.research %}<article class="card"><h3>{{ r.title }}</h3><p>{{ r.text }}</p></article>
{% endfor %}</div>

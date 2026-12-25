---
layout: default
title: Proyectos
permalink: /projects/
---
{% for p in site.data.projects %}<article class="card project">
<h2 class="name">{{ p.name }}</h2>
<p>{{ p.title }}</p>
<dl class="facts">
<div><dt>Papel</dt><dd>{{ p.role }}</dd></div>
<div><dt>Periodo</dt><dd>{{ p.years }}</dd></div>
<div><dt>Financiación</dt><dd>{{ p.funding }}</dd></div>
<div><dt>Equipo</dt><dd>{{ p.team }}</dd></div>
</dl>
</article>
{% endfor %}

## Líneas de trabajo

<div class="cards">
{% for r in site.data.research %}<article class="card"><h3>{{ r.title }}</h3><p>{{ r.text }}</p></article>
{% endfor %}</div>

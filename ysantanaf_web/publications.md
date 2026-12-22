---
layout: default
title: Publicaciones
permalink: /publications/
---
{% assign years = site.data.publications | map: "year" | uniq %}
{% for y in years %}
## {{ y }}
{% for p in site.data.publications %}{% if p.year == y %}
<div class="pub{% if p.selected %} sel{% endif %}">
  <div class="t">{{ p.title }}</div>
  <div class="m">{{ p.authors | replace: "Santana-Falcón, Y.", "<strong>Santana-Falcón, Y.</strong>" }}<br>
  <em>{{ p.journal }}</em>{% if p.detail != "" %}, {{ p.detail }}{% endif %}
  {% if p.status != "" %}<span class="badge">{{ p.status }}</span>{% endif %}
  {% if p.doi != "" %} · <a href="https://doi.org/{{ p.doi }}">DOI</a>{% endif %}</div>
</div>
{% endif %}{% endfor %}
{% endfor %}

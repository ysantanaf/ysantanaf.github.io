---
layout: default
title: Publicaciones
permalink: /publications/
---
<div class="filters" role="group" aria-label="Filtrar publicaciones">
<button class="btn" type="button" data-filter="all" aria-pressed="true">Todas</button>
<button class="btn" type="button" data-filter="first" aria-pressed="false">Primera autoría</button>
<button class="btn" type="button" data-filter="review" aria-pressed="false">En revisión</button>
<input type="search" aria-label="Buscar por título, autor o revista" placeholder="Título, autor o revista">
<p class="count" role="status"></p>
</div>
{% assign years = site.data.publications | map: "year" | uniq %}
{% for y in years %}<section class="year">
<h2>{{ y }}</h2>
<ul class="pubs">
{% for p in site.data.publications %}{% if p.year == y %}{% include publication.html pub=p %}{% endif %}{% endfor %}
</ul>
</section>
{% endfor %}

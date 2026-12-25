---
layout: default
title: CV
permalink: /cv/
---
{% comment %} El botón aparece solo cuando el PDF está subido. {% endcomment %}
{% assign pdf = site.static_files | where: "path", site.cv_pdf | first %}
{% if pdf %}<p><a class="btn primary" href="{{ site.cv_pdf | relative_url }}">Descargar CV (PDF)</a></p>{% endif %}

## Experiencia

{% include timeline.html items=site.data.cv.experience %}

## Formación

{% include timeline.html items=site.data.cv.education %}

<div class="split">
<section>
<h2>Competencias</h2>
<dl class="facts">
{% for s in site.data.cv.skills %}<div><dt>{{ s.name }}</dt><dd>{{ s.items }}</dd></div>
{% endfor %}</dl>
</section>
<section>
<h2>Idiomas</h2>
<dl class="facts">
{% for l in site.data.cv.languages %}<div><dt>{{ l.name }}</dt><dd>{{ l.level }}</dd></div>
{% endfor %}</dl>
</section>
</div>

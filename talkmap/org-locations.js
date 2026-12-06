---
layout: null
---
{%- comment -%}Built by Jekyll from the lat/lon fields in _talks/*.md. Do not edit by hand.{%- endcomment -%}
var addressPoints = [
{%- assign talks = site.talks | sort: "date" | reverse -%}
{%- for t in talks -%}{%- if t.lat -%}
{%- capture html -%}<b><a href="{{ t.url | relative_url }}" target="_top">{{ t.title }}</a></b><br>{% if t.venue_url %}<a href="{{ t.venue_url }}" target="_blank" rel="noopener">{{ t.venue }}</a>{% else %}{{ t.venue }}{% endif %}<br>{{ t.location }} &middot; {{ t.date | date: "%B %-d, %Y" }}{% if t.video_url %}<br><a href="{{ t.video_url }}" target="_blank" rel="noopener">&#9654; Video</a>{% endif %}{%- endcapture %}
  [{{ html | jsonify }}, {{ t.lat }}, {{ t.lon }}],
{%- endif -%}{%- endfor %}
];

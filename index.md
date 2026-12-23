---
layout: homepage
title: About
---

## About Me

I am a Doctor of Korean Medicine (KMD), a board-certified specialist in Korean medicine neuropsychiatry, and a clinical researcher with a PhD from Pusan National University.

My research focuses on sleep and mental health, particularly on understanding the relationship between patients’ subjective symptoms and physiological measures of sleep.

I am interested in integrating clinical assessments, wearable data, and longitudinal analyses to better understand individual differences in treatment response.

## Research Interests

- Sleep medicine and insomnia
- Mental health and clinical research
- Wearable and physiological measurements
- Longitudinal data analysis
- Individual differences in treatment response

[Research projects]({{ '/research.html' | relative_url }}) · [Publications]({{ '/publications.html' | relative_url }}) · [CV]({{ '/cv.html' | relative_url }})

## Recent Posts

<ul class="post-list">
{% for post in site.posts limit:5 %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }} · {{ post.categories | join: ", " | escape }}</time></li>
{% endfor %}
</ul>

[View all posts]({{ '/blog.html' | relative_url }})

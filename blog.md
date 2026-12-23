---
layout: homepage
title: Blog
permalink: /blog.html
---

# Blog

Research notes, methods, and reflections.

{% for name in site.blog_categories %}
<div class="blog-category" id="{{ name | slugify }}">
<h2>{{ name | escape }}</h2>
{% assign posts = site.categories[name] %}
{% if posts and posts.size > 0 %}
<ul class="post-list">
{% for post in posts %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }}</time></li>
{% endfor %}
</ul>
{% else %}
<p class="empty-category">No posts yet.</p>
{% endif %}
</div>
{% endfor %}
{% for category in site.categories %}
{% unless site.blog_categories contains category[0] %}
<div class="blog-category" id="{{ category[0] | slugify }}">
<h2>{{ category[0] | escape }}</h2>
<ul class="post-list">
{% for post in category[1] %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }}</time></li>
{% endfor %}
</ul>
</div>
{% endunless %}
{% endfor %}

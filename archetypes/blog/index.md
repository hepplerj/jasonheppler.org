---
title: {{ getenv "BLOG_TITLE" | jsonify }}
date: "{{ .Date  }}"
slug: "{{ slicestr .Name 11  }}"
draft: true
lede: ""
# tags: []
# external: ""
---
# {{ site.Title }}
{{ range $p := first 25 (where site.RegularPages "Section" "in" (slice "blog" "microblog")).ByDate.Reverse }}
{{ with $p.OutputFormats.Get "markdown" }}
## [{{ $p.Title | default ($p.Date.Format "2006-01-02") | replaceRE `[\[\]]` `\$0` }}](<{{ .RelPermalink }}>)

{{ $p.RawContent | strings.TrimSpace }}
{{ end }}
{{- end }}

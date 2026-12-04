# {{ .Title }}

{{ .Date.Format "January 2, 2006" }} · {{ .Permalink }}

{{ .RawContent | strings.TrimSpace }}

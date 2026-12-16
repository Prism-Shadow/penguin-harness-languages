# @penguinharness/language-jinja

Jinja syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                   | File extensions            |
| ----------------------- | -------------------------- |
| `jinja`, `jinja2`, `j2` | `.jinja`, `.jinja2`, `.j2` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-jinja" = "*"
```

The grammar is `@shikijs/langs/jinja`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

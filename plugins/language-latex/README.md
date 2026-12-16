# @penguinharness/language-latex

LaTeX syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence          | File extensions                                |
| -------------- | ---------------------------------------------- |
| `latex`, `tex` | `.tex`, `.ltx`, `.sty`, `.cls`, `.dtx`, `.ins` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-latex" = "*"
```

The grammar is `@shikijs/langs/latex`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

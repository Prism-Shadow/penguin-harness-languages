# @penguinharness/language-codeql

CodeQL syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence          | File extensions |
| -------------- | --------------- |
| `codeql`, `ql` | `.ql`, `.qll`   |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-codeql" = "*"
```

The grammar is `@shikijs/langs/codeql`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

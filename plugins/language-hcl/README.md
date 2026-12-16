# @penguinharness/language-hcl

HashiCorp HCL syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence | File extensions |
| ----- | --------------- |
| `hcl` | `.hcl`          |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-hcl" = "*"
```

The grammar is `@shikijs/langs/hcl`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

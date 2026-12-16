# @penguinharness/language-groovy

Groovy syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence    | File extensions                                            |
| -------- | ---------------------------------------------------------- |
| `groovy` | `.groovy`, `.gradle`, `.gvy`, `.gy`, `.gsh`, `jenkinsfile` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-groovy" = "*"
```

The grammar is `@shikijs/langs/groovy`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

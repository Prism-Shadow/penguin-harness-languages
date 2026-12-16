# @penguinharness/language-coffee

CoffeeScript syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                    | File extensions                |
| ------------------------ | ------------------------------ |
| `coffee`, `coffeescript` | `.coffee`, `.cson`, `cakefile` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-coffee" = "*"
```

The grammar is `@shikijs/langs/coffee`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

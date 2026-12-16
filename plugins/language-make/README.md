# @penguinharness/language-make

Makefile syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence              | File extensions                          |
| ------------------ | ---------------------------------------- |
| `make`, `makefile` | `.mk`, `.mak`, `makefile`, `gnumakefile` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-make" = "*"
```

The grammar is `@shikijs/langs/make`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

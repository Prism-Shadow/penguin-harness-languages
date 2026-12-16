# @penguinharness/language-fsharp

F# syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                | File extensions                    |
| -------------------- | ---------------------------------- |
| `fsharp`, `f#`, `fs` | `.fs`, `.fsi`, `.fsx`, `.fsscript` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-fsharp" = "*"
```

The grammar is `@shikijs/langs/fsharp`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

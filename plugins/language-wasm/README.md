# @penguinharness/language-wasm

WebAssembly syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                 | File extensions |
| --------------------- | --------------- |
| `wasm`, `wat`, `wast` | `.wat`, `.wast` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-wasm" = "*"
```

The grammar is `@shikijs/langs/wasm`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

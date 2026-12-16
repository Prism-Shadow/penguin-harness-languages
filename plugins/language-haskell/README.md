# @penguinharness/language-haskell

Haskell syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence           | File extensions                    |
| --------------- | ---------------------------------- |
| `haskell`, `hs` | `.hs`, `.lhs`, `.hs-boot`, `.hsig` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-haskell" = "*"
```

The grammar is `@shikijs/langs/haskell`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

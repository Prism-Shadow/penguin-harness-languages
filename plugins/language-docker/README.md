# @penguinharness/language-docker

Dockerfile syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                  | File extensions |
| ---------------------- | --------------- |
| `docker`, `dockerfile` | `dockerfile`    |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-docker" = "*"
```

The grammar is `@shikijs/langs/docker`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

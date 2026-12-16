# @penguinharness/language-emacs-lisp

Emacs Lisp syntax highlighting for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness).

| Fence                 | File extensions                                       |
| --------------------- | ----------------------------------------------------- |
| `emacs-lisp`, `elisp` | `.el`, `.elc`, `.eld`, `spacemacs`, `_emacs`, `emacs` |

Install it from a PenguinHarness server's **Plugins** page, or list it in a Project's
`.project_config.toml`:

```toml
[plugins]
"@penguinharness/language-emacs-lisp" = "*"
```

The grammar is `@shikijs/langs/emacs-lisp`; upstream attribution and licensing ride with that package.
See the [repository README](https://github.com/Prism-Shadow/penguin-harness-languages) for how it works.

## License

MIT.

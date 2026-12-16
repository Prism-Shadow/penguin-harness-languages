# penguin-harness-languages

Syntax-highlighting plugins for [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness),
one language per plugin. They are external plugins: each is an npm package a Project installs from
the **Plugins** page, which the server downloads from the registry and checks against the plugin
index's integrity.

| Language      | Plugin                                                                             | Fence                                       | File extensions                                |
| ------------- | ---------------------------------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------- |
| Typst         | [`@penguinharness/language-typst`](plugins/language-typst)                         | `typst`, `typ`                              | `.typ`                                         |
| Swift         | [`@penguinharness/language-swift`](plugins/language-swift)                         | `swift`                                     | `.swift`                                       |
| Kotlin        | [`@penguinharness/language-kotlin`](plugins/language-kotlin)                       | `kotlin`, `kt`, `kts`                       | `.kt`, `.kts`                                  |
| C#            | [`@penguinharness/language-csharp`](plugins/language-csharp)                       | `csharp`, `c#`, `cs`                        | `.cs`, `.csx`                                  |
| Dart          | [`@penguinharness/language-dart`](plugins/language-dart)                           | `dart`                                      | `.dart`                                        |
| Nix           | [`@penguinharness/language-nix`](plugins/language-nix)                             | `nix`                                       | `.nix`                                         |
| Scala         | [`@penguinharness/language-scala`](plugins/language-scala)                         | `scala`                                     | `.scala`, `.sc`, `.sbt`                        |
| Makefile      | [`@penguinharness/language-make`](plugins/language-make)                           | `make`, `makefile`                          | `.mk`, `.mak`, `makefile`                      |
| Groovy        | [`@penguinharness/language-groovy`](plugins/language-groovy)                       | `groovy`                                    | `.groovy`, `.gradle`, `jenkinsfile`            |
| Perl          | [`@penguinharness/language-perl`](plugins/language-perl)                           | `perl`                                      | `.pl`, `.pm`, `.t`, `.pod`                     |
| Lua           | [`@penguinharness/language-lua`](plugins/language-lua)                             | `lua`                                       | `.lua`                                         |
| HashiCorp HCL | [`@penguinharness/language-hcl`](plugins/language-hcl)                             | `hcl`                                       | `.hcl`                                         |
| SystemVerilog | [`@penguinharness/language-system-verilog`](plugins/language-system-verilog)       | `system-verilog`, `sv`                      | `.sv`, `.svh`, `.v`, `.vh`                     |
| Objective-C   | [`@penguinharness/language-objective-c`](plugins/language-objective-c)             | `objective-c`, `objc`                       | `.m`, `.mm`                                    |
| Elixir        | [`@penguinharness/language-elixir`](plugins/language-elixir)                       | `elixir`                                    | `.ex`, `.exs`                                  |
| SCSS          | [`@penguinharness/language-scss`](plugins/language-scss)                           | `scss`                                      | `.scss`                                        |
| CodeQL        | [`@penguinharness/language-codeql`](plugins/language-codeql)                       | `codeql`, `ql`                              | `.ql`, `.qll`                                  |
| OCaml         | [`@penguinharness/language-ocaml`](plugins/language-ocaml)                         | `ocaml`                                     | `.ml`, `.mli`                                  |
| Dockerfile    | [`@penguinharness/language-docker`](plugins/language-docker)                       | `docker`, `dockerfile`                      | `dockerfile`                                   |
| Haskell       | [`@penguinharness/language-haskell`](plugins/language-haskell)                     | `haskell`, `hs`                             | `.hs`, `.lhs`, `.hs-boot`, `.hsig`             |
| Vue           | [`@penguinharness/language-vue`](plugins/language-vue)                             | `vue`                                       | `.vue`                                         |
| Erlang        | [`@penguinharness/language-erlang`](plugins/language-erlang)                       | `erlang`, `erl`                             | `.erl`, `.hrl`, `.escript`, `.xrl`, `.yrl`     |
| Emacs Lisp    | [`@penguinharness/language-emacs-lisp`](plugins/language-emacs-lisp)               | `emacs-lisp`, `elisp`                       | `.el`, `.elc`, `.eld`, `emacs`                 |
| Jinja         | [`@penguinharness/language-jinja`](plugins/language-jinja)                         | `jinja`, `jinja2`, `j2`                     | `.jinja`, `.jinja2`, `.j2`                     |
| Julia         | [`@penguinharness/language-julia`](plugins/language-julia)                         | `julia`, `jl`                               | `.jl`                                          |
| Clojure       | [`@penguinharness/language-clojure`](plugins/language-clojure)                     | `clojure`, `clj`                            | `.clj`, `.cljs`, `.cljc`, `.edn`               |
| R             | [`@penguinharness/language-r`](plugins/language-r)                                 | `r`                                         | `.r`, `.rmd`, `rprofile`                       |
| CoffeeScript  | [`@penguinharness/language-coffee`](plugins/language-coffee)                       | `coffee`, `coffeescript`                    | `.coffee`, `.cson`, `cakefile`                 |
| F#            | [`@penguinharness/language-fsharp`](plugins/language-fsharp)                       | `fsharp`, `f#`, `fs`                        | `.fs`, `.fsi`, `.fsx`, `.fsscript`             |
| Verilog       | [`@penguinharness/language-verilog`](plugins/language-verilog)                     | `verilog`                                   | `.v`, `.vh`                                    |
| WebAssembly   | [`@penguinharness/language-wasm`](plugins/language-wasm)                           | `wasm`, `wat`, `wast`                       | `.wat`, `.wast`                                |
| Bicep         | [`@penguinharness/language-bicep`](plugins/language-bicep)                         | `bicep`                                     | `.bicep`, `.bicepparam`                        |
| LaTeX         | [`@penguinharness/language-latex`](plugins/language-latex)                         | `latex`, `tex`                              | `.tex`, `.ltx`, `.sty`, `.cls`                 |
| Fortran       | [`@penguinharness/language-fortran-free-form`](plugins/language-fortran-free-form) | `fortran-free-form`, `fortran`, `f90`–`f18` | `.f90`, `.f95`, `.f03`, `.f08`, `.f18`, `.fpp` |
| MATLAB        | [`@penguinharness/language-matlab`](plugins/language-matlab)                       | `matlab`                                    | `.m`                                           |

## How it works

The Web App resolves its bundled grammars at build time, so installing something cannot grow that
set. Each plugin hands the server one TextMate grammar through the `LanguagesModule.grammars`
slot. The App lists the language before any grammar loads (the fence aliases and file extensions
come from the plugin's manifest), fetches the grammar the first time a conversation shows the
language, and loads it into the same Shiki core as a bundled one.

A grammar is data, not code: Shiki's JavaScript regex engine interprets it, so nothing on the
path from a plugin to the browser evaluates anything the plugin ships. The grammars are
re-exported from [`@shikijs/langs`](https://github.com/shikijs/shiki), the package the App's own
grammars come from.

## Development

The plugins compile against `@prismshadow/penguin-core`, which the harness lends at run time (a
peer dependency); the language contribution point arrives with core 0.2.14. Until that release is
on npm, build against a harness checkout's core:

```sh
pnpm install
pnpm add -Dw link:../penguin-harness/packages/core   # until core 0.2.14 is published
pnpm test && pnpm build
```

`plugins/*/ifaces.json`, the module table the server checks a plugin against, is generated by the
harness's `gen-ifaces` and committed. Regenerate it after changing a manifest:
`PENGUIN_HARNESS=$PWD/../penguin-harness pnpm gen:ifaces`.

`test/contributions.test.ts` checks every plugin: its grammar is a single document named after the
language, its exported metadata covers every alias and extension the grammar declares, and its
manifest states exactly that metadata.

## License

MIT.

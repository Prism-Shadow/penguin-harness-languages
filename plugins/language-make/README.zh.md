# @penguinharness/language-make

为 [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) 提供 Makefile 语法高亮。

| 代码块标注       | 文件扩展名                         |
| ---------------- | ---------------------------------- |
| `make、makefile` | `.mk、.mak、makefile、gnumakefile` |

从 PenguinHarness 服务端的**插件**页安装，或在项目的 `.project_config.toml` 里列出：

```toml
[plugins]
"@penguinharness/language-make" = "*"
```

语法来自 `@shikijs/langs/make`；上游的署名与许可随该包携带。工作原理见[仓库 README](https://github.com/Prism-Shadow/penguin-harness-languages)。

## 许可

MIT。

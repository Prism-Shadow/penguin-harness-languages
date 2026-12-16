/**
 * @penguinharness/language-latex: LaTeX syntax highlighting for PenguinHarness.
 *
 * One TextMate grammar, contributed through the `LanguagesModule.grammars` slot. The server
 * lists the language from the manifest below without importing this package, and the Web App
 * fetches the grammar the first time a conversation shows LaTeX. A grammar is data: Shiki's
 * JavaScript regex engine interprets it, and nothing here is evaluated in the browser.
 *
 * The grammar is `@shikijs/langs/latex`, the document the App's bundled path would load.
 */
import grammars from "@shikijs/langs/latex";
import { Bind, Component } from "@prismshadow/penguin-core/plugin";
import type {
  LanguageContribution,
  LanguageGrammar,
  Plugin,
} from "@prismshadow/penguin-core/plugin";

/**
 * What the App needs before the grammar loads: every alias and extension the grammar declares,
 * plus those it does not. The manifest below states the same; the repository's test compares
 * the two, and both with the grammar.
 */
export const language: LanguageContribution = {
  language: "latex",
  displayName: "LaTeX",
  aliases: ["tex"],
  extensions: ["tex", "ltx", "sty", "cls", "dtx", "ins"],
};

/** `@shikijs/langs` exports embedded dependency grammars alongside the main grammar; ship the whole bundle so Shiki resolves every embedded scope. */
export const grammar: LanguageGrammar = grammars;

@Component({
  contributes: {
    "LanguagesModule.grammars": [
      {
        id: "language.latex",
        language: "latex",
        displayName: "LaTeX",
        aliases: ["tex"],
        extensions: ["tex", "ltx", "sty", "cls", "dtx", "ins"],
      },
    ],
  },
})
export class LaTeXLanguage {
  @Bind("language.latex") grammar!: LanguageGrammar;

  setup() {
    this.grammar = grammar;
  }
}

const plugin: Plugin = { modules: [LaTeXLanguage] };
export default plugin;

/**
 * The plugin index reads this named export statically to check the entry contract; the
 * harness's own loader keeps using the default export above.
 */
export function activate(): Plugin {
  return plugin;
}

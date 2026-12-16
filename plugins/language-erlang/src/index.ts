/**
 * @penguinharness/language-erlang: Erlang syntax highlighting for PenguinHarness.
 *
 * One TextMate grammar, contributed through the `LanguagesModule.grammars` slot. The server
 * lists the language from the manifest below without importing this package, and the Web App
 * fetches the grammar the first time a conversation shows Erlang. A grammar is data: Shiki's
 * JavaScript regex engine interprets it, and nothing here is evaluated in the browser.
 *
 * The grammar is `@shikijs/langs/erlang`, the document the App's bundled path would load.
 */
import grammars from "@shikijs/langs/erlang";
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
  language: "erlang",
  displayName: "Erlang",
  aliases: ["erl"],
  extensions: ["erl", "hrl", "escript", "xrl", "yrl"],
};

/** `@shikijs/langs` exports embedded dependency grammars alongside the main grammar; ship the whole bundle so Shiki resolves every embedded scope. */
export const grammar: LanguageGrammar = grammars;

@Component({
  contributes: {
    "LanguagesModule.grammars": [
      {
        id: "language.erlang",
        language: "erlang",
        displayName: "Erlang",
        aliases: ["erl"],
        extensions: ["erl", "hrl", "escript", "xrl", "yrl"],
      },
    ],
  },
})
export class ErlangLanguage {
  @Bind("language.erlang") grammar!: LanguageGrammar;

  setup() {
    this.grammar = grammar;
  }
}

const plugin: Plugin = { modules: [ErlangLanguage] };
export default plugin;

/**
 * The plugin index reads this named export statically to check the entry contract; the
 * harness's own loader keeps using the default export above.
 */
export function activate(): Plugin {
  return plugin;
}

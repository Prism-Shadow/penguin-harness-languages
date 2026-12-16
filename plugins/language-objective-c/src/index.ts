/**
 * @penguinharness/language-objective-c: Objective-C syntax highlighting for PenguinHarness.
 *
 * One TextMate grammar, contributed through the `LanguagesModule.grammars` slot. The server
 * lists the language from the manifest below without importing this package, and the Web App
 * fetches the grammar the first time a conversation shows Objective-C. A grammar is data: Shiki's
 * JavaScript regex engine interprets it, and nothing here is evaluated in the browser.
 *
 * The grammar is `@shikijs/langs/objective-c`, the document the App's bundled path would load.
 */
import grammars from "@shikijs/langs/objective-c";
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
  language: "objective-c",
  displayName: "Objective-C",
  aliases: ["objc"],
  extensions: ["m", "mm"],
};

/** `@shikijs/langs` exports a grammar plus what it embeds; this one embeds nothing. */
export const grammar: LanguageGrammar = grammars[0];

@Component({
  contributes: {
    "LanguagesModule.grammars": [
      {
        id: "language.objective-c",
        language: "objective-c",
        displayName: "Objective-C",
        aliases: ["objc"],
        extensions: ["m", "mm"],
      },
    ],
  },
})
export class ObjectiveCLanguage {
  @Bind("language.objective-c") grammar!: LanguageGrammar;

  setup() {
    this.grammar = grammar;
  }
}

const plugin: Plugin = { modules: [ObjectiveCLanguage] };
export default plugin;

/**
 * The plugin index reads this named export statically to check the entry contract; the
 * harness's own loader keeps using the default export above.
 */
export function activate(): Plugin {
  return plugin;
}

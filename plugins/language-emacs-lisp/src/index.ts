/**
 * @penguinharness/language-emacs-lisp: Emacs Lisp syntax highlighting for PenguinHarness.
 *
 * One TextMate grammar, contributed through the `LanguagesModule.grammars` slot. The server
 * lists the language from the manifest below without importing this package, and the Web App
 * fetches the grammar the first time a conversation shows Emacs Lisp. A grammar is data: Shiki's
 * JavaScript regex engine interprets it, and nothing here is evaluated in the browser.
 *
 * The grammar is `@shikijs/langs/emacs-lisp`, the document the App's bundled path would load.
 */
import grammars from "@shikijs/langs/emacs-lisp";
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
  language: "emacs-lisp",
  displayName: "Emacs Lisp",
  aliases: ["elisp"],
  extensions: [
    "el",
    "elc",
    "eld",
    "spacemacs",
    "_emacs",
    "emacs",
    "emacs.desktop",
    "abbrev_defs",
    "project.ede",
    "cask",
    "eask",
    "easkfile",
    "gnus",
    "viper",
  ],
};

/** `@shikijs/langs` exports a grammar plus what it embeds; this one embeds nothing. */
export const grammar: LanguageGrammar = grammars[0];

@Component({
  contributes: {
    "LanguagesModule.grammars": [
      {
        id: "language.emacs-lisp",
        language: "emacs-lisp",
        displayName: "Emacs Lisp",
        aliases: ["elisp"],
        extensions: [
          "el",
          "elc",
          "eld",
          "spacemacs",
          "_emacs",
          "emacs",
          "emacs.desktop",
          "abbrev_defs",
          "project.ede",
          "cask",
          "eask",
          "easkfile",
          "gnus",
          "viper",
        ],
      },
    ],
  },
})
export class EmacsLispLanguage {
  @Bind("language.emacs-lisp") grammar!: LanguageGrammar;

  setup() {
    this.grammar = grammar;
  }
}

const plugin: Plugin = { modules: [EmacsLispLanguage] };
export default plugin;

/**
 * The plugin index reads this named export statically to check the entry contract; the
 * harness's own loader keeps using the default export above.
 */
export function activate(): Plugin {
  return plugin;
}

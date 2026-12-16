/**
 * Every plugin under plugins/: its grammar, its exported metadata and its generated manifest
 * agree. The server lists a language from the manifest alone, so an alias or extension that only
 * the grammar or the code carries never reaches the App.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const root = new URL("../plugins/", import.meta.url);
const dirs = readdirSync(root)
  .filter((d) => d.startsWith("language-"))
  .sort();

type Grammar = { name: string; scopeName: string; aliases?: string[]; fileTypes?: string[] };
type Entry = { id: string; language: string; aliases?: string[]; extensions?: string[] };

const UNSAFE_SVG = [
  /<script/i,
  /<foreignobject/i,
  /<iframe/i,
  /<embed/i,
  /<object/i,
  /<use[\s/>]/i,
  /<animate/i,
  /<set[\s/>]/i,
  /<handler/i,
  /<listener/i,
  /href\s*=/i,
  /javascript:/i,
  /data:text\/html/i,
  /[\s"'/]on[a-z]+\s*=/i,
  /<!entity/i,
  /@import/i,
  /url\(\s*(?!['"]?\s*#)/i,
];

function normalizeExt(ext: string): string {
  return ext.trim().toLowerCase().replace(/^\./, "");
}

describe.each(dirs)("%s", (dir) => {
  const id = dir.slice("language-".length);

  it("ships a grammar bundle whose main grammar is named after the language", async () => {
    const all = (await import(`@shikijs/langs/${id}`)).default as Grammar[];
    expect(all.length).toBeGreaterThanOrEqual(1);
    const main = all[all.length - 1]!;
    expect(main.name).toBe(id);
    expect(main.scopeName).toBeTruthy();

    const mod = (await import(`../plugins/${dir}/src/index.ts`)) as {
      grammar: Grammar | Grammar[];
    };
    if (all.length === 1) {
      expect(mod.grammar).toEqual(all[0]);
    } else {
      expect(mod.grammar).toEqual(all);
    }
  });

  it("covers every alias and extension the grammar declares, and the manifest says the same", async () => {
    const all = (await import(`@shikijs/langs/${id}`)).default as Grammar[];
    const main = all[all.length - 1]!;
    const mod = (await import(`../plugins/${dir}/src/index.ts`)) as {
      language: Omit<Entry, "id">;
      grammar: Grammar | Grammar[];
    };
    expect(mod.language.language).toBe(id);
    expect(mod.language.aliases ?? []).toEqual(expect.arrayContaining(main.aliases ?? []));
    const declaredExts = (mod.language.extensions ?? []).map(normalizeExt);
    const grammarExts = [...new Set((main.fileTypes ?? []).map(normalizeExt))];
    expect(declaredExts).toEqual(expect.arrayContaining(grammarExts));

    const table = JSON.parse(readFileSync(new URL(`${dir}/ifaces.json`, root), "utf8")) as {
      modules: Record<string, { contributes: Record<string, Entry[]> }>;
    };
    const [manifest] = Object.values(table.modules);
    const [entry, ...rest] = manifest!.contributes["LanguagesModule.grammars"]!;
    expect(rest).toEqual([]);
    const { id: contributionId, ...data } = entry!;
    expect(contributionId).toBe(`language.${id}`);
    expect(data).toEqual(mod.language);
  });

  it("ships a safe icon file", () => {
    const svgUrl = new URL(`${dir}/icon.svg`, root);
    if (!existsSync(svgUrl)) return;
    const svg = readFileSync(svgUrl, "utf8");
    for (const rule of UNSAFE_SVG) {
      expect(svg).not.toMatch(rule);
    }
  });
});

import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { type HighlighterGeneric, type LanguageRegistration, type ThemeRegistration, createHighlighter } from "shiki";
import grammar from "./rattle.tmLanguage.json";

/** The colors of the docs. Each one is a class with one letter, and globals.css has the colors for them. */
const classes: Record<string, string> = {
  "#a8908f": "c",
  "#ffc857": "s",
  "#ffb199": "n",
  "#ff8278": "k",
  "#cbb5b3": "o",
  "#a5d6cf": "t",
  "#ffffff": "f",
  "#e3c1bb": "a",
};

const theme: ThemeRegistration = {
  name: "aubergine",
  type: "dark",
  colors: { "editor.background": "#160d0e", "editor.foreground": "#f4e7e4" },
  settings: [
    { settings: { foreground: "#f4e7e4", background: "#160d0e" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#a8908f" } },
    { scope: ["string", "constant.character", "punctuation.definition.string"], settings: { foreground: "#ffc857" } },
    { scope: ["constant.numeric", "constant.language", "constant.other"], settings: { foreground: "#ffb199" } },
    { scope: ["keyword", "storage", "keyword.control", "variable.language"], settings: { foreground: "#ff8278" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#cbb5b3" } },
    { scope: ["entity.name.type", "support.type", "support.class", "entity.name.namespace", "storage.type.numeric", "storage.type.string", "storage.type.boolean", "storage.type.never"], settings: { foreground: "#a5d6cf" } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: "#ffffff" } },
    { scope: ["entity.name.function.macro", "entity.name.macro", "support.macro", "support.function.macro"], settings: { foreground: "#ffb199" } },
    { scope: ["entity.other.attribute-name", "meta.attribute", "entity.name.tag", "variable.parameter"], settings: { foreground: "#e3c1bb" } },
  ],
};

let highlighter: Promise<HighlighterGeneric<string, string>> | undefined;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A file of content/code, as HTML for each of its lines. */
export async function snippet(name: string): Promise<string[]> {
  highlighter ??= createHighlighter({
    themes: [theme],
    langs: [{ ...(grammar as unknown as LanguageRegistration), name: "rattle" }],
  }) as Promise<HighlighterGeneric<string, string>>;
  const code = await readFile(join(process.cwd(), "content/code", `${name}.rt`), "utf8");
  const lines = (await highlighter).codeToTokensBase(code.trimEnd(), { lang: "rattle", theme: "aubergine" });
  return lines.map((tokens) =>
    tokens
      .map(({ content, color }) => {
        const kind = classes[color?.toLowerCase() ?? ""];
        return kind && content.trim() ? `<i class="${kind}">${escape(content)}</i>` : escape(content);
      })
      .join(""),
  );
}

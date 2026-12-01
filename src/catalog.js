import { folders } from "./topics.js";

export const groups = [
  { name: "Foundations", end: 5, tint: "#e9f3ce", ink: "#4b6333" },
  { name: "Decisions & loops", end: 11, tint: "#f8ecdb", ink: "#795a32" },
  { name: "Functions & objects", end: 15, tint: "#e8e7f8", ink: "#615689" },
  { name: "Browser APIs", end: 18, tint: "#dff3ed", ink: "#3c6c5d" },
  { name: "Advanced JavaScript", end: 25, tint: "#e4edf9", ink: "#4b6284" }
];

const symbols = ["JS", "let", "+=", "01", "Aa", "===", "if", "?:", "[]", "for", "↻", "ƒ", "=>", "ƒ()", "{}", "<>", "win", "db", "[a]", "Set", ".*", "new", "UTC", "{:}", "…"];

export const topics = await Promise.all(folders.map(async (slug, index) => {
  const { default: topic } = await import("../topics/" + slug + "/topic.js");
  const number = index + 1;
  return { ...topic, slug, number, symbol: symbols[index], group: groups.find(group => number <= group.end) };
}));

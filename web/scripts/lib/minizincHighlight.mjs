/**
 * Lightweight highlight.js / lowlight language definition for MiniZinc (.mzn).
 */
export function minizincLanguage(hljs) {
  return {
    name: "MiniZinc",
    aliases: ["mzn"],
    keywords: {
      keyword:
        "include int float bool string var par set array of tuple record enum ann " +
        "constraint solve satisfy minimize maximize output predicate function test " +
        "annotation let in if then else elseif endif where for forall exists xor mod div not",
      literal: "true false infinity",
      built_in:
        "alldifferent all_different all_equal cumulative table circuit subcircuit " +
        "sum product min max abs count element show show2d show3d trace assert abort " +
        "dom dom_array lb ub length index_set index_set_1of2 index_set_2of2",
    },
    contains: [
      hljs.COMMENT("%", "$"),
      hljs.COMMENT("/\\*", "\\*/"),
      hljs.QUOTE_STRING_MODE,
      {
        className: "operator",
        begin: "\\.\\.",
      },
      {
        className: "number",
        begin: "\\b\\d+(?:\\.\\d+)?\\b",
      },
    ],
  };
}

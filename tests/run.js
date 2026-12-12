const { tokenize } = require("../src/tokenizer");
const { parse } = require("../src/parser");
const { run } = require("../src/interpreter");

function exec(src) {
  const out = [];
  const old = console.log;
  console.log = (...a) => out.push(a.join(" "));
  try { run(parse(tokenize(src))); } finally { console.log = old; }
  return out.join("\n");
}

const tests = [
  ["print", "shuru bhai\n dekha bhai \"hi\", 5, thik;\nshesh bhai", "hi 5 thik"],
  ["math", "shuru bhai\n dekha bhai 2 + 3 * 4;\nshesh bhai", "14"],
  ["loop+break", "shuru bhai\n bhai eta holo a = 0;\n jotokkhon bhai (a < 10) { a += 1; jodi bhai (a == 3) { thamo bhai; } }\n dekha bhai a;\nshesh bhai", "3"],
  ["if/else", "shuru bhai\n jodi bhai (vul) { dekha bhai 1; } nahoy bhai { dekha bhai 2; }\nshesh bhai", "2"],
  ["error line (runtime)", "shuru bhai\n dekha bhai 1;\n dekha bhai x;\nshesh bhai", "ERR line 3: x declare kora hoyni"],
  ["error line (parse)", "shuru bhai\n dekha bhai 1\nshesh bhai", "ERR line 3: ; lagbe, pawa gelo: shesh bhai"],
  ["error line (div0)", "shuru bhai\n\n dekha bhai 1 / 0;\nshesh bhai", "ERR line 3: Shunno diye bhag kora jay na"],
];

let fail = 0;
for (const [name, src, want] of tests) {
  let got;
  try { got = exec(src); } catch (e) { got = "ERR " + e.message; }
  if (got === want) console.log("ok   " + name);
  else { fail++; console.log("FAIL " + name + "\n  want: " + want + "\n  got:  " + got); }
}
process.exit(fail ? 1 : 0);
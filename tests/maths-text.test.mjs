// Unit tests for plain-text maths formatting (powers and subscripts). Run: node --test tests/*.test.mjs
// The formatter lives in js/helpers.js between /* <maths-text> */ and /* </maths-text> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/helpers.js", import.meta.url), "utf8");
const start = source.indexOf("/* <maths-text> */"), end = source.indexOf("/* </maths-text> */");
assert.ok(start > 0 && end > start, "maths-text markers not found in js/helpers.js");
const { supsub, nobreak } = new Function(source.slice(start, end) + "\nreturn { supsub, nobreak };")();
const NB = " ";
const shown = s => supsub(s).replace(/<span class="sr-only">[^<]*<\/span>/g, ""); // what is seen, without screen-reader words

test("bracketed powers become superscripts without their brackets", () => {
  assert.equal(shown("Solve 2e^(3x) − 5 = 9 for x"), "Solve 2e<sup>3x</sup> − 5 = 9 for x");
  assert.equal(shown("(x² + 1)^(−1/2) × 2x"), "(x² + 1)<sup>−1/2</sup> × 2x");
  assert.equal(shown("∫₀^(π/2) cos(x) dx"), "∫₀<sup>π/2</sup> cos(x) dx");
});

test("single-token powers: a number, a letter or a symbol", () => {
  assert.equal(shown("y = e^x/2."), "y = e<sup>x</sup>/2.");
  assert.equal(shown("1.6 × 10^-19 C"), "1.6 × 10<sup>−19</sup> C");
  assert.equal(shown("x^2."), "x<sup>2</sup>.");
  assert.equal(shown("e^π and 2^0.5"), "e<sup>π</sup> and 2<sup>0.5</sup>");
});

test("nested powers", () => {
  assert.equal(shown("e^(x^2)"), "e<sup>x<sup>2</sup></sup>");
});

test("explicit subscripts, with 'base' for logarithms", () => {
  assert.equal(shown("y = log_{e}(x)"), "y = log<sub>e</sub>(x)");
  assert.equal(shown("V_{RMS} = V_{peak}/√2"), "V<sub>RMS</sub> = V<sub>peak</sub>/√2");
  assert.match(supsub("log_{e}(x)"), /log<span class="sr-only"> base <\/span><sub>e<\/sub>/);
  assert.match(supsub("e^x"), /e<span class="sr-only"> to the power of <\/span><sup>x<\/sup>/);
});

test("underscores that are not subscripts are left alone", () => {
  assert.equal(shown("phenotype A_bb and A_B_"), "phenotype A_bb and A_B_"); // genetics: any allele
  assert.equal(shown("fragments such as 'ch_ir'"), "fragments such as 'ch_ir'"); // a missing letter
  assert.equal(shown("我想了半天也没想___。"), "我想了半天也没想___。"); // a blank
});

test("a caret with nothing to raise is left alone", () => {
  assert.equal(shown("a ^ b"), "a ^ b");
  assert.equal(shown("^x at the start"), "^x at the start");
});

test("expressions do not break before an operator or relation", () => {
  assert.equal(nobreak("does x³ − ax² + 4 leave"), `does x³${NB}−${NB}ax²${NB}+${NB}4 leave`);
  assert.equal(nobreak("2x − 4 = 9"), `2x${NB}−${NB}4${NB}= 9`); // a long equation may still wrap after "="
  assert.equal(nobreak("x &lt; 3 and y &gt; 2"), `x${NB}&lt; 3 and y${NB}&gt; 2`);
  assert.equal(nobreak("HNO₃ + H₂O → H₃O⁺"), `HNO₃${NB}+${NB}H₂O${NB}→ H₃O⁺`);
});

test("a long calculation can still wrap, after an operator, never before one", () => {
  const out = nobreak("(9.1 × 10⁻³¹ × 3.0 × 10⁶)/(1.6 × 10⁻¹⁹ × 2.0 × 10⁻³) ≈ 8.5 × 10⁻³ T");
  for (const piece of out.split(" ")) assert.ok(piece.length <= 24 || !piece.includes(NB) || piece.split(NB).length <= 3, piece);
  assert.ok(!/ [+−×÷±·=≈]/.test(out), "a line could start with an operator: " + out);
  assert.ok(out.split(" ").length > 2, "nothing left to break at: " + out);
});

test("prose, unary minus and hyphens are left alone", () => {
  assert.equal(nobreak("a well-known result"), "a well-known result");
  assert.equal(nobreak("range (−3, ∞) – see above"), "range (−3, ∞) – see above");
  assert.equal(nobreak("x = −5"), `x${NB}= −5`);
});

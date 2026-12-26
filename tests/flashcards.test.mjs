// Which flashcard comes next. The rules live in js/flashcards.js between /* <flashcards> */ markers and take the review
// ladder from js/mastery-engine.js as an argument, as the page does. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const block = (file, name) => { const s = read(file), a = s.indexOf(`/* <${name}> */`), b = s.indexOf(`/* </${name}> */`); assert.ok(a > 0 && b > a, `${name} markers not found in ${file}`); return s.slice(a, b); };
const { reviewSchedule } = new Function(block("js/mastery-engine.js", "review-schedule") + "\nreturn { reviewSchedule };")();
const { cardRecord, cardState, cardQueue, cardNext, CARD_ROUND, CARD_NEW } =
  new Function(block("js/flashcards.js", "flashcards") + "\nreturn { cardRecord, cardState, cardQueue, cardNext, CARD_ROUND, CARD_NEW };")();

const dayOf = t => Math.floor(t / 86400), at = (day, s = 0) => day * 86400 + s;
const hist = (...answers) => answers.reduce((h, [day, knew], n) => cardRecord(h, at(day, n), knew), []);
const due = (...answers) => cardState(hist(...answers), reviewSchedule, dayOf);
const queue = (terms, hists, today, all) => cardQueue(terms, hists, reviewSchedule, dayOf, today, all);

test("a missed card is still due today, and comes back sooner than one known at first sight", () => {
  assert.deepEqual(due([100, 0]), { due: 100, missed: true });
  assert.deepEqual(due([100, 0], [100, 1]), { due: 101, missed: false }, "missed, then known later the same day: tomorrow");
  assert.deepEqual(due([100, 1]), { due: 103, missed: false }, "known at once: three days");
  assert.equal(cardState([], reviewSchedule, dayOf), null);
});

test("each time a due card is known it waits longer, and a miss starts it again", () => {
  assert.equal(due([100, 1], [103, 1]).due, 110);
  assert.equal(due([100, 1], [103, 1], [110, 1]).due, 124);
  assert.equal(due([100, 1], [101, 1]).due, 103, "practising early doesn't move the date");
  assert.deepEqual(hist([100, 1], [103, 1], [110, 0], [110, 1]).map(h => h[1]), [0, 1], "history before a miss isn't kept");
  assert.equal(due([100, 1], [103, 1], [110, 0], [110, 1]).due, 111);
});

test("a round has missed cards first, then the most overdue, then new ones in glossary order", () => {
  const h = { late: hist([90, 1]), later: hist([85, 1]), missed: hist([99, 0]), resting: hist([99, 1]) };
  assert.deepEqual(queue(["new1", "late", "resting", "later", "new2", "missed"], h, 100), ["missed", "later", "late", "new1", "new2"]);
  assert.deepEqual(queue(["late", "resting"], h, 100, true), ["late", "resting"], "practise anyway adds cards that aren't due");
  assert.deepEqual(queue(["resting"], h, 100), []);
});

test("a round is capped, with a limit on new cards", () => {
  const terms = Array.from({ length: 60 }, (_, n) => "t" + n);
  assert.equal(queue(terms, {}, 100).length, CARD_NEW);
  assert.equal(queue(terms, Object.fromEntries(terms.slice(20).map(t => [t, hist([50, 0])])), 100).length, CARD_ROUND);
});

test("in a round a missed card returns after three others, and a known one leaves", () => {
  assert.deepEqual(cardNext(["a", "b", "c", "d", "e"], false), ["b", "c", "d", "a", "e"]);
  assert.deepEqual(cardNext(["a", "b"], false), ["b", "a"]);
  assert.deepEqual(cardNext(["a"], false), ["a"], "the last card stays until it is known");
  assert.deepEqual(cardNext(["a", "b"], true), ["b"]);
});

test("GLOSSARY_SIDS in js/content.js lists exactly the glossaries, and each has distinct terms with definitions", () => {
  const files = readdirSync(new URL("../content/glossary/", import.meta.url)).map(f => f.replace(".json", "")).sort();
  assert.deepEqual([.../const GLOSSARY_SIDS = new Set\(\[([^\]]*)\]/.exec(read("js/content.js"))[1].matchAll(/"([^"]+)"/g)].map(m => m[1]).sort(), files);
  for (const sid of files) {
    const { terms } = JSON.parse(read(`content/glossary/${sid}.json`));
    assert.equal(new Set(terms.map(t => t.term)).size, terms.length, `${sid}: a term is listed twice`);
    for (const t of terms) assert.ok(t.term.trim() && t.def.trim(), `${sid}: ${t.term} needs a definition`);
  }
});

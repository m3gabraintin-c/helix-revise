// The catalogue, data/index.json: the only data fetched at startup. main.js loads it before any module that reads DATA runs.

// Question data lives in data/: data/index.json (catalogue, loaded at startup) and data/<subjectId>.json (loaded on demand). See README.
const fetchJson = url => fetch(url).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });

// Startup fetches only the catalogue, data/index.json; each subject's questions, exam-style questions, question info and
// difficulty ratings come from data/<subjectId>.json when a page needs them (ensureSubjects below).
// DATA = the catalogue: S, E, C, M as before, plus N {slug: [question count, marks]}, X {subjectId: [[id, title, tech, marks, parts]]},
// P {id stem (id without its trailing digits): index into S} and D (number of difficulty ratings).
let DATA;
const loadCatalogue = async () => { DATA = await fetchJson("data/index.json"); };

export { DATA, fetchJson, loadCatalogue };

// About, privacy and not-found pages.
import { subjects, subjQs, totalQs, examCount, subCount } from "./data.js";
import { esc, app } from "./helpers.js";
import { REPO } from "./content.js";
import { groups } from "./subjects.js";

function aboutView() {
  const rows = groups().map(g => `<li><b>${esc(g)}:</b> ${subjects.filter(s => s.group === g).map(s => `${esc(s.name)} (${subjQs(s).toLocaleString("en-AU")})`).join(", ")}</li>`).join("");
  app.innerHTML = `<div class="wrap w2 view stack-lg prose">
      <div class="stack" style="gap:12px"><h1 class="page-h1">About Helix Revise</h1>
        <p class="lead muted">Helix Revise is a free website for practising for VCE exams in maths, science, English and Chinese. You answer short quizzes, check your answers straight away, and see which topics you have mastered.</p></div>
      <section class="stack" aria-labelledby="a-how"><h2 id="a-how">How it works</h2>
        <ol><li><b>Pick a subject</b> from <a href="#topics">Subjects</a>, then a topic and a subtopic.</li>
          <li><b>Answer the questions.</b> Multiple-choice questions are marked instantly, with an explanation. For written questions, write your answer, show the model answer, then tick the marking points your answer made. Each point is one mark.</li>
          <li><b>Check the question info.</b> Under each question, <b>More about this question</b> gives its topic, the marks it would be worth in an exam, an estimated time, its exam relevance (how often the topic comes up and how close the question is to the exam's format), what to know first, with links to those subtopics, and the question type. Times, marks and relevance are estimates, not predictions.</li>
          <li><b>Check your progress.</b> Your best score for each subtopic shows on the subject page, so you can see what to revise next.</li>
          <li><b>Mix topics</b> with <a href="#custom">Build a quiz</a> when you want short questions from several subtopics in one quiz.</li>
          <li><b>Try long questions.</b> Some subtopic quizzes include multi-part questions, and the bottom of each subject page lists its exam-style questions, where one context runs through several topics, plus a full test. Each part has a worked solution showing the marks each step earns, and you give yourself the marks you earned.</li>
          <li><b>See how you are going.</b> Your <a href="#dashboard">Dashboard</a> shows your accuracy, study time and weekly trend, your mastery of each subtopic and your exam readiness, questions due for revision, and what to practise next. It only shows a figure once there are enough answers for it to mean something. <a href="#mastery">Topic mastery</a> explains exactly how mastery is worked out.</li>
          <li><b>Learn from mistakes.</b> Every question you lose marks on is recorded. Say what went wrong (as many reasons as fit, or skip it), what confused you, and for multi-part questions where you got stuck, then compare your answer with the solution. <a href="#mistakes">Mistake analysis</a> shows your most common mistake types, by subject and topic, mistakes that recur, and which ones you have since corrected. Your <a href="#errors">Error log</a> keeps the ones to practise until you tick them off.</li></ol></section>
      <section class="stack" aria-labelledby="a-start"><h2 id="a-start">Getting started</h2>
        <p>There is nothing to install and no account to create. Open the site in any modern browser on a phone, tablet or computer and choose a subject. Your scores are saved in your browser on that device only, so they will not follow you to another device, and clearing your browser data resets them. See <a href="#privacy">Privacy</a>.</p></section>
      <section class="stack" aria-labelledby="a-subj"><h2 id="a-subj">What's covered</h2>
        <p>${totalQs.toLocaleString("en-AU")} questions across ${subjects.length} subjects and ${subCount} subtopics (question counts in brackets${examCount ? `, including ${examCount} exam-style questions` : ""}):</p><ul>${rows}</ul>
        <p>VCE questions follow the VCAA study design areas of study. They are original practice questions, not past exam questions, so use them alongside official past papers.</p></section>
      <section class="stack" aria-labelledby="a-diff"><h2 id="a-diff">Difficulty ratings</h2>
        <p>Each question shows a difficulty from 1 star (easiest) to 5 stars (hardest), with the estimated percentage of students who answer it fully correctly. Stars follow that percentage: ★ 85% or more, ★★ 70–84%, ★★★ 50–69%, ★★★★ 30–49%, ★★★★★ under 30%. Estimates are based on statistics in VCAA examination reports where a close match exists. When there is no close VCAA statistic, the percentage is a reasoned estimate and is marked “est.”. Units 1 &amp; 2 courses have no VCAA exam, so their ratings are estimates based on similar Units 3 &amp; 4 questions.</p></section>
      <section class="stack" aria-labelledby="a-acc"><h2 id="a-acc">Accuracy and reporting mistakes</h2>
        <p>Questions are written for this site. Some were drafted with AI help and then checked by a reviewer for correct answers, level and duplicates. Mistakes can still slip through. If you spot one, please <a href="${REPO}/issues/new">report it on GitHub</a> with the subject, the question text and what you think is wrong.</p></section>
      <section class="stack" aria-labelledby="a-contrib"><h2 id="a-contrib">Contributing</h2>
        <p>The whole site is one HTML file, open source on <a href="${REPO}">GitHub</a>. Every question is also listed as plain text in the <a href="${REPO}/tree/main/questions">questions folder</a>, one folder per subject, which is the easiest place to review them. Suggestions and corrections are welcome as GitHub issues or pull requests.</p></section>
      <section class="stack" aria-labelledby="a-lic"><h2 id="a-lic">Licence</h2>
        <p>The website code is available under the <a href="${REPO}/blob/main/LICENSE">MIT licence</a>. The questions and answers are available under <a href="${REPO}/blob/main/LICENSE-QUESTIONS.md">Creative Commons Attribution-NonCommercial 4.0</a>: you may share and adapt them for non-commercial use if you credit Helix Revise.</p>
        <p class="small muted">Helix Revise is independent and not affiliated with or endorsed by the VCAA or any other exam board.</p></section>
    </div>`;
}
function privacyView() {
  app.innerHTML = `<div class="wrap w2 view stack"><h1 class="page-h1">Privacy</h1><p class="muted">Helix Revise has no accounts and sets no tracking cookies. Your quiz scores, your error log and mistake analysis (including any notes you write in them) and your activity history for the dashboard (which questions you answered, your marks, and how long each took) are saved in your browser's local storage and never leave your device. You can delete the activity history from the bottom of the dashboard. Clearing your browser's site data deletes them.</p><p class="muted">The page loads its fonts from Google Fonts and its maths typesetting (KaTeX) from the jsDelivr content network. As with any web request, those services receive your IP address.</p></div>`;
}
function notFound() {
  app.innerHTML = `<div class="wrap w2 view stack" style="text-align:center;align-items:center;padding-block:4rem"><h1 class="page-h1">Page not found</h1><a class="link" href="#topics">Back to all subjects</a></div>`;
}

export { aboutView, privacyView, notFound };

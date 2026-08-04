// Manages "no repeat until every question in the category has been shown"
// per category. Fully-random-every-time was the simpler option, but it means
// with e.g. 70 questions in a category you could see the same one twice in a
// row, or not see some questions for a long time. Shuffling the category
// into a queue and draining it (reshuffling once empty) makes every question
// show up before any repeats -- a bit more state to track, but it's just one
// array per category, so worth it for how much better it feels in use.

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Simple in-memory store: { [category]: string[] } of remaining questions.
const pools = {};

export function drawQuestion(category, allQuestions) {
  if (!pools[category] || pools[category].length === 0) {
    pools[category] = shuffle(allQuestions);
  }
  return pools[category].pop();
}

export function resetPool(category) {
  delete pools[category];
}

// Where the app fetches the live questions.json from, every time it opens.
//
// Paste the "raw" URL of your hosted questions.json here. The easiest way
// to get one (no account/server setup beyond a free GitHub account):
//
//   1. Go to https://gist.github.com and sign in (or create a free account).
//   2. Click "+" (new gist). Filename: questions.json
//   3. Paste in the full contents of data/questions.json from this project.
//   4. Click "Create public gist" (must be public, or "secret" also works
//      since secret gists are still reachable by anyone with the raw link
//      -- just not listed/searchable).
//   5. Click the "Raw" button on the file. Copy that URL. It looks like:
//      https://gist.githubusercontent.com/yourname/abc123.../raw/questions.json
//   6. Paste that URL below.
//
// From then on: edit the gist in your browser (even from your phone) and
// save -- everyone's app picks up the change next time they open it or
// pull to refresh. No rebuild, no reinstall.
export const QUESTIONS_URL = "https://gist.githubusercontent.com/ellathecoolfella/4ffe90a9dc7fa96dbf687367445d60c4/raw/b710b80d27a6335b2a67375e96ebbe15a2606a69/gistfile1.txt";

// How long to wait for the fetch before giving up and using the copy of
// questions.json that's bundled into the app (data/questions.json).
export const FETCH_TIMEOUT_MS = 6000;

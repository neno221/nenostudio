/** Upper limit for the wait, so a stalled font request can never keep the page in its pre-animation hidden state. */
const START_TIMEOUT_MS = 3000;

/**
 * Resolves when the page's text can be measured and split into lines: once its fonts have loaded, or after
 * `START_TIMEOUT_MS`. Images and video are not waited for, because titles are hidden until then; the runner measures
 * the scroll positions again whenever the height of the page changes.
 *
 * Browser-only.
 */
export function whenReady(): Promise<void> {
  void document.body.offsetHeight; // lays the page out, which starts the font requests `fonts.ready` has to wait for
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, START_TIMEOUT_MS));
  return Promise.race([document.fonts.ready.then(() => undefined), timeout]);
}

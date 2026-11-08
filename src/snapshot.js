async function captureSnapshot(tabId, opts = {}) {
  const { maxDepth, format = 'yaml', mode = 'ai' } = opts;

  // Step 1: inject Playwright's aria engine into the page
  await chrome.scripting.executeScript({
    target: { tabId },
    files: ['src/playwright-aria.js'],
    world: 'MAIN',
  });

  // Step 2: call the injected function with options and return the result
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: (snapshotOpts) => window.__ariaSnap(snapshotOpts),
    args: [{ format, maxDepth, mode }],
    world: 'MAIN',
  });

  return result;
}

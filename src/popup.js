const status = document.getElementById('status');
const btn = document.getElementById('copy');
const hint = document.getElementById('hint');

const HINTS = {
  ai: 'For ChatGPT, Claude and AI agents: roles, names, [ref] ids.',
  expect: 'For expect(locator).toMatchAriaSnapshot(): no refs, paste into a test.',
};

function setStatus(msg, isError = false) {
  status.textContent = msg;
  status.className = 'visible' + (isError ? ' error' : '');
}

function currentMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

// localStorage of the extension origin: no "storage" permission needed
try {
  const saved = localStorage.getItem('mode');
  if (saved) document.querySelector(`input[name="mode"][value="${saved}"]`)?.click();
} catch {}
hint.textContent = HINTS[currentMode()];

document.querySelectorAll('input[name="mode"]').forEach((el) =>
  el.addEventListener('change', () => {
    hint.textContent = HINTS[currentMode()];
    try { localStorage.setItem('mode', currentMode()); } catch {}
  })
);

btn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  btn.disabled = true;
  setStatus('Capturing…');

  try {
    const { text, count } = await captureSnapshot(tab.id, { format: 'yaml', mode: currentMode() });
    await navigator.clipboard.writeText(text);
    const lines = text.split('\n').length;
    const tokens = Math.round(text.length / 4);
    const tokensLabel = tokens >= 1000 ? `${(tokens / 1000).toFixed(1)}k` : tokens;
    setStatus(`✓ Copied — ${lines} lines, ~${tokensLabel} tokens`);
  } catch (e) {
    setStatus(e.message, true);
  } finally {
    btn.disabled = false;
  }
});

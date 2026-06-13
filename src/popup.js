const status = document.getElementById('status');
const btn = document.getElementById('copy');

function setStatus(msg, isError = false) {
  status.textContent = msg;
  status.className = 'visible' + (isError ? ' error' : '');
}

btn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  btn.disabled = true;
  setStatus('Capturing…');

  try {
    const { text, count } = await captureSnapshot(tab.id, { format: 'yaml' });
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

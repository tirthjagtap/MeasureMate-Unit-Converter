/* DOM event listeners connect the form to the shared conversion functions. */
const $ = id => document.getElementById(id);
const fields = ['feet','kg','litres'];
let currentSlip = '';
function clearResults() {
  currentSlip = ''; $('cards').textContent = 'Enter quantities to generate results.';
  $('slip').textContent = 'No conversion yet.'; $('copy').disabled = $('print').disabled = true;
  $('error').textContent = $('status').textContent = '';
}
$('form').addEventListener('submit', event => {
  event.preventDefault(); clearResults();
  try {
    const result = MeasureMate.convert(...fields.map(id => $(id).value));
    $('cards').replaceChildren();
    result.values.forEach((n,i) => {
      const card = document.createElement('div'); card.className = 'result';
      const label = document.createElement('small'), value = document.createElement('strong');
      label.textContent = MeasureMate.labels[i]; value.textContent = `${MeasureMate.format(n)} ${MeasureMate.units[i]}`;
      card.append(label,value); $('cards').append(card);
    });
    currentSlip = MeasureMate.slip(result); $('slip').textContent = currentSlip;
    $('copy').disabled = $('print').disabled = false;
  } catch (error) { $('error').textContent = error.message; }
});
$('form').addEventListener('reset', clearResults);
$('sample').addEventListener('click', () => { fields.forEach((id,i) => $(id).value = [10,5,20][i]); $('form').requestSubmit(); });
$('console').addEventListener('click', runConsoleConverter);
// Clipboard permissions vary by browser; offer manual selection if denied.
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(currentSlip); $('status').textContent = 'Slip copied.'; }
  catch { $('status').textContent = 'Clipboard unavailable. Select and copy the slip manually.'; }
});
$('print').addEventListener('click', () => window.print());
$('precision').textContent = MeasureMate.precision();

'use strict';
const overlap = document.getElementById('overlap');
const cells = [...document.querySelectorAll('.grid b')];
const total = cells.length / 2;
const grade = cells.slice(0, total).filter(cell => cell.classList.contains('hit')).length;
function updateExam() {
    const same = overlap.valueAsNumber;
    const extra = grade - same;
    document.getElementById('same').value = String(same);
    cells.slice(total).forEach((cell, i) => {
        const newAnswer = i >= grade && i < grade + extra;
        cell.className = newAnswer ? 'extra' : i < same ? 'hit' : '';
        cell.textContent = cell.className ? '✓' : '·';
    });
    const result = document.getElementById('result');
    const score = document.createElement('b');
    score.textContent = (grade + extra) + ' of ' + total;
    result.replaceChildren('Together we solve ', score,
        '. I add ' + (extra || 'no') + ' new solution' + (extra === 1 ? '' : 's') + '.');
}
overlap.addEventListener('input', updateExam);
updateExam();
document.getElementById('adjust').hidden = false;

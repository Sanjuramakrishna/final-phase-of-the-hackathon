// This file contains the JavaScript code for client-side functionality, including event listeners and interactions for the interactive demo section.

document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const addBtn = document.getElementById('addPanel');
    const titleInput = document.getElementById('panelTitle');

    function renderPanel(title, id) {
        const el = document.createElement('div');
        el.className = 'p-4 bg-white border rounded shadow-sm';
        el.draggable = true;
        el.dataset.id = id;
        el.innerHTML = `<div class="font-semibold">${escapeHtml(title)}</div><div class="text-xs text-gray-500 mt-2">Click to remove</div>`;
        el.addEventListener('click', () => el.remove());
        board.appendChild(el);
    }

    addBtn.addEventListener('click', () => {
        const t = titleInput.value.trim() || 'Untitled panel';
        renderPanel(t, Date.now());
        titleInput.value = '';
    });

    function escapeHtml(s) {
        return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    }
});
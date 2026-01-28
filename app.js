/**
 * MASTERDEV ENGINE v22.0 - FINAL STABLE
 */
let previewWindow = null;

// Função GLOBAL para o Dicionário
window.toggleStep = function(btn) {
    const body = btn.nextElementSibling;
    body.classList.toggle('open');
    btn.innerHTML = body.classList.contains('open') ? '🙈 OCULTAR DETALHES' : '👁️ ENTENDER CÓDIGO DO EDITOR <span>▼</span>';
};

function runCode() {
    const code = dom.input.value;
    if (!previewWindow || previewWindow.closed) {
        previewWindow = window.open('', 'MasterDevPreview', 'width=1200,height=800');
    }
    
    const fullDoc = `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
            <style>body { margin: 0; font-family: 'Inter', sans-serif; scroll-behavior: smooth; }</style>
        </head>
        <body>${code}</body>
        </html>
    `;

    previewWindow.document.open();
    previewWindow.document.write(fullDoc);
    previewWindow.document.close();
}

const dom = {
    menu: document.getElementById('sidebar-accordion'),
    content: document.getElementById('main-content'),
    input: document.getElementById('code-input'),
    runBtn: document.getElementById('run-btn'),
    progressFill: document.getElementById('progress-fill')
};

let currentChapterIndex = 0;
let openCategories = ["MÓDULO 1: O INÍCIO"];

function renderMenu() {
    dom.menu.innerHTML = '';
    const categories = {};
    window.PROJETO_DATA.forEach((item, index) => {
        if (!categories[item.category]) categories[item.category] = [];
        categories[item.category].push({ ...item, idx: index });
    });

    for (const catName in categories) {
        const isOpen = openCategories.includes(catName);
        const div = document.createElement('div');
        div.className = `cat-group ${isOpen ? 'open' : ''}`;
        div.innerHTML = `
            <button class="cat-btn" onclick="toggleCat('${catName}')">${catName}</button>
            <div class="chapter-list">
                ${categories[catName].map(item => `
                    <div class="menu-item ${item.idx === currentChapterIndex ? 'active' : ''}" onclick="loadChapter(${item.idx})">
                        ${item.title}
                    </div>
                `).join('')}
            </div>
        `;
        dom.menu.appendChild(div);
    }
}

window.toggleCat = function(cat) {
    openCategories = openCategories.includes(cat) ? [] : [cat];
    renderMenu();
};

function loadChapter(index) {
    currentChapterIndex = index;
    const chapter = window.PROJETO_DATA[index];
    dom.content.innerHTML = `<h1>${chapter.title}</h1><p style="color:var(--text-muted); margin-bottom:20px;">${chapter.description}</p>${chapter.content}`;
    dom.input.value = chapter.fullCode;
    renderMenu();
    if (previewWindow && !previewWindow.closed) runCode();
    
    const progress = ((index + 1) / window.PROJETO_DATA.length) * 100;
    dom.progressFill.style.width = progress + '%';
    document.getElementById('progress-txt').innerText = `Evolução: ${Math.round(progress)}%`;
}

dom.runBtn.addEventListener('click', runCode);
window.onload = () => setTimeout(() => loadChapter(0), 100);
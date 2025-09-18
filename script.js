// script.js
let markedStack = [];

// Decompor número em centenas, dezenas e unidades
function decompose(n) {
    n = Math.max(0, Math.min(999, Math.floor(n) || 0));
    return {
        centenas: Math.floor(n / 100),
        dezenas: Math.floor((n % 100) / 10),
        unidades: n % 10
    };
}

// Alternar X nos blocos ou números
function toggleMark(el) {
    if (!el.querySelector('.xmark')) {
        const mark = document.createElement('div');
        mark.className = 'xmark';
        mark.textContent = '❌';
        el.appendChild(mark);
        markedStack.push(el);
    }
}

// Renderizar blocos de centenas, dezenas e unidades
function renderBlocks(areaId, count, type) {
    const area = document.getElementById(areaId);
    area.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'block ' + (type === 'subtraendo' ? type : type);
        if (type === 'centena') el.textContent = 'C';
        else if (type === 'dezena') el.textContent = 'D';
        else if (type === 'unidade') el.textContent = 'U';
        else if (type === 'subtraendo') {
            if (areaId.includes('centenas')) el.textContent = 'C';
            else if (areaId.includes('dezenas')) el.textContent = 'D';
            else el.textContent = 'U';
        }
        el.addEventListener('click', () => toggleMark(el));
        area.appendChild(el);
    }
}

// Renderizar números de 0 a 1000 em linhas de 100
function renderNumbers() {
    const container = document.getElementById('numbersRow');
    container.innerHTML = '';
    for (let groupStart = 0; groupStart <= 1000; groupStart += 100) {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'number-group';
        for (let rowStart = groupStart; rowStart < groupStart + 100 && rowStart <= 1000; rowStart += 10) {
            const row = document.createElement('div');
            row.className = 'numbers-row';
            for (let j = rowStart; j < rowStart + 10 && j <= 1000; j++) {
                const el = document.createElement('div');
                el.className = 'number';
                el.textContent = j;
                el.addEventListener('click', () => toggleMark(el));
                row.appendChild(el);
            }
            groupDiv.appendChild(row);
        }
        container.appendChild(groupDiv);
    }
}

// Montar a visualização e calcular resultado
function montar() {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    const A = decompose(a);
    const B = decompose(b);

    renderBlocks('centenasA', A.centenas, 'centena');
    renderBlocks('dezenasA', A.dezenas, 'dezena');
    renderBlocks('unidadesA', A.unidades, 'unidade');
    renderBlocks('centenasB', B.centenas, 'subtraendo');
    renderBlocks('dezenasB', B.dezenas, 'subtraendo');
    renderBlocks('unidadesB', B.unidades, 'subtraendo');

    renderNumbers();
    markedStack = [];

    let centenasRes = A.centenas - B.centenas;
    let dezenasRes = A.dezenas - B.dezenas;
    let unidadesRes = A.unidades - B.unidades;
    let emprestouDezena = false, emprestouCentena = false;

    if (unidadesRes < 0) { 
        unidadesRes += 10; 
        dezenasRes--; 
        emprestouDezena = true; 
    }
    if (dezenasRes < 0) { 
        dezenasRes += 10; 
        centenasRes--; 
        emprestouCentena = true; 
    }

    document.getElementById('resultadoCompleto').innerHTML = `
        <b>Conta detalhada:</b><br>
        ${A.centenas}C ${A.dezenas}D ${A.unidades}U - ${B.centenas}C ${B.dezenas}D ${B.unidades}U = <br>
        Centenas: ${A.centenas} - ${B.centenas} ${emprestouCentena ? '(emprestou 1)' : ''} = ${centenasRes}<br>
        Dezenas: ${A.dezenas} - ${B.dezenas} ${emprestouDezena ? '(emprestou 1)' : ''} = ${dezenasRes}<br>
        Unidades: ${A.unidades} - ${B.unidades} = ${unidadesRes}<br>
        <b>Resultado final: ${centenasRes*100 + dezenasRes*10 + unidadesRes}</b>
    `;
}

// Deletar último X marcado
document.addEventListener('keydown', e => {
    if (e.key === 'Delete' && markedStack.length > 0) {
        const last = markedStack.pop();
        if (last && last.querySelector('.xmark')) last.querySelector('.xmark').remove();
    }
});

// Evento do botão montar
document.getElementById('montar').addEventListener('click', montar);

// Montar inicialmente
montar();

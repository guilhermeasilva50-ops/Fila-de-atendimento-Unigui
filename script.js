let pref = [];
let norm = [];
let ult = [];
let tempos = [];
let senhaNum = 1;


setInterval(() => {
    let d = new Date();
    document.getElementById('relogio').textContent = d.toLocaleTimeString();
}, 1000);


function solicitar() {
    let tipo = document.getElementById('tipo').value;
    let senha = 'S' + senhaNum++ + '-' + tipo[0].toUpperCase();
    if (tipo === 'preferencial') pref.push(senha);
    else norm.push(senha);
    document.getElementById('senha').textContent = 'Senha: ' + senha;
    atualizarFila();
}


function atualizarFila() {
    document.getElementById('pref').innerHTML = pref.map(s => '<li>' + s + '</li>').join('');
    document.getElementById('norm').innerHTML = norm.map(s => '<li>' + s + '</li>').join('');
}


function atender() {
    let atendido;
    if (pref.length > 0) {
        atendido = pref.shift();
    } else if (norm.length > 0 && pref.length >= 3) {
        atendido = norm.shift();
    } else {
        document.getElementById('status').textContent = 'Não pode atender normal sem 3 preferenciais.';
        return;
    }
    let tempo = Math.floor(Math.random() * 11) + 5; 
    tempos.push(tempo);
    ult.unshift(atendido);
    if (ult.length > 5) ult.pop();
    document.getElementById('status').textContent = 'Atendido: ' + atendido + ' (' + tempo + ' min)';
    atualizarFila();
    atualizarUltimas();
    calcularTMA();
}


function atualizarUltimas() {
    document.getElementById('ultimas').innerHTML = ult.map(s => '<li>' + s + '</li>').join('');
}


function calcularTMA() {
    if (tempos.length === 0) return;
    let soma = tempos.reduce((a, b) => a + b);
    document.getElementById('tma').textContent = (soma / tempos.length).toFixed(1) + ' min';
}
function agendar() {
    let nome = document.getElementById('nome').value;
    let data = document.getElementById('data').value;
    let hora = document.getElementById('hora').value;
    document.getElementById('agend').textContent = 'Agendado para ' + nome + ' em ' + data + ' ' + hora;
}
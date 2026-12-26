const formulario = document.querySelector('#form-lancamento');
const lancamentos = [];

const lista = document.querySelector('#lista-lancamentos');

const moeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL', 
});

const saldoElemento = document.querySelector('#saldo');

function mostrarSaldo() {
    const saldo = lancamentos.reduce((total, lancamento) => {
        if (lancamento.tipo === 'receita') {
            return total + lancamento.valor;
        }
        return total - lancamento.valor;
    }, 0);

    saldoElemento.textContent = moeda.format(saldo);
}

function formatarData(data){
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

function mostrarLancamentos() {
    lista.innerHTML = '';

    lancamentos.forEach((lancamento) => {
        const item = document.createElement('li');
        item.textContent = `${formatarData(lancamento.data)} - ${lancamento.descricao}: ${moeda.format(lancamento.valor)}`;
        lista.appendChild(item);
    });
}

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const lancamento = {
        descricao: document.querySelector('#descricao').value,
        valor: Number(document.querySelector('#valor').value),
        data: document.querySelector('#data').value,
        tipo: document.querySelector('#tipo').value,
        conta: document.querySelector('#conta').value,
        categoria: document.querySelector('#categoria').value,
        prioridade: document.querySelector('#prioridade').value,
    };

    lancamentos.push(lancamento);
    mostrarLancamentos();
    mostrarSaldo();
    formulario.reset();
});
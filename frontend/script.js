const formulario = document.querySelector('#form-lancamento');
const lancamentos = [];

const lista = document.querySelector('#lista-lancamentos');

function mostrarLancamentos() {
    lista.innerHTML = '';

    lancamentos.forEach((lancamento) => {
        const item = document.createElement('li');
        item.textContent = `${lancamento.data} - ${lancamento.descricao}: R$ ${lancamento.valor.toFixed(2)}`;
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
    formulario.reset();
});
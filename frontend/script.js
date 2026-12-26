const formulario = document.querySelector('#form-lancamento');
const lancamentos = [];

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
    console.log(lancamentos);
    formulario.reset();
});
const formulario = document.querySelector('#form-lancamento');
const lancamentos = [];
let emEdicao = null;
const filtroMes = document.querySelector('#filtro-mes')

const lista = document.querySelector('#lista-lancamentos');

const moeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
});

const saldoElemento = document.querySelector('#saldo');

const ordenarCheck = document.querySelector('#ordenar-prioridade');
const pesos = {alta: 1, media: 2, baixa: 3};

function peso(lancamento) {
    return lancamento.tipo === 'despesa' ? pesos[lancamento.prioridade] : 4;
}

ordenarCheck.addEventListener('change', mostrarLancamentos);

function mostrarSaldo() {
    const saldo = lancamentos.reduce((total, lancamento) => {
        if (lancamento.tipo === 'receita') {
            return total + lancamento.valor;
        }
        return total - lancamento.valor;
    }, 0);

    saldoElemento.textContent = moeda.format(saldo);
}

function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

function excluirLancamento(lancamento) {
    const indice = lancamentos.indexOf(lancamento);
    lancamentos.splice(indice, 1);
    mostrarLancamentos();
    mostrarSaldo();
}

const resumo = document.querySelector('#resumo-categorias');

function mostrarResumo(itens) {
    const totais = {};

    itens 
        .filter((item) => item.tipo === 'despesa')
        .forEach((item) => {
            totais[item.categoria] = (totais[item.categoria] || 0) + item.valor;
        });

    resumo.innerHTML = '';

    Object.entries(totais).forEach(([categoria, total]) => {
        const nome = categorias.despesa.find(([valor]) => valor === categoria)[1];
        const linha = document.createElement('li');
        linha.textContent = `${nome}: ${moeda.format(total)}`;
        resumo.appendChild(linha);
    })
}

function editarLancamento(lancamento) {
    emEdicao = lancamento;

    document.querySelector('#descricao').value = lancamento.descricao;
    document.querySelector('#valor').value = lancamento.valor;
    document.querySelector('#data').value = lancamento.data;
    document.querySelector('#tipo').value = lancamento.tipo;
    atualizarCategorias();
    document.querySelector('#categoria').value = lancamento.categoria;
    document.querySelector('#conta').value = lancamento.conta;
    document.querySelector('#prioridade').value = lancamento.prioridade;
}

function mostrarLancamentos() {
    lista.innerHTML = '';

    const filtrados = lancamentos.filter((lancamento) =>
        lancamento.data.startsWith(filtroMes.value)

    );

    if (ordenarCheck.checked) {
        filtrados.sort((a,b) => peso(a) - peso(b));
    }

    filtrados.forEach((lancamento) => {

        const item = document.createElement('li');
        item.textContent = `${formatarData(lancamento.data)} - ${lancamento.descricao}: ${moeda.format(lancamento.valor)}`;

        const botaoEditar = document.createElement('button');
        botaoEditar.textContent = 'Editar';
        botaoEditar.addEventListener('click', () => editarLancamento(lancamento));
        item.appendChild(botaoEditar);
        
        const botao = document.createElement('button');
        botao.textContent = 'Excluir';
        botao.addEventListener('click', () => excluirLancamento(lancamento));
        item.appendChild(botao);
        lista.appendChild(item);
    });

    mostrarResumo(filtrados);
}

filtroMes.addEventListener('change', mostrarLancamentos);

const categorias = {
    receita: [['salario', 'Salário'], ['renda-extra', 'Renda extra'], ['investimentos', 'Investimentos'], ['outros', 'Outros']],
    despesa: [['alimentacao', 'Alimentação'], ['transporte', 'Transporte'], ['contas', 'Contas'], ['outros', 'Outros']],
};

const tipoSelect = document.querySelector('#tipo');
const categoriaSelect = document.querySelector('#categoria');

function atualizarCategorias() {
    categoriaSelect.innerHTML = '<option value="">Selecione</option>';
    const opcoes = categorias[tipoSelect.value] || [];

    opcoes.forEach(([valor, texto]) => {
        categoriaSelect.add(new Option(texto, valor));
    });
}

tipoSelect.addEventListener('change', atualizarCategorias);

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

    if (emEdicao) {
        Object.assign(emEdicao, lancamento);
        emEdicao = null;
    } else {
        lancamentos.push(lancamento);
    }
    mostrarLancamentos();
    mostrarSaldo();
    formulario.reset();
    atualizarCategorias();
});
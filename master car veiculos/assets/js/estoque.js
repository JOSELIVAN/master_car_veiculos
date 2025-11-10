// Configuração inicial dos filtros
document.addEventListener('DOMContentLoaded', () => {
    // Preencher opções de marca (único, sem repetição)
    const marcas = [...new Set(veiculos.map(v => v.marca))].sort();
    const selectMarca = document.getElementById('marca');
    marcas.forEach(marca => {
        const option = document.createElement('option');
        option.value = marca.toLowerCase();
        option.textContent = marca;
        selectMarca.appendChild(option);
    });

    // Preencher anos
    const anos = [...new Set(veiculos.map(v => v.ano))].sort((a, b) => b - a);
    const selectAnoMin = document.getElementById('ano-min');
    const selectAnoMax = document.getElementById('ano-max');
    
    anos.forEach(ano => {
        const optionMin = document.createElement('option');
        const optionMax = document.createElement('option');
        optionMin.value = ano;
        optionMax.value = ano;
        optionMin.textContent = ano;
        optionMax.textContent = ano;
        selectAnoMin.appendChild(optionMin);
        selectAnoMax.appendChild(optionMax.cloneNode(true));
    });

    // Preencher faixas de preço
    const precos = [
        { valor: 100000, texto: 'R$ 100.000' },
        { valor: 200000, texto: 'R$ 200.000' },
        { valor: 300000, texto: 'R$ 300.000' },
        { valor: 500000, texto: 'R$ 500.000' },
        { valor: 750000, texto: 'R$ 750.000' },
        { valor: 1000000, texto: 'R$ 1.000.000' },
        { valor: 1500000, texto: 'R$ 1.500.000' }
    ];

    const selectPrecoMin = document.getElementById('preco-min');
    const selectPrecoMax = document.getElementById('preco-max');

    precos.forEach(({ valor, texto }) => {
        const optionMin = document.createElement('option');
        const optionMax = document.createElement('option');
        optionMin.value = valor;
        optionMax.value = valor;
        optionMin.textContent = texto;
        optionMax.textContent = texto;
        selectPrecoMin.appendChild(optionMin);
        selectPrecoMax.appendChild(optionMax.cloneNode(true));
    });

    // Event listeners para filtros
    document.querySelector('.btn-buscar').addEventListener('click', aplicarFiltros);
    document.querySelector('.btn-limpar').addEventListener('click', limparFiltros);
    document.getElementById('ordenar').addEventListener('change', aplicarFiltros);

    // Atualizar modelos quando marca for selecionada
    document.getElementById('marca').addEventListener('change', atualizarModelos);

    // Exibir todos os veículos inicialmente
    aplicarFiltros();
});

function atualizarModelos() {
    const marcaSelecionada = document.getElementById('marca').value;
    const selectModelo = document.getElementById('modelo');
    selectModelo.innerHTML = '<option value="">Todos os Modelos</option>';

    if (marcaSelecionada) {
        const modelos = [...new Set(
            veiculos
                .filter(v => v.marca.toLowerCase() === marcaSelecionada)
                .map(v => v.modelo)
        )].sort();

        modelos.forEach(modelo => {
            const option = document.createElement('option');
            option.value = modelo.toLowerCase();
            option.textContent = modelo;
            selectModelo.appendChild(option);
        });
    }
}

function aplicarFiltros() {
    const filtros = {
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        anoMin: document.getElementById('ano-min').value,
        anoMax: document.getElementById('ano-max').value,
        precoMin: document.getElementById('preco-min').value,
        precoMax: document.getElementById('preco-max').value,
        km: document.getElementById('km').value,
        cambio: document.getElementById('cambio').value
    };

    let veiculosFiltrados = veiculos;

    // Aplicar filtros
    if (filtros.marca) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.marca.toLowerCase() === filtros.marca);
    }
    if (filtros.modelo) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.modelo.toLowerCase() === filtros.modelo);
    }
    if (filtros.anoMin) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.ano >= parseInt(filtros.anoMin));
    }
    if (filtros.anoMax) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.ano <= parseInt(filtros.anoMax));
    }
    if (filtros.precoMin) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.preco >= parseInt(filtros.precoMin));
    }
    if (filtros.precoMax) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.preco <= parseInt(filtros.precoMax));
    }
    if (filtros.km) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.km <= parseInt(filtros.km));
    }
    if (filtros.cambio) {
        veiculosFiltrados = veiculosFiltrados.filter(v => 
            v.especificacoes.cambio.toLowerCase().includes(filtros.cambio));
    }

    // Aplicar ordenação
    const ordenacao = document.getElementById('ordenar').value;
    switch (ordenacao) {
        case 'preco-menor':
            veiculosFiltrados.sort((a, b) => a.preco - b.preco);
            break;
        case 'preco-maior':
            veiculosFiltrados.sort((a, b) => b.preco - a.preco);
            break;
        case 'ano-novo':
            veiculosFiltrados.sort((a, b) => b.ano - a.ano);
            break;
        case 'ano-antigo':
            veiculosFiltrados.sort((a, b) => a.ano - b.ano);
            break;
    }

    // Atualizar grid de veículos
    const container = document.getElementById('estoque-grid');
    container.innerHTML = veiculosFiltrados.length > 0 ?
        veiculosFiltrados.map(v => criarCardVeiculo(v)).join('') :
        '<p class="sem-resultados">Nenhum veículo encontrado com os filtros selecionados.</p>';

    // Atualizar contador de resultados
    document.querySelector('.resultados-header h2').textContent = 
        `Veículos Encontrados (${veiculosFiltrados.length})`;
}

function limparFiltros() {
    // Resetar todos os selects para o valor padrão
    const selects = document.querySelectorAll('.filtros-container select');
    selects.forEach(select => select.value = '');

    // Resetar ordenação
    document.getElementById('ordenar').value = 'relevancia';

    // Reexibir todos os veículos
    aplicarFiltros();
}
// Configurações das taxas de juros
const taxasJuros = {
    padrao: {
        nome: 'Taxa Padrão',
        taxa: 1.49 // 1.49% ao mês
    },
    especial: {
        nome: 'Taxa Especial',
        taxa: 1.29 // 1.29% ao mês
    },
    promocional: {
        nome: 'Taxa Promocional',
        taxa: 0.99 // 0.99% ao mês
    }
};

// Variáveis globais
let veiculoSelecionado = null;

// Função para formatar valores monetários
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Função para formatar CPF
function formatarCPF(cpf) {
    return cpf.replace(/\D/g, '')
             .replace(/(\d{3})(\d)/, '$1.$2')
             .replace(/(\d{3})(\d)/, '$1.$2')
             .replace(/(\d{3})(\d{1,2})/, '$1-$2')
             .replace(/(-\d{2})\d+?$/, '$1');
}

// Função para formatar telefone
function formatarTelefone(telefone) {
    return telefone.replace(/\D/g, '')
                  .replace(/(\d{2})(\d)/, '($1) $2')
                  .replace(/(\d{4,5})(\d{4})/, '$1-$2');
}

// Função para calcular o financiamento
function calcularFinanciamento(valorTotal, entrada, prazo, taxaJuros) {
    const valorFinanciado = valorTotal - entrada;
    const taxaMensal = taxaJuros / 100;
    
    // Cálculo da parcela usando a fórmula de amortização
    const parcela = valorFinanciado * (
        (taxaMensal * Math.pow(1 + taxaMensal, prazo)) /
        (Math.pow(1 + taxaMensal, prazo) - 1)
    );

    return {
        valorFinanciado,
        parcela,
        taxaAnual: (Math.pow(1 + taxaMensal, 12) - 1) * 100
    };
}

// Função para atualizar a exibição do veículo selecionado
function atualizarVeiculoSelecionado() {
    const container = document.getElementById('veiculo-info');
    if (veiculoSelecionado) {
        container.innerHTML = `
            <div class="veiculo-card">
                <img src="${veiculoSelecionado.imagens[0]}" alt="${veiculoSelecionado.marca} ${veiculoSelecionado.modelo}">
                <div class="veiculo-info">
                    <h3>${veiculoSelecionado.marca} ${veiculoSelecionado.modelo}</h3>
                    <p>Ano: ${veiculoSelecionado.ano}</p>
                    <p class="preco">Valor: ${formatarMoeda(veiculoSelecionado.preco)}</p>
                </div>
            </div>
        `;

        // Atualizar valor de entrada sugerido (20% do valor do veículo)
        const entradaSugerida = veiculoSelecionado.preco * 0.2;
        document.getElementById('valor-entrada').value = entradaSugerida.toFixed(0);
    }
}

// Função para abrir o modal de seleção de veículo
function abrirModalVeiculos() {
    const modal = document.getElementById('modal-veiculos');
    const grid = document.getElementById('modal-veiculos-grid');
    
    // Limpar e preencher o grid com os veículos
    grid.innerHTML = veiculos.map(veiculo => `
        <div class="veiculo-card" data-id="${veiculo.id}">
            <img src="${veiculo.imagens[0]}" alt="${veiculo.marca} ${veiculo.modelo}">
            <div class="veiculo-info">
                <h3>${veiculo.marca} ${veiculo.modelo}</h3>
                <p>Ano: ${veiculo.ano}</p>
                <p class="preco">${formatarMoeda(veiculo.preco)}</p>
                <button class="btn-selecionar btn-gold">Selecionar</button>
            </div>
        </div>
    `).join('');

    modal.style.display = 'block';

    // Adicionar evento de clique aos botões de seleção
    grid.querySelectorAll('.btn-selecionar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.veiculo-card');
            const id = parseInt(card.dataset.id);
            veiculoSelecionado = veiculos.find(v => v.id === id);
            atualizarVeiculoSelecionado();
            modal.style.display = 'none';
        });
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const btnSelecionarVeiculo = document.getElementById('btn-selecionar-veiculo');
    const formSimulacao = document.getElementById('form-simulacao');
    const modal = document.getElementById('modal-veiculos');
    const closeModal = modal.querySelector('.close-modal');
    const entradaRange = document.getElementById('entrada-percentual');
    const entradaInput = document.getElementById('valor-entrada');
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    const btnRefazer = document.getElementById('btn-refazer');
    const btnProposta = document.getElementById('btn-proposta');

    // Evento do botão de seleção de veículo
    btnSelecionarVeiculo.addEventListener('click', abrirModalVeiculos);

    // Fechar modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Atualizar entrada pelo slider
    entradaRange.addEventListener('input', (e) => {
        if (!veiculoSelecionado) return;
        
        const percentual = parseInt(e.target.value);
        document.getElementById('entrada-percentual-valor').textContent = percentual + '%';
        const entrada = (veiculoSelecionado.preco * percentual) / 100;
        entradaInput.value = entrada.toFixed(0);
    });

    // Atualizar slider pela entrada
    entradaInput.addEventListener('input', (e) => {
        if (!veiculoSelecionado) return;
        
        const entrada = parseInt(e.target.value) || 0;
        const percentual = (entrada / veiculoSelecionado.preco) * 100;
        entradaRange.value = Math.min(90, Math.max(0, percentual));
        document.getElementById('entrada-percentual-valor').textContent = 
            entradaRange.value + '%';
    });

    // Formatar CPF
    cpfInput.addEventListener('input', (e) => {
        e.target.value = formatarCPF(e.target.value);
    });

    // Formatar Telefone
    telefoneInput.addEventListener('input', (e) => {
        e.target.value = formatarTelefone(e.target.value);
    });

    // Submissão do formulário
    formSimulacao.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!veiculoSelecionado) {
            alert('Por favor, selecione um veículo primeiro.');
            return;
        }

        const entrada = parseInt(entradaInput.value) || 0;
        const prazo = parseInt(document.getElementById('prazo').value);
        const tipoTaxa = document.getElementById('tipo-taxa').value;
        const taxa = taxasJuros[tipoTaxa].taxa;

        const resultado = calcularFinanciamento(
            veiculoSelecionado.preco,
            entrada,
            prazo,
            taxa
        );

        // Exibir resultado
        document.getElementById('resultado-valor-veiculo').textContent = 
            formatarMoeda(veiculoSelecionado.preco);
        document.getElementById('resultado-entrada').textContent = 
            formatarMoeda(entrada);
        document.getElementById('resultado-valor-financiado').textContent = 
            formatarMoeda(resultado.valorFinanciado);
        document.getElementById('resultado-taxa').textContent = 
            `${taxa}% a.m. (${resultado.taxaAnual.toFixed(2)}% a.a.)`;
        document.getElementById('resultado-prazo').textContent = 
            `${prazo} meses`;
        document.getElementById('resultado-parcela').textContent = 
            formatarMoeda(resultado.parcela);

        document.getElementById('resultado-simulacao').classList.remove('hidden');
    });

    // Botão Refazer Simulação
    btnRefazer.addEventListener('click', () => {
        document.getElementById('resultado-simulacao').classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Botão Solicitar Proposta
    btnProposta.addEventListener('click', () => {
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        
        // Aqui você pode implementar o envio da proposta para um servidor
        alert(`Proposta enviada com sucesso!\nEntraremos em contato em breve através do telefone ${telefone} ou e-mail ${email}.`);
    });
});
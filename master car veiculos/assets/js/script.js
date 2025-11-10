// Dados de exemplo para os veículos
const veiculos = [
    {
        id: 1,
        marca: 'BMW',
        modelo: 'X6',
        ano: 2024,
        preco: 789000,
        imagens: [
            'https://placeholder.com/400x300',
            'https://placeholder.com/400x300?2',
            'https://placeholder.com/400x300?3'
        ],
        descricao: 'BMW X6 M Sport, motor 3.0, câmbio automático, teto solar',
        especificacoes: {
            motor: '3.0 TwinPower Turbo',
            potencia: '340 cv',
            torque: '45,9 kgfm',
            cambio: 'Automático 8 marchas',
            tracao: 'xDrive (integral)'
        }
    },
    {
        id: 2,
        marca: 'Mercedes',
        modelo: 'GLE 400',
        ano: 2024,
        preco: 699000,
        imagens: [
            'https://placeholder.com/400x300',
            'https://placeholder.com/400x300?2',
            'https://placeholder.com/400x300?3'
        ],
        descricao: 'Mercedes-Benz GLE 400d, motor 3.0 diesel, câmbio 9G-Tronic',
        especificacoes: {
            motor: '3.0 Diesel',
            potencia: '330 cv',
            torque: '71,4 kgfm',
            cambio: '9G-Tronic',
            tracao: '4MATIC (integral)'
        }
    },
    {
        id: 3,
        marca: 'Audi',
        modelo: 'RS e-tron GT',
        ano: 2024,
        preco: 1199000,
        imagens: [
            'https://placeholder.com/400x300',
            'https://placeholder.com/400x300?2',
            'https://placeholder.com/400x300?3'
        ],
        descricao: 'Audi RS e-tron GT, 100% elétrico, 646cv, 0-100km/h em 3.3s',
        especificacoes: {
            motor: 'Elétrico',
            potencia: '646 cv',
            torque: '84,6 kgfm',
            autonomia: '472 km',
            tracao: 'Quattro (integral)'
        }
    }
];

// Função para formatar preço em Real
function formatarPreco(preco) {
    return preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Gerenciar favoritos
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

function toggleFavorito(veiculoId) {
    const index = favoritos.indexOf(veiculoId);
    if (index === -1) {
        favoritos.push(veiculoId);
    } else {
        favoritos.splice(index, 1);
    }
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    atualizarFavoritos();
    return favoritos.includes(veiculoId);
}

function atualizarFavoritos() {
    const favoritosContainer = document.querySelector('.favoritos-grid');
    if (!favoritosContainer) return;

    const veiculosFavoritos = veiculos.filter(v => favoritos.includes(v.id));
    favoritosContainer.innerHTML = veiculosFavoritos.length ? 
        veiculosFavoritos.map(v => criarCardVeiculo(v, true)).join('') :
        '<p class="sem-favoritos">Você ainda não tem veículos favoritos.</p>';
}

// Galeria de imagens
let galeriaAtual = {
    veiculoId: null,
    imagemIndex: 0
};

function abrirGaleria(veiculoId, imagemIndex = 0) {
    const veiculo = veiculos.find(v => v.id === veiculoId);
    if (!veiculo) return;

    galeriaAtual = { veiculoId, imagemIndex };
    const modal = document.getElementById('galeria-modal');
    const imagem = document.getElementById('galeria-imagem-atual');
    
    imagem.src = veiculo.imagens[imagemIndex];
    modal.style.display = 'block';
}

function navegarGaleria(direcao) {
    const veiculo = veiculos.find(v => v.id === galeriaAtual.veiculoId);
    if (!veiculo) return;

    galeriaAtual.imagemIndex += direcao;
    if (galeriaAtual.imagemIndex >= veiculo.imagens.length) galeriaAtual.imagemIndex = 0;
    if (galeriaAtual.imagemIndex < 0) galeriaAtual.imagemIndex = veiculo.imagens.length - 1;

    document.getElementById('galeria-imagem-atual').src = veiculo.imagens[galeriaAtual.imagemIndex];
}

// Função para criar card de veículo
function criarCardVeiculo(veiculo, isFavorito = false) {
    const isFav = favoritos.includes(veiculo.id);
    return `
        <div class="veiculo-card">
            <button class="btn-favorito" onclick="toggleFavorito(${veiculo.id})">
                <i class="fas fa-heart ${isFav ? 'favorito' : ''}"></i>
            </button>
            <img src="${veiculo.imagens[0]}" alt="${veiculo.marca} ${veiculo.modelo}" 
                 onclick="abrirGaleria(${veiculo.id})">
            <div class="veiculo-info">
                <h3>${veiculo.marca} ${veiculo.modelo}</h3>
                <p>${veiculo.ano}</p>
                <p class="preco">${formatarPreco(veiculo.preco)}</p>
                <p class="descricao">${veiculo.descricao}</p>
                <div class="especificacoes">
                    <h4>Especificações:</h4>
                    <ul>
                        ${Object.entries(veiculo.especificacoes)
                            .map(([chave, valor]) => `<li><strong>${chave}:</strong> ${valor}</li>`)
                            .join('')}
                    </ul>
                </div>
                <button class="btn-interesse" onclick="abrirChat(${veiculo.id})">Tenho Interesse</button>
            </div>
        </div>
    `;
}

// Função para exibir os veículos
function exibirVeiculos(veiculosFiltrados = veiculos) {
    const container = document.querySelector('.veiculos-grid');
    container.innerHTML = veiculosFiltrados
        .map(veiculo => criarCardVeiculo(veiculo))
        .join('');
}

// Função para filtrar veículos
function filtrarVeiculos() {
    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const ano = document.getElementById('ano').value;
    const preco = document.getElementById('preco').value;

    let veiculosFiltrados = veiculos;

    if (marca) {
        veiculosFiltrados = veiculosFiltrados.filter(v => v.marca.toLowerCase() === marca.toLowerCase());
    }
    if (modelo) {
        veiculosFiltrados = veiculosFiltrados.filter(v => v.modelo.toLowerCase() === modelo.toLowerCase());
    }
    if (ano) {
        veiculosFiltrados = veiculosFiltrados.filter(v => v.ano === parseInt(ano));
    }
    if (preco) {
        veiculosFiltrados = veiculosFiltrados.filter(v => v.preco <= parseInt(preco));
    }

    exibirVeiculos(veiculosFiltrados);
}

// Adicionar estilos para os cards de veículos
const style = document.createElement('style');
style.textContent = `
    .veiculo-card {
        background-color: var(--color-secondary);
        border-radius: 8px;
        overflow: hidden;
        transition: transform 0.3s ease;
        box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
    }

    .veiculo-card:hover {
        transform: translateY(-5px);
    }

    .veiculo-card img {
        width: 100%;
        height: 200px;
        object-fit: cover;
    }

    .veiculo-info {
        padding: 1.5rem;
    }

    .veiculo-info h3 {
        color: var(--color-gold);
        margin-bottom: 0.5rem;
    }

    .veiculo-info .preco {
        font-size: 1.5rem;
        color: var(--color-gold-light);
        margin: 1rem 0;
        font-weight: bold;
    }

    .veiculo-info .descricao {
        color: #ccc;
        margin-bottom: 1rem;
    }

    .btn-interesse {
        background-color: var(--color-gold);
        color: var(--color-primary);
        border: none;
        padding: 0.8rem 1.5rem;
        border-radius: 4px;
        cursor: pointer;
        font-weight: bold;
        width: 100%;
        transition: background-color 0.3s ease;
    }

    .btn-interesse:hover {
        background-color: var(--color-gold-light);
    }
`;
document.head.appendChild(style);

// Chat
let chatAtivo = false;
let veiculoSelecionado = null;

function abrirChat(veiculoId) {
    veiculoSelecionado = veiculos.find(v => v.id === veiculoId);
    const chatWidget = document.getElementById('chat-widget');
    chatWidget.classList.add('active');
    if (!chatAtivo) {
        adicionarMensagemChat('Olá! Em que posso ajudar?', 'admin');
        chatAtivo = true;
    }
}

function adicionarMensagemChat(mensagem, tipo) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message', `message-${tipo}`);
    messageDiv.textContent = mensagem;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Formulário de Contato
function handleFormSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Aqui você pode implementar o envio do formulário para um servidor
    console.log('Dados do formulário:', data);
    
    // Feedback para o usuário
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    e.target.reset();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar veículos
    exibirVeiculos();
    atualizarFavoritos();

    // Botão de busca
    document.querySelector('.btn-buscar').addEventListener('click', filtrarVeiculos);

    // Chat
    const chatWidget = document.getElementById('chat-widget');
    const chatToggle = document.querySelector('.chat-toggle');
    const chatInput = document.getElementById('chat-message-input');
    const chatSend = document.getElementById('chat-send');

    chatToggle.addEventListener('click', () => {
        chatWidget.classList.toggle('active');
    });

    function enviarMensagemChat() {
        const mensagem = chatInput.value.trim();
        if (mensagem) {
            adicionarMensagemChat(mensagem, 'user');
            chatInput.value = '';

            // Simular resposta do atendente
            setTimeout(() => {
                let resposta = 'Como posso ajudar?';
                if (veiculoSelecionado) {
                    resposta = `Ótimo! Você tem interesse no ${veiculoSelecionado.marca} ${veiculoSelecionado.modelo}. ` +
                              'Um de nossos consultores entrará em contato em breve.';
                }
                adicionarMensagemChat(resposta, 'admin');
            }, 1000);
        }
    }

    chatSend.addEventListener('click', enviarMensagemChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enviarMensagemChat();
    });

    // Galeria
    const modal = document.getElementById('galeria-modal');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.galeria-nav.prev');
    const nextBtn = document.querySelector('.galeria-nav.next');

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    prevBtn.addEventListener('click', () => navegarGaleria(-1));
    nextBtn.addEventListener('click', () => navegarGaleria(1));

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Formulário de contato
    document.getElementById('form-contato').addEventListener('submit', handleFormSubmit);
});
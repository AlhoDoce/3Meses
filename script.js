// --- 1. Lógica do Contador de Tempo ---

// DATA DE INÍCIO DO NAMORO: 25 de Outubro de 2025
// Lembre-se: Mês 9 representa Outubro no JavaScript (0 = Jan, 1 = Fev, ... 9 = Out)
const startDate = new Date(2025, 9, 25); 

function updateTimer() {
    // Pega a data e hora exata do momento atual (AGORA)
    const now = new Date(); 
    
    // Diferença em milissegundos entre agora e o início do namoro
    const difference = now - startDate;
    
    // Se a data atual for anterior ao namoro (proteção contra erros), zera tudo
    if (difference < 0) {
        document.getElementById('timer').innerHTML = "O amor está chegando...";
        return;
    }

    // Cálculos matemáticos para converter milissegundos em dias, horas, etc.
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Ajuste visual para separar "Meses" e "Dias restantes"
    // Nota: Essa é uma aproximação (considerando mês médio de 30 dias)
    const months = Math.floor(days / 30.44); // Usamos 30.44 para média mais precisa
    const remainingDays = Math.floor(days % 30.44);

    const timerElement = document.getElementById('timer');
    timerElement.innerHTML = `
        ${months} meses, ${remainingDays} dias, <br>
        ${hours} horas, ${minutes} minutos e ${seconds} segundos
    `;
}

// Atualiza o contador a cada 1 segundo (1000 milissegundos)
setInterval(updateTimer, 1000);


// --- 2. Animação de Partículas (Corações Flutuantes) ---

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Tamanho aleatório
    const size = Math.random() * 20 + 10 + 'px';
    particle.style.width = size;
    particle.style.height = size;
    
    // Posição horizontal aleatória (0 a 100% da largura da tela)
    particle.style.left = Math.random() * 100 + 'vw';
    
    // Duração da animação aleatória
    particle.style.animationDuration = Math.random() * 5 + 5 + 's';
    
    // Define se é coração ou nuvem
    particle.style.backgroundColor = 'transparent';
    particle.innerHTML = Math.random() > 0.5 ? '❤️' : '☁️'; 
    particle.style.fontSize = Math.random() * 20 + 10 + 'px';
    particle.style.opacity = 0.6;
    
    document.getElementById('particles-container').appendChild(particle);
    
    // Remove a partícula depois de 10 segundos para não travar o site
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Cria uma nova partícula a cada meio segundo
setInterval(createParticle, 500);
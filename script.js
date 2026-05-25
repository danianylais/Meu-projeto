// ========== SOM DE CLIQUE USANDO WEB AUDIO API ==========
// Cria um beep agradável sempre que o usuário clicar em botões
function playClickSound() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = 'sine';           // tom suave
  oscillator.frequency.value = 800;   // Hz
  gainNode.gain.value = 0.1;          // volume baixo

  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  oscillator.stop(audioCtx.currentTime + 0.2);
}

// Adiciona som a todos os botões
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', playClickSound);
});

// ========== SEÇÃO: DESCUBRA SEU ESTILO ==========
const btnDescobrir = document.getElementById('btnDescobrir');
btnDescobrir.addEventListener('click', () => {
  const cenario = document.getElementById('cenario').value;
  const emocao = document.getElementById('emocao').value;
  const idade = parseInt(document.getElementById('idade').value);

  if (!cenario || !emocao || isNaN(idade)) {
    document.getElementById('resultadoRecomendacao').innerText =
      '⚠️ Preencha todos os campos, incluindo sua idade!';
    return;
  }

  // Mapeamento simples: combinação de cenário + sentimento + idade define o filme
  let filme = '';

  if (cenario === 'acao' || emocao === 'adrenalina') {
    if (idade < 14) filme = 'Homem de Ferro';
    else filme = 'Capitão América 2: Soldado Invernal';
  } else if (cenario === 'romance' || emocao === 'amor') {
    if (idade < 16) filme = 'Diário de uma Princesa 1';
    else filme = 'Orgulho e Preconceito (2005)';
  } else if (cenario === 'comedia' || emocao === 'risos') {
    if (idade < 13) filme = 'Shrek';
    else filme = 'As Patricinhas de Beverly Hills';
  } else if (cenario === 'drama' || emocao === 'reflexao') {
    if (idade < 16) filme = 'Histórias Cruzadas';
    else filme = 'Até o Último Homem';
  } else if (cenario === 'ficcao' || emocao === 'surpresa') {
    if (idade < 14) filme = 'Homem Aranha: Sem volta para casa';
    else filme = 'Thunderbolts*';
  } else {
    filme = 'Miss Simpatia'; // padrão divertido
  }

  document.getElementById('resultadoRecomendacao').innerHTML =
    `🎬 O filme perfeito para você é: <strong>${filme}</strong>!`;
});

// ========== QUIZ ==========
const btnQuiz = document.getElementById('btnQuiz');
btnQuiz.addEventListener('click', () => {
  const respostas = {
    q1: 'b', // 1895
    q2: 'b', // O Cantor de Jazz
    q3: 'b', // Pixar
    q4: 'b', // Spielberg
    q5: 'a'  // Nouvelle Vague
  };

  let acertos = 0;
  for (let i = 1; i <= 5; i++) {
    const selecionada = document.querySelector(`input[name="q${i}"]:checked`);
    if (selecionada && selecionada.value === respostas[`q${i}`]) {
      acertos++;
    }
  }

  const divQuiz = document.getElementById('resultadoQuiz');
  if (acertos === 5) {
    divQuiz.innerHTML = '🏆 Parabéns! Você acertou todas! Você é um(a) cinéfilo(a) de carteirinha!';
  } else if (acertos >= 3) {
    divQuiz.innerHTML = `🎥 Muito bem! Você acertou ${acertos} de 5. Continue explorando o mundo do cinema!`;
  } else {
    divQuiz.innerHTML = `🍿 Você fez ${acertos} pontos. Que tal revisar as seções de história? A diversão está em aprender!`;
  }
});

// ========== FEEDBACK / FORMULÁRIOS ==========
// Inscrição no site
document.getElementById('btnInscrever').addEventListener('click', () => {
  const email = document.getElementById('emailInscricao').value;
  document.getElementById('msgInscricao').innerText =
    email ? '✅ Inscrição realizada (simulação)!' : '❌ Digite um e-mail.';
});

// Assinar jornal
document.getElementById('btnJornal').addEventListener('click', () => {
  const email = document.getElementById('emailJornal').value;
  document.getElementById('msgJornal').innerText =
    email ? '📬 Jornal assinado (simulação)!' : '❌ Informe um e-mail.';
});

// Comentário
document.getElementById('btnComentar').addEventListener('click', () => {
  const texto = document.getElementById('comentario').value;
  document.getElementById('msgComentario').innerText =
    texto.trim() ? '💬 Comentário enviado (simulação)!' : '❌ Escreva algo antes de enviar.';
});

// ========== NOTA COM EMOJIS ==========
const emojis = document.querySelectorAll('.emoji-rating span');
const notaEscolhida = document.getElementById('notaEscolhida');

emojis.forEach(emoji => {
  emoji.addEventListener('click', () => {
    // Remove seleção anterior
    emojis.forEach(e => e.classList.remove('selecionado'));
    emoji.classList.add('selecionado');
    const nota = emoji.getAttribute('data-nota');
    notaEscolhida.innerHTML = `Sua nota: ${nota} ${emoji.textContent}`;
    playClickSound(); // som extra
  });
});
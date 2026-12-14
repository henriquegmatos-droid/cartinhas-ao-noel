const lettersContainer = document.querySelector('#letters');
const loading = document.querySelector('#loading');

function createSnow(amount = 14) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let index = 0; index < amount; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.width = `${3 + Math.random() * 4}px`;
    flake.style.height = flake.style.width;
    flake.style.opacity = String(.25 + Math.random() * .45);
    flake.style.setProperty('--drift', `${-70 + Math.random() * 140}px`);
    flake.style.animationDuration = `${6 + Math.random() * 7}s`;
    flake.style.animationDelay = `${Math.random() * -8}s`;
    document.body.append(flake);
  }
}

async function loadLetters() {
  let letters = [];

  try {
    if (window.location.protocol !== 'file:') {
      try {
        const response = await fetch(new URL('listar.php', window.location.href), {
          headers: { Accept: 'application/json' }
        });
        const rawResponse = await response.text();
        const result = JSON.parse(rawResponse);

        if (!response.ok) {
          throw new Error(result.message || 'Não foi possível carregar as cartas.');
        }

        letters = result.data || [];
      } catch (error) {
        if (error instanceof SyntaxError || error.message === 'Failed to fetch') {
          letters = ChristmasLetters.getAll();
        } else {
          throw error;
        }
      }
    } else {
      letters = ChristmasLetters.getAll();
    }
  } catch (error) {
    loading.textContent = error.message;
    return;
  }

  loading.remove();

  if (letters.length === 0) {
    lettersContainer.innerHTML = '<p class="empty-state">Nenhuma carta foi enviada ainda.</p>';
    return;
  }

  lettersContainer.innerHTML = letters.map((letter, index) => `
    <article class="letter-card" style="animation-delay: ${Math.min(index * 70, 560)}ms">
      <div class="letter-card-header">
        <h2>${escapeHtml(letter.nome)}</h2>
        <span class="age">${escapeHtml(String(letter.idade))} anos</span>
      </div>
      <p>${escapeHtml(letter.mensagem)}</p>
      <div class="letter-location">${escapeHtml(letter.cidade)} - ${escapeHtml(letter.estado)}</div>
    </article>
  `).join('');
}

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value;
  return element.innerHTML;
}

createSnow();
loadLetters();

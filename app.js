const form = document.querySelector('#letterForm');
const mensagem = document.querySelector('#mensagem');
const charCount = document.querySelector('#charCount');
const formMessage = document.querySelector('#formMessage');
const submitButton = form.querySelector('button[type="submit"]');

mensagem.addEventListener('input', () => {
  charCount.textContent = mensagem.value.length;
});

function createSnow(amount = 22) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let index = 0; index < amount; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.width = `${3 + Math.random() * 4}px`;
    flake.style.height = flake.style.width;
    flake.style.opacity = String(.35 + Math.random() * .55);
    flake.style.setProperty('--drift', `${-70 + Math.random() * 140}px`);
    flake.style.animationDuration = `${5 + Math.random() * 7}s`;
    flake.style.animationDelay = `${Math.random() * -8}s`;
    document.body.append(flake);
  }
}

function celebrate() {
  for (let index = 0; index < 30; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = '50vw';
    flake.style.top = '72vh';
    flake.style.width = `${4 + Math.random() * 5}px`;
    flake.style.height = flake.style.width;
    flake.style.setProperty('--drift', `${-220 + Math.random() * 440}px`);
    flake.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;
    document.body.append(flake);
    setTimeout(() => flake.remove(), 3500);
  }
}

createSnow();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formMessage.textContent = '';
  formMessage.className = 'form-message';

  if (!form.checkValidity()) {
    form.reportValidity();
    formMessage.textContent = 'Preencha todos os campos antes de enviar.';
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector('span:first-child').textContent = 'Enviando ao Polo Norte...';

  try {
    let savedOnServer = false;

    if (window.location.protocol !== 'file:') {
      try {
        const response = await fetch(new URL('cadastrar.php', window.location.href), {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        const rawResponse = await response.text();

        try {
          const result = JSON.parse(rawResponse);

          if (!response.ok) {
            throw new Error(result.message || 'Não foi possível enviar a cartinha.');
          }

          savedOnServer = true;
        } catch (error) {
          if (error instanceof SyntaxError) {
            throw new Error('STATIC_FALLBACK');
          }
          throw error;
        }
      } catch (error) {
        if (error.message === 'STATIC_FALLBACK' || error.message === 'Failed to fetch') {
          throw new Error('STATIC_FALLBACK');
        }
        throw error;
      }
    }

    if (!savedOnServer) {
      const values = Object.fromEntries(new FormData(form).entries());
      ChristmasLetters.save(values);
    }

    form.reset();
    charCount.textContent = '0';
    formMessage.className = 'form-message success';
    formMessage.textContent = 'Sua cartinha foi enviada ao Papai Noel!';
    celebrate();
  } catch (error) {
    if (error.message === 'STATIC_FALLBACK') {
      const values = Object.fromEntries(new FormData(form).entries());
      ChristmasLetters.save(values);
      form.reset();
      charCount.textContent = '0';
      formMessage.className = 'form-message success';
      formMessage.textContent = 'Sua cartinha foi enviada ao Papai Noel!';
      celebrate();
    } else {
      formMessage.textContent = error.message;
    }
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector('span:first-child').textContent = 'Enviar ao Papai Noel';
  }
});

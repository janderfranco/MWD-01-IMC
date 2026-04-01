const form = document.getElementById('imc-form');
const resultado = document.getElementById('resultado');
const imcValor = document.getElementById('imc-valor');
const imcClassificacao = document.getElementById('imc-classificacao');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const peso = Number(document.getElementById('peso').value);
  const alturaInput = document.getElementById('altura').value.trim();
  let altura = Number(alturaInput.replace(',', '.'));

  if (!Number.isFinite(altura) || altura <= 0) {
    throw new Error('Digite uma altura válida.');
  }

  if (altura > 3) {
    altura = altura / 100;
  }

  try {
    const response = await fetch('/api/imc', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ peso, altura }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro ao calcular o IMC.');
    }

    const data = await response.json();
    imcValor.textContent = data.imc.toFixed(2).replace('.', ',');
    imcClassificacao.textContent = data.classificacao;
    resultado.classList.remove('hidden');
  } catch (error) {
    alert(error.message);
  }
});

const btnSaudar = document.getElementById('btn-saudar');
const area = document.getElementById('area');

function saudar() {
    const nome = prompt('Qual é o seu nome?');

    if (!nome) {
        alert('Operação cancelada.');
        return;
    }

    const nomeLimpo = nome.trim();

    if (!nomeLimpo) {
        alert('Por favor, digite um nome válido.');
        return;
    }

    area.textContent = `Bem-vindo, ${nomeLimpo}!`;

    document.getElementById('btn-sair')?.remove();

    const btnSair = document.createElement('button');
    btnSair.id = 'btn-sair';
    btnSair.textContent = 'Sair';

    btnSair.addEventListener('click', () => {
        alert('Até mais!');
        area.textContent =  'Você saiu!';
        btnSair.remove();
    });

    area.appendChild(btnSair);
}

btnSaudar.addEventListener('click', saudar);
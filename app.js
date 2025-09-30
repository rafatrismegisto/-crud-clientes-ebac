import { Client, ClientService } from './classes.js';
import { validarEmail, validarNome } from './utils.js';

const apiBase = 'SUA_URL_DA_API'; // Troque pela sua URL da API
const service = new ClientService(apiBase);

const form = document.getElementById('client-form');
const list = document.getElementById('client-list');
const message = document.getElementById('message');

function mostrarMensagem(texto, tipo = 'erro') {
  message.textContent = texto;
  message.style.color = tipo === 'erro' ? 'var(--error)' : 'var(--accent1)';
  setTimeout(() => { message.textContent = ''; }, 2500);
}

async function atualizarLista() {
  try {
    const clientes = await service.getAll();
    list.innerHTML = '';
    clientes.map(cliente => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${cliente.name} (${cliente.email})</span>
        <button data-id="${cliente.id}">Excluir</button>`;
      list.appendChild(li);
    });
  } catch (err) {
    mostrarMensagem(err.message);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  if (!validarNome(nome) || !validarEmail(email)) {
    mostrarMensagem('Preencha os campos corretamente!');
    return;
  }

  try {
    await service.create(new Client(nome, email));
    form.reset();
    mostrarMensagem('Cliente adicionado!', 'sucesso');
    atualizarLista();
  } catch (err) {
    mostrarMensagem(err.message);
  }
});

list.addEventListener('click', async (e) => {
  if (e.target.tagName === 'BUTTON') {
    try {
      await service.delete(e.target.dataset.id);
      mostrarMensagem('Cliente removido!', 'sucesso');
      atualizarLista();
    } catch (err) {
      mostrarMensagem(err.message);
    }
  }
});

atualizarLista();



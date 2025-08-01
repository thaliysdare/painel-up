class Painel {
  #container;
  #selector;
  #config;

  constructor(selector, config) {
    this.#selector = selector;
    this.#config = config;
    this.#container = document.querySelector(this.#selector);

    if (!this.#container) {
      console.error("Seletor não encontrado:", this.#selector);
      return;
    }

    this.#recuperarDados();
  }

  reload() {
    this.#recuperarDados();
  }

  destroy() {
    this.#container.innerHTML = '';
  }

  #exibirCarregando = () => {
    this.#container.innerHTML = `
    <div class="spinner-grow spinner-grow-sm text-dark" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
    `;
  };

  #exibirErro = () => {
    this.#container.innerHTML = `
    <span>
      <i class="bi bi-x-circle-fill"></i> Erro ao carregar dados
    </span>
    `;
  };

  #criar = (item, i) => {
    const idCorpo = `corpo_${i}`;
    return `
    <div class="card text-bg-${item.tipo || "warning"} mb-1">
      <div class="card-header d-flex justify-content-between align-items-center"
          data-bs-toggle="collapse"
          data-bs-target="#${idCorpo}"
          role="button"
          tabindex="0">
          <h6 class="mb-0">
            ${item.icone ? `<i class="${item.icone} me-2"></i>` : ""}
            ${item.titulo}
          </h6>
          <i class="bi bi-chevron-down toggle-icon" data-target="${idCorpo}"></i>
      </div>
      <div class="collapse" id="${idCorpo}" data-bs-parent="${this.#selector}">
        <div class="card-body">
          ${item.mensagemHtml ? item.mensagemHtml : item.mensagem || "Sem mensagem"}
        </div>
      </div>
    </div>
    `;
  };

  #criarClick = (index) => {
    const idCorpo = `corpo_${index}`;
    const collapseEl = document.getElementById(idCorpo);
    const iconEl = this.#container.querySelector(`.toggle-icon[data-target="${idCorpo}"]`);

    if (collapseEl && iconEl) {
      collapseEl.addEventListener('show.bs.collapse', () => {
        iconEl.classList.remove('bi-chevron-down');
        iconEl.classList.add('bi-chevron-up');
      });

      collapseEl.addEventListener('hide.bs.collapse', () => {
        iconEl.classList.remove('bi-chevron-up');
        iconEl.classList.add('bi-chevron-down');
      });
    }
  };

  #exibir = (dados) => {
    this.#container.innerHTML = dados.map((item, i) => this.#criar(item, i)).join('');
    dados.forEach((_, i) => {
      this.#criarClick(i);
    });
  };

  #recuperarDados = () => {
    this.#exibirCarregando();
    fetch(this.#config.url)
      .then(res => res.json())
      .then(dados => this.#exibir(dados))
      .catch((e) => {
        console.error("Erro ao buscar dados:", this.#config.url, e);
        this.#exibirErro();
      });
  };
}
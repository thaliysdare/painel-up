# Painel Up 📊

Um painel dinâmico e responsivo para exibir informações em cards expansíveis, desenvolvido com JavaScript vanilla e Bootstrap.

## 🚀 Funcionalidades

- **Cards dinâmicos**: Carrega dados de um arquivo JSON
- **Interface responsiva**: Desenvolvido com Bootstrap 5.3.3
- **Cards expansíveis**: Clique para expandir/recolher conteúdo
- **Estados visuais**: Loading, erro e sucesso
- **Ícones personalizáveis**: Suporte a Bootstrap Icons
- **Tipos de alerta**: Warning, success, info, etc.

## 📋 Como usar

1. Clone o repositório:
```bash
git clone https://github.com/thaliysdare/painel-up.git
cd painel-up
```

2. Abra o arquivo `index.html` em seu navegador

3. Personalize os dados editando o arquivo `dados.json`

## 🔧 Configuração

### Estrutura dos dados (dados.json)
```json
[
  {
    "titulo": "Título do card",
    "mensagemHtml": "Conteúdo HTML do card",
    "icone": "bi bi-icon-name",
    "tipo": "warning|success|info|danger"
  }
]
```

### Inicialização
```javascript
window.painel = new Painel('#painelContainer', { url: 'dados.json' });
```

## 📁 Estrutura do projeto

```
painel-up/
├── index.html          # Página principal
├── painel-up.js        # Classe JavaScript principal
├── dados.json          # Dados dos painéis
└── README.md           # Documentação
```

## 🎨 Personalização

- **Tipos de card**: `warning`, `success`, `info`, `danger`, `primary`, `secondary`
- **Ícones**: Use qualquer ícone do [Bootstrap Icons](https://icons.getbootstrap.com/)
- **Conteúdo**: Suporte completo a HTML no campo `mensagemHtml`

## 🛠️ Tecnologias

- HTML5
- CSS3 (Bootstrap 5.3.3)
- JavaScript ES6+ (Classes, Private Methods)
- Bootstrap Icons

## 🌐 Demo

Abra o `index.html` em seu navegador para ver o projeto funcionando!

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request
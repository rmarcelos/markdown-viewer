# 📋 Índice Completo da Extensão

## 🗂️ Estrutura de Arquivos

```
markdown-reader-extension/
├── 📄 Documentação Principal
│   ├── README.md                    # Guide completo de uso
│   ├── QUICKSTART.md                # Comece em 2 minutos ⚡
│   ├── EXAMPLE.md                   # Arquivo de teste com exemplos
│   ├── DEVELOPMENT.md               # Guia para desenvolvedores
│   ├── TROUBLESHOOTING.md           # Soluções de problemas
│   ├── ICONS.md                     # Como gerar/configurar ícones
│   └── INDEX.md                     # Este arquivo
│
├── 🔧 Configuração & Build
│   ├── manifest.json                # Configuração da extensão (Manifest V3)
│   ├── package.json                 # Dependências Node.js
│   ├── generate-icons.js            # Script para gerar ícones
│   ├── .gitignore                   # Arquivos ignorados no Git
│   └── .vscode-settings.json        # Configuração do VSCode
│
├── 💻 Código Principal
│   ├── index.html                   # Interface da extensão
│   ├── styles.css                   # Estilos CSS (com dark mode)
│   ├── main.js                      # Lógica principal (orquestrador)
│   ├── file-manager.js              # Gerenciamento de arquivos
│   └── markdown-renderer.js         # Renderização de Markdown
│
├── 🖼️ Imagens & Recursos
│   ├── images/
│   │   └── icon-128.svg             # Ícone SVG (para converter)
│   └── (icon-16.png, icon-48.png, icon-128.png - a gerar)
│
└── 📚 Documentação de Suporte
    └── (Vários arquivos .md acima)
```

## 📖 Guias de Leitura

### 👤 Para Usuários
1. **Começar rápido**: Leia `QUICKSTART.md` (2-5 min)
2. **Usar extensão**: Leia `README.md` (10 min)
3. **Testar**: Use `EXAMPLE.md`
4. **Problemas**: Veja `TROUBLESHOOTING.md`

### 👨‍💻 Para Desenvolvedores
1. **Setup inicial**: `QUICKSTART.md` (instalar no Chrome)
2. **Entender código**: `DEVELOPMENT.md` (arquitetura, fluxos)
3. **Adicionar features**: Ver exemplos em `DEVELOPMENT.md`
4. **Debug**: `TROUBLESHOOTING.md` + console du navigador
5. **Ícones**: `ICONS.md` (se quiser customizar)

### 🔨 Para Contribuidores
1. Leia `DEVELOPMENT.md` completamente
2. Entenda a arquitetura em `DEVELOPMENT.md`
3. Siga as convenções descritas
4. Faça fork, branch, commit, e abra PR

---

## 🎯 Começar Agora

### ⚡ Instalação (1 minuto)
```bash
# 1. Clone a pasta
cd markdown-reader-extension

# 2. Abra o Chrome
chrome://extensions/

# 3. Ative "Developer mode"
# 4. "Load unpacked"
# 5. Selecione esta pasta
```

### 📝 Teste (2 minutos)
```bash
# Clique no ícone → Abrir Arquivo → Selecione EXAMPLE.md
```

### 🎨 Customize (opcional)
```bash
# Gerar ícones
npm install sharp
node generate-icons.js
```

---

## 🧩 Componentes Principais

| Arquivo | Tamanho | Responsabilidade |
|---------|---------|-----------------|
| `main.js` | ~300 linhas | Orquestra a app, eventos, UI |
| `file-manager.js` | ~150 linhas | Lê/escreve arquivos |
| `markdown-renderer.js` | ~150 linhas | Converte MD para HTML |
| `styles.css` | ~600 linhas | Toda a apresentação visual |
| `index.html` | ~100 linhas | Estrutura HTML |
| `manifest.json` | ~20 linhas | Config do Chrome |

**Total**: ~1400 linhas de código

---

## 🚀 Próximos Passos

### Muito Básico
- [ ] Leia `QUICKSTART.md`
- [ ] Instale a extensão
- [ ] Teste com `EXAMPLE.md`

### Intermediário
- [ ] Leia `README.md` completo
- [ ] Crie seus próprios arquivos `.md`
- [ ] Use a extensão diariamente

### Avançado
- [ ] Leia `DEVELOPMENT.md`
- [ ] Modifique o código
- [ ] Adicione novas features
- [ ] Contribua no GitHub

---

## 📚 Referências Externas

### Documentação
- [Chrome Extensions Docs](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [File System Access API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API)

### Bibliotecas
- [Marked.js](https://marked.js.org/) - Renderização de Markdown
- [Highlight.js](https://highlightjs.org/) - Syntax highlighting

---

## 🤝 Contribuindo

### Como Contribuir
1. Fork e clone
2. Crie branch: `git checkout -b feature/sua-feature`
3. Faça commit: `git commit -am 'Add feature'`
4. Push: `git push origin feature/sua-feature`
5. Abra Pull Request

### Reportar Bugs
1. Descreva o problema
2. Passos para reproduzir
3. Navegador e versão
4. Screenshot/video

---

## 📞 Suporte

- **Dúvidas de uso**: Veja `README.md` e `TROUBLESHOOTING.md`
- **Erro técnico**: Abra issue no GitHub
- **Sugestão de feature**: Abra issue e descreva sua ideia

---

## 📄 Licença

MIT - Você é livre para usar, modificar e distribuir

---

## 🎉 Status do Projeto

| Feature | Status |
|---------|--------|
| Abrir arquivo | ✅ Funcional |
| Abrir pasta | ✅ Funcional |
| Visualizar MD | ✅ Funcional |
| Editar | ✅ Funcional |
| Salvar | ✅ Funcional |
| Dark mode | ✅ Funcional |
| Undo/Redo | 🔲 Próximo |
| Export PDF | 🔲 Futuro |
| Tema customizável | 🔲 Futuro |

---

**Última atualização**: 2026-04-11

**Versão**: 1.0.0

**Autor**: Seu Nome

---

✨ **Aproveite a extensão!** ✨

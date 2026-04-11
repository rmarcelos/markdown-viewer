# Markdown Reader & Editor

Uma extensão do Chrome (Manifest V3) que funciona como leitor e editor de arquivos Markdown locais.

## 🎯 Funcionalidades

### ✨ Principais
- **Abrir Arquivos**: Selecione arquivo `.md` individual
- **Abrir Pastas**: Selecione uma pasta inteira para explorar todos os arquivos Markdown
- **Sidebar**: Lista todos os arquivos `.md` com destaque do arquivo atual
- **Visualizador**: Renderização de Markdown em tempo real com suporte a:
  - Headings (H1-H6)
  - Listas ordenadas e não-ordenadas
  - Blocos de código com destaque de sintaxe
  - Links, imagens, tabelas
  - Citações, linhas horizontais
- **Modo Edição**: Alterna entre visualização e edição
- **Salvar**: Salva alterações com confirmação
- **Dark Mode**: Tema escuro automático ou manual

### ⌨️ Atalhos de Teclado
- `Ctrl+S` / `Cmd+S`: Salvar arquivo
- `Ctrl+E` / `Cmd+E`: Alternar modo edição
- `Ctrl+D` / `Cmd+D`: Alternar dark mode

## 📋 Requisitos

- Google Chrome 90+
- Suporte a [File System Access API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API)

### Navegadores Compatíveis
- ✅ Chrome 86+
- ✅ Edge 86+
- ❌ Firefox (não suporta File System Access API)
- ❌ Safari (sem suporte completo)

## 🚀 Instalação

### 1. Clone ou baixe a extensão

```bash
git clone <url-do-repositorio>
# ou baixe os arquivos
```

### 2. Carregue a extensão no Chrome

1. Abra o Chrome e vá para `chrome://extensions/`
2. Ative o modo de desenvolvedor (canto superior direito)
3. Clique em "Carregar extensão não empacotada"
4. Selecione a pasta da extensão
5. A extensão aparecerá na sua barra de ferramentas!

### 3. Permissões Necessárias

Quando você abrir um arquivo ou pasta pela primeira vez, o Chrome pode pedir permissão para acessar o File System. Clique em "Permitir" para continuar.

## 📂 Estrutura do Projeto

```
markdown-reader-extension/
├── manifest.json           # Configuração da extensão
├── index.html             # Interface principal
├── styles.css             # Estilos CSS
├── main.js                # Lógica principal
├── file-manager.js        # Gerenciamento de arquivos
├── markdown-renderer.js   # Renderização de Markdown
├── images/
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md             # Este arquivo
```

## 🎨 Uso

### Abrir Arquivo Individual

1. Clique no botão **"📂 Abrir Arquivo"**
2. Selecione um arquivo `.md`
3. A visualização aparecerá no lado direito

### Abrir Pasta Inteira

1. Clique no botão **"📁 Abrir Pasta"**
2. Selecione uma pasta
3. Todos os arquivos `.md` aparecerão na sidebar
4. Clique em qualquer arquivo para ver seu conteúdo

### Editar um Arquivo

1. Clique no botão **"✏️"** (ícone de lápis)
2. O editor aparecerá com o arquivo em modo edição
3. Faça suas alterações
4. Clique em **"💾 Salvar"** para persistir as mudanças

### Dark Mode

A extensão detecta automaticamente a preferência do sistema. Você também pode:
- Pressione `Ctrl+D` / `Cmd+D` para alternar manualmente
- A preferência é salva em localStorage

## 🛠️ APIs Utilizadas

### File System Access API
Permite que o navegador acesse arquivos e pastas locais de forma segura.

```javascript
// Abrir arquivo
const [fileHandle] = await window.showOpenFilePicker();

// Abrir pasta
const dirHandle = await window.showDirectoryPicker();
```

### Marked.js
Biblioteca para renderizar Markdown para HTML.

```javascript
const html = marked.parse(markdownContent);
```

### Highlight.js
Destaque de sintaxe para blocos de código.

## 🔧 Desenvolvimento

### Adicionar Nova Funcionalidade

1. **Novo módulo**: Crie um arquivo `seu-modulo.js`
2. **Importar no HTML**: `<script src="seu-modulo.js"></script>`
3. **Usar no main.js**: Acesse a classe/função do seu módulo

### Exemplo: Adicionar Export para PDF

```javascript
// pdf-exporter.js
class PDFExporter {
    async export(content, filename) {
        // Sua lógica aqui
    }
}
```

### Debug

1. Abra `chrome://extensions/`
2. Localize a extensão
3. Clique em "Detalhes"
4. Clique em "Visualizar erros"

## 📝 Exemplos de Teste

Crie um arquivo `teste.md`:

```markdown
# Teste da Extensão

## Seção 1

Texto com **negrito** e *itálico*.

### Subsection

- Item 1
- Item 2
- Item 3

```javascript
console.log("Olá, Mundo!");
```

> Esta é uma citação

[Link para Google](https://google.com)

| Coluna 1 | Coluna 2 |
|----------|----------|
| Valor 1  | Valor 2  |
```

## ⚠️ Limitações

- Apenas funciona com conexão local (File System Access API)
- Não suporta edição em tempo real de múltiplos arquivos simultaneamente
- File System Access API requer permissão do usuário

## 🚀 Melhorias Futuras

- [ ] Export para PDF
- [ ] Sincronização de scroll (preview + editor)
- [ ] Busca e replace
- [ ] Histórico de alterações
- [ ] Temas personalizáveis
- [ ] Plugins/extensões

## 📄 Licença

MIT

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para fazer fork e enviar pull requests.

## 🐛 Reportar Bugs

Se encontrar um bug, abra uma issue com:
- Descrição do problema
- Passos para reproduzir
- Screenshot/video
- Navegador e versão

## 📞 Suporte

Para perguntas ou sugestões, abra uma issue ou entre em contato.

---

**Desenvolvido com ❤️ para leitura e edição de Markdown**

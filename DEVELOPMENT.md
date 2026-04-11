# 🛠️ Guia de Desenvolvimento

## Visão Geral da Arquitetura

```
┌─────────────────────────────────────────┐
│         manifest.json                    │
│  (Configuração da Extensão)             │
└─────────────────┬───────────────────────┘
                  │
        ┌─────────┴──────────┐
        │                    │
    ┌───▼───┐          ┌─────▼──┐
    │ index.html      │popup.js │
    │(Interface)      │(Background)│
    └───┬───┘          └─────────┘
        │
    ┌───▼─────────────────────────────┐
    │  styles.css                      │
    │  (Estilos CSS)                   │
    └────┬────────────────────────────┘
         │
    ┌────┴──────────────────────────────────┐
    │       main.js                         │
    │  (Lógica Principal)                   │
    │  Coordena:                            │
    │  - Eventos de UI                      │
    │  - Gerenciamento de estado            │
    │  - Renderização                       │
    └────┬──────────────────────────────────┘
         │
    ┌────┴──────────┬───────────────────┐
    │               │                   │
┌───▼────────────┐  │  ┌────────────────▼───┐
│ file-manager.js│  │  │markdown-renderer.js│
│ (Arquivos)     │  │  │ (Renderização MD)  │
└────────────────┘  │  └────────────────────┘
                    │
                ┌───▼──────┐
                │ marked.js │ (CDN)
                │highlight │
                └──────────┘
```

## Componentes Principais

### 1. **manifest.json**
- Define permissões e configurações da extensão
- Especifica quais scripts são carregados
- Define o ícone e informações da extensão

### 2. **file-manager.js**
Gerencia operações com arquivos:
- `openFile()`: Abre arquivo individual
- `openFolder()`: Abre pasta inteira
- `readFile()`: Lê conteúdo do arquivo
- `saveFile()`: Salva alterações
- `_scanDirectory()`: Recursivamente busca .md

### 3. **markdown-renderer.js**
Renderiza e processa Markdown:
- `render()`: Converte MD para HTML
- `extractTitle()`: Extrai primeiro heading
- `generateTableOfContents()`: Cria TDC
- `_highlightCode()`: Aplica syntax highlighting

### 4. **main.js**
Orquestra a aplicação:
- `MarkdownApp` classe principal
- Gerencia modo edição/visualização
- Trata eventos de UI
- Coordena file-manager e markdown-renderer

### 5. **styles.css**
- Layout de duas colunas (sidebar + editor)
- Temas (light/dark)
- Responsividade
- Estilos de renderização Markdown

### 6. **index.html**
- Estrutura HTML
- Referencia bibliotecas (marked, highlight.js)
- Carrega scripts modulares

## Fluxo de Dados

```
Usuário clica "Abrir Pasta"
    │
    ▼
file-manager.openFolder()
    │ (retorna lista de .md)
    ▼
main.js displayFileList()
    │ (exibe na sidebar)
    ▼
Usuário clica arquivo
    │
    ▼
file-manager.readFile()
    │ (lê conteúdo)
    ▼
main.js selectFile()
    │
    ▼
markdown-renderer.render()
    │ (converte para HTML)
    ▼
DOM atualizado com markdownContent
```

## Eventos Principais

| Evento | Gatilho | Ação |
|--------|---------|------|
| `click #openFileBtn` | Usuário | Abre picker de arquivo |
| `click #openFolderBtn` | Usuário | Abre picker de pasta |
| `click #toggleModeBtn` | Usuário | Alterna edit/view |
| `click .file-item` | Usuário | Seleciona arquivo |
| `input #markdownEditor` | Usuário | Marca como modificado |
| `click #saveBtn` | Usuário | Abre modal de confirmação |

## Testando Localmente

### 1. Preparar Arquivos de Teste

Crie uma pasta com arquivos .md para testar:

```bash
mkdir ~/test-markdown
cd ~/test-markdown

# Crie alguns arquivos
echo "# Teste\n\nOlá!" > readme.md
echo "# Guia\n\n## Seção 1\n\nConteúdo aqui." > guide.md
```

### 2. Carregar Extensão

1. `chrome://extensions/`
2. Dev mode ON
3. "Load unpacked"
4. Selecione esta pasta
5. Clique no ícone da extensão

### 3. Testar Funcionalidades

- [ ] Abrir arquivo individual
- [ ] Abrir pasta com múltiplos .md
- [ ] Navegar entre arquivos
- [ ] Visualizar renderização
- [ ] Entrar em modo edição
- [ ] Fazer alterações
- [ ] Salvar arquivo
- [ ] Dark mode

## Adicionando Novas Funcionalidades

### Exemplo: Contador de Palavras

1. **Crie novo módulo** (`word-counter.js`):
```javascript
class WordCounter {
    count(text) {
        return text.split(/\s+/).filter(w => w.length > 0).length;
    }
}
const wordCounter = new WordCounter();
```

2. **Referencie no HTML**:
```html
<script src="word-counter.js"></script>
```

3. **Use no main.js**:
```javascript
const count = wordCounter.count(this.currentContent);
console.log(`${count} palavras`);
```

## Debugando

### Console de Tamanho Grande

Se o markdown muito grande não renderiza corretamente:
- Checou `marked` está carregando?
- Verificou se há erro JavaScript?
- Veja browser console: F12 → Console

### Arquivo Não Salva

- Verificou se o fileHandle é válido?
- Verificou permissão de escrita?
- Veja detalhes do erro em Extensions page

### Sidebar Vazia

- O picker retornou a pasta?
- Existem arquivos .md?
- Verificou console para erros em `_scanDirectory()`?

## Performance

### Otimizações Recomendadas

1. **Para pastas grandes**:
   - Implemente paginação na lista de arquivos
   - Virtualize a renderização (viewport)

2. **Para arquivos muito grandes**:
   - Implemente lazy loading
   - Divida em seções

3. **Renderização**:
   - Cache de HTML renderizado
   - Debounce do input do editor

## Estrutura de Commits

```
type(scope): description

feat(editor): add undo/redo functionality
fix(ui): correct sidebar scroll issue
docs(readme): add installation instructions
style(css): improve dark mode colors
refactor(file-manager): simplify async logic
test(renderer): add markdown rendering tests
```

## Releases

### v1.1.0 (Planejado)
- [ ] Undo/Redo no editor
- [ ] Busca em texto
- [ ] Export para PDF

### v1.2.0 (Planejado)
- [ ] Tabbed interface
- [ ] Temas personalizáveis
- [ ] Atalhos customizáveis

## Referências Úteis

- [Chrome Extension Manifest V3](https://developer.chrome.com/docs/extensions/mv3/)
- [File System Access API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API)
- [Marked.js Documentation](https://marked.js.org/)
- [Highlight.js](https://highlightjs.org/)

## Contacto & Suporte

Para dúvidas sobre desenvolvimento:
1. Veja as issues existentes
2. Abra uma nova issue com detalhes
3. Faça um pull request com sua melhoria!

---

**Happy Coding! 🚀**

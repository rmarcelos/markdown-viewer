# ❌ Troubleshooting - Solução de Problemas

## A extensão não aparece na barra de ferramentas

### ✅ Solução

1. Verifique em `chrome://extensions/`
2. Procure por "Markdown Reader & Editor"
3. Se não aparecer no topo, está desabilitada:
   - Clique no toggle para ativar
   - Recarregue as páginas abertas

### 🔍 Debug
- Abra o console de desenvolvedor: F12
- Vá para "Console"
- Procure por erros relacionados à extensão

---

## "Permission denied" ao abrir arquivo

### ❌ Problema
O navegador está recusando permissão para acessar arquivo/pasta.

### ✅ Solução
1. Clique em "Permitir" quando o navegador pedir permissão
2. Se já rejeitou:
   - Vá para `chrome://content-settings/`
   - Procure por "Markdown Reader"
   - Redefina as permissões

---

## Arquivo não abre / Conteúdo em branco

### ✅ Solução

1. **Verificar formato do arquivo**:
   - Arquivo tem extensão `.md`?
   - Arquivo é um texto simples?

2. **Verificar conteúdo**:
   - Arquivo tem conteúdo?
   - Não está corrompido?

3. **Tentar outro arquivo**:
   - Abra um arquivo `.md` diferente
   - Crie um teste simples:
     ```markdown
     # Teste
     Olá!
     ```

---

## Markdown não está renderizando corretamente

### ❌ Problema
O HTML renderizado não parece certo (headings muito pequenos, listas não aparecem, etc)

### ✅ Solução

1. **Verificar se marked.js está carregado**:
   - F12 → Console
   - Digite: `typeof marked`
   - Deve retornar `"function"` (não `"undefined"`)

2. **Verificar se highlight.js está carregado**:
   - Digite: `typeof hljs`
   - Deve retornar `"object"` (não `"undefined"`)

3. **Se algum retornar undefined**:
   - Verifique conexão de internet (CDNs externas)
   - Recarregue a extensão
   - Verif Manifest: os scripts estão sendo importados?

4. **Verificar CSS**:
   - Inspecione elemento: F12 → Elements
   - Veja se estilos estão sendo aplicados
   - Procure por erros no console

---

## Botão "Salvar" não funciona

### ❌ Problem
Clico em Salvar mas arquivo não é atualizado

### ✅ Solução

1. **Verificar se arquivo foi realmente modificado**:
   - Fez alguma alteração no editor?
   - O conteúdo é diferente?

2. **Verificar permissões de escrita**:
   - Pasta/arquivo tem proteção?
   - Tente em outra pasta temporária

3. **Verificar console de erros**:
   - F12 → Console
   - Procure por mensagens de erro
   - Screenshot e reporte

4. **Testar com novo arquivo**:
   - Crie um arquivo `.md` novo
   - Editie e tente salvar
   - Se funciona, problema era com o arquivo anterior

---

## Dark Mode não funciona / fica alternando

### ❌ Problema
- Dark mode não ativa
- Ativa mas volta ao normal
- Cores estão estranhas

### ✅ Solução

1. **Limpar localStorage**:
   ```javascript
   // No console (F12)
   localStorage.clear();
   // Recarregue a página
   ```

2. **Verificar preferência do sistema**:
   - Settings → Appearance
   - Verifique se está em Dark ou Light
   - A extensão segue essa preferência automaticamente

3. **Forçar dark mode**:
   ```javascript
   // No console
   document.body.classList.add('dark-mode');
   localStorage.setItem('darkMode', 'true');
   ```

4. **Desativar**:
   ```javascript
   // No console
   document.body.classList.remove('dark-mode');
   localStorage.removeItem('darkMode');
   ```

---

## Sidebar mostra "Carregando..." infinitamente

### ❌ Problema
A lista de arquivos nunca carrega depois de abrir pasta

### ✅ Solução

1. **Reabra a extensão**:
   - Clique em × ou fecha
   - Reabra pelo ícone

2. **Tente pasta diferente**:
   - Talvez problema com a pasta específica
   - Tente uma pasta conhecida (Desktop, Documents)

3. **Verifique permissões**:
   - Pasta/subpastas têm permissão de leitura?
   - Nível de acesso correto?

4. **Recarregue a extensão**:
   - `chrome://extensions/`
   - Clique no botão de recarregar
   - Tente novamente

---

## Extensão travou / não responde

### ❌ Problema
Interface congela, botões não funcionam, nada responde

### ✅ Solução

1. **Feche a extensão**:
   - Clique no ícone para fechar popup

2. **Desabilite temporariamente**:
   - `chrome://extensions/`
   - Desabilite a extensão
   - Re-habilite

3. **Se travou com arquivo grande**:
   - O arquivo pode ser muito grande (>10MB)
   - Edite o arquivo fora da extensão
   - Ou divida em múltiplos arquivos menores

4. **Limpe dados**:
   ```javascript
   // Console
   localStorage.clear();
   sessionStorage.clear();
   ```

---

## Ícones não aparecem

### ❌ Problema
Extensão funciona mas ícone é genérico ou não aparece

### ✅ Solução

1. **Gerar ícones PNG**:
   ```bash
   npm install sharp
   node generate-icons.js
   ```

2. **Verificar estrutura**:
   - Pasta `images/` existe?
   - Arquivos `icon-16.png`, `icon-48.png`, `icon-128.png` existem?

3. **Recarregar extensão**:
   - `chrome://extensions/`
   - Clique no botão de recarga
   - Ícones devem aparecer

4. **Uso online temporário do ícone**:
   - Se não conseguir gerar, use um SVG data URI no manifest

---

## Texto não salva quando fecho a extensão

### ❌ Problema
Fiz mudanças, não apareceu nada para salvar, fechei a extensão, e perdeu tudo

### ⚠️ Aviso
Isso é correto! A extensão NÃO salva automaticamente. Você deve:

1. **Clicar em "Salvar"** explicitamente
2. **Confirmar salvamento** no modal
3. Depois a mudança é escrita no arquivo

### ✅ Solução

Para salvar automaticamente (novo feature):
- Abra uma issue com essa solicitação
- Ou implemente você mesmo e faça PR

Dica: Sempre clique "Salvar" antes de fechar editor! 💾

---

## Erro: "showOpenFilePicker is not a function"

### ❌ Problema
Console mostra: `TypeError: showOpenFilePicker is not a function`

### ✅ Solução

**Seu navegador não suporta File System Access API** 😞

Navegadores compatíveis:
- ✅ Chrome 86+
- ✅ Edge 86+
- ❌ Firefox (sem suporte)
- ❌ Safari (sem suporte)

**Solução**: Use um navegador baseado em Chromium (Chrome, Edge, Brave)

---

## Performance lenta com arquivo grande

### ❌ Problema
- Muita latência ao digitar
- Renderização lenta
- Navegação travada

### ✅ Solução

1. **Arquivo muito grande?**:
   - Se >5MB, arquivo é muito grande
   - Divida em múltiplos arquivos
   - Ou use editor de texto específico

2. **Muitas imagens?**:
   - Cada imagem precisar ser renderizada
   - Comprima/remova algumas imagens

3. **Muito código?**:
   - Highlight.js processa cada bloco
   - Tente remover código ou dividir seções

4. **Notebook com poucos recursos?**:
   - Feche outras abas/extensões
   - Cache do navegador pode estar cheio
   - Limpe via Settings → Privacy

---

## Ainda não funcionou?

Se nenhuma solução acima funcionou:

1. **Reporte o bug**:
   - Descreva o problema
   - Passos para reproduzir
   - Seu navegador e versão
   - Screenshot/vídeo

2. **Informações úteis para reportar**:
   ```javascript
   // No console, execute:
   console.log(navigator.userAgent);
   console.log(localStorage.getItem('darkMode'));
   typeof marked; // não `console.log`
   typeof hljs;
   ```

3. **Tente reproduzir com arquivo novo**:
   - Crie arquivo .md muito simples
   - Teste cada funcionalidade
   - Isso ajuda a isolar o problema

---

**Lembre-se: sempre recarregue a extensão se fez mudanças no código! 🔄**

`chrome://extensions/` → Procure a extensão → Clique em ↻

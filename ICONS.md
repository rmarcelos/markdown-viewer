# Guia de Instalação e Configuração dos Ícones

## 🖼️ Ícones da Extensão

Esta extensão requer ícones em formato PNG em três tamanhos:
- `icon-16.png` (16x16 pixels)
- `icon-48.png` (48x48 pixels)  
- `icon-128.png` (128x128 pixels)

## ⚡ Rápido: Usar Ícones Temporários

Se você quiser testar a extensão sem ícones, você pode:

1. Comentar as linhas de ícone no `manifest.json`
2. Deixar a extensão sem ícone (Chrome mostrará um padrão)

## 📝 Opção 1: Gerar com Node.js (Recomendado)

### Pré-requisitos
```bash
npm install sharp
```

### Gerar ícones
```bash
node generate-icons.js
```

Isso criará:
- `images/icon-16.png`
- `images/icon-48.png`
- `images/icon-128.png`

## 🌐 Opção 2: Converter Online

1. Vá para https://convertio.co/svg-png/
2. Faça upload do arquivo `images/icon-128.svg`
3. Selecione PNG como formato
4. Para cada tamanho necessário:
   - Redimensione para 16x16, 48x48, 128x128
   - Faça download do PNG
   - Renomeie para `icon-{size}.png`
   - Mova para a pasta `images/`

## 🎨 Opção 3: Usar Ferramentas Locais

### ImageMagick (Linux/Mac)
```bash
convert -resize 16x16 images/icon-128.svg images/icon-16.png
convert -resize 48x48 images/icon-128.svg images/icon-48.png
convert images/icon-128.svg images/icon-128.png
```

### GIMP (Qualquer SO)
1. Abra `images/icon-128.svg` no GIMP
2. Image → Scale Image
3. Para cada tamanho:
   - Defina para 16x16, 48x48, ou 128x128
   - Exporte como PNG

## 📦 Verificar Instalação

Após gerar os ícones, verifique se a pasta `images/` contém:
```
images/
├── icon-16.png
├── icon-48.png
└── icon-128.png
```

Se os arquivos estão lá, a extensão está pronta para carregar no Chrome!

## 🔧 Carregar no Chrome

1. Abra `chrome://extensions/`
2. Ative o modo de desenvolvedor
3. Clique em "Carregar extensão não empacotada"
4. Selecione esta pasta
5. Os ícones devem aparecer na barra de ferramentas! 🎉

## 🚀 Se Ainda Não Funcionou

Se os ícones não aparecerem:

1. **Verificar o console**:
   - Em `chrome://extensions/` → Clique em "Detalhes"
   - Clique em "Visualizar erros"
   - Procure por mensagens de erro

2. **Verificar permissões**:
   - Os arquivos PNG devem estar na pasta `images/`
   - Os nomes devem ser exatamente como no manifest

3. **Recarregar**:
   - Em `chrome://extensions/`, clique no ícone de recarga
   - Feche e reabra a extensão

## 📋 Estrutura Esperada

```
markdown-reader-extension/
├── manifest.json
├── index.html
├── styles.css
├── main.js
├── file-manager.js
├── markdown-renderer.js
├── generate-icons.js
├── README.md
└── images/
    ├── icon-16.png    ← Necessário
    ├── icon-48.png    ← Necessário
    ├── icon-128.png   ← Necessário
    └── icon-128.svg   ← Opcional (para referência)
```

## 💡 Dica

Se você tiver problemas para gerar os ícones:
1. Deixe de lado por enquanto
2. Carregue a extensão sem ícones
3. Use a extensão normalmente
4. Gere os ícones depois quando tiver tempo

Os ícones são apenas visuais - a extensão funciona perfeitamente sem eles! ✨

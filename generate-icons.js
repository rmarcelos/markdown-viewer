#!/usr/bin/env node

/**
 * Script para gerar ícones PNG para a extensão
 * Execute: node generate-icons.js
 * 
 * Requisitos: npm install sharp
 */

const fs = require('fs');
const path = require('path');

// Se não tiver sharp instalado, usa um fallback com canvas
try {
    const sharp = require('sharp');
    generateWithSharp();
} catch (e) {
    console.log('sharp não está instalado. Tente: npm install sharp');
    generateWithFallback();
}

async function generateWithSharp() {
    const sharp = require('sharp');
    const imagesDir = path.join(__dirname, 'images');
    
    if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
    }

    const sizes = [16, 48, 128];
    const svg = getSvgIcon();

    for (const size of sizes) {
        const outputPath = path.join(imagesDir, `icon-${size}.png`);
        await sharp(Buffer.from(svg))
            .resize(size, size)
            .png()
            .toFile(outputPath);
        console.log(`✓ Gerado: icon-${size}.png`);
    }

    console.log('\nÍcones gerados com sucesso!');
}

function getSvgIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
        <!-- Fundo arredondado -->
        <rect width="128" height="128" rx="24" fill="#007bff"/>
        
        <!-- Documento -->
        <rect x="24" y="20" width="80" height="88" rx="4" fill="white"/>
        
        <!-- Linhas de Markdown -->
        <g stroke="#007bff" stroke-width="3" stroke-linecap="round">
            <!-- # (heading) -->
            <line x1="32" y1="35" x2="38" y2="35"/>
            <line x1="38" y1="32" x2="38" y2="38"/>
            <line x1="50" y1="35" x2="60" y2="35"/>
            
            <!-- - (bullet) -->
            <circle cx="35" cy="55" r="2"/>
            <line x1="45" y1="55" x2="70" y2="55"/>
            
            <!-- - (bullet) -->
            <circle cx="35" cy="68" r="2"/>
            <line x1="45" y1="68" x2="70" y2="68"/>
            
            <!-- > (blockquote) -->
            <line x1="32" y1="85" x2="38" y2="80"/>
            <line x1="38" y1="80" x2="32" y2="75"/>
        </g>
    </svg>`;
}

function generateWithFallback() {
    const imagesDir = path.join(__dirname, 'images');
    
    if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
    }

    const svg = getSvgIcon();
    const sizes = [16, 48, 128];

    // Cria um arquivo SVG simples que pode ser usado como ícone
    const sizes_map = {
        16: 'icon-16.svg',
        48: 'icon-48.svg',
        128: 'icon-128.svg'
    };

    for (const [size, filename] of Object.entries(sizes_map)) {
        const outputPath = path.join(imagesDir, filename);
        fs.writeFileSync(outputPath, svg);
        console.log(`✓ Criado: ${filename}`);
    }

    console.log('\nÁrquivos SVG criados. Para usar como PNG:');
    console.log('1. Instale sharp: npm install sharp');
    console.log('2. Execute novamente este script');
    console.log('\nOu use um conversor online: https://convertio.co/svg-png/');
}

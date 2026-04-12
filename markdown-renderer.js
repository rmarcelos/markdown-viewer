/**
 * Módulo de renderização de Markdown
 * Usa a biblioteca marked.js e highlight.js para renderização com destaque de código
 */

class MarkdownRenderer {
    constructor() {
        this.setupMarked();
    }

    /**
     * Configura a biblioteca marked com opções personalizadas
     */
    setupMarked() {
        // marked.js não mais utilizado - usando renderizador básico
        console.log("Usando renderizador Markdown nativo");
    }

    /**
     * Renderiza markdown para HTML (usando renderizador nativo)
     * @param {string} markdownText - Texto em markdown
     * @returns {string} HTML renderizado
     */
    render(markdownText) {
        try {
            // Usa renderizador básico nativo
            let html = this._basicRender(markdownText || "");
            return html;
        } catch (error) {
            console.error("Erro ao renderizar markdown:", error);
            return `<p style="color: red;">Erro ao renderizar Markdown: ${error.message}</p>`;
        }
    }

    /**
     * Renderizador básico de Markdown (fallback)
     * @private
     */
    _basicRender(text) {
        let html = text;
        const codeBlocks = [];

        // Extrai blocos de código em fenced code (```lang code ```), preservando o conteúdo
        html = html.replace(/```(?:([^\s`]+)\s*)?\n?([\s\S]*?)```/gm, (match, lang, code) => {
            const escapedCode = code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
            const langClass = lang ? ` class="language-${lang}"` : "";
            const placeholder = `@@CODE_BLOCK_${codeBlocks.length}@@`;
            codeBlocks.push(`<pre><code${langClass}>${escapedCode}</code></pre>`);
            return placeholder;
        });

        // Preserva tags <br> antes de escapar o HTML
        html = html.replace(/<br\s*\/?>/gi, "@@BR_TAG@@");

        // Escape HTML fora dos blocos de código
        html = html
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // Headings
        html = html.replace(/^### (.*?)$/gm, "<h3>$1</h3>");
        html = html.replace(/^## (.*?)$/gm, "<h2>$1</h2>");
        html = html.replace(/^# (.*?)$/gm, "<h1>$1</h1>");

        // Horizontal rules
        html = html.replace(/^(?:---|\*\*\*|___)\s*$/gm, "<hr>");

        // Bold e Italic
        html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
        html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

        // Links
        html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>');

        // Inline code
        html = html.replace(/`([^`]+?)`/g, "<code>$1</code>");

        // Listas não ordenadas
        html = html.replace(/^\* (.*?)$/gm, "<li>$1</li>");
        html = html.replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>");
        // Remove <ul> e </ul> duplicados consecutivos para evitar quebras de linha entre itens
        html = html.replace(/<\/ul>\n<ul>/g, "\n");

        // Quebra de linha explícita com dois espaços
        html = html.replace(/  \n/g, "<br>\n");

        // Quebras de linha em parágrafos
        html = html.replace(/\n\n/g, "</p><p>");
        html = "<p>" + html + "</p>";

        // Substitui quebras simples de linha por <br>
        html = html.replace(/([^\n])\n(?!<br>|<\/p>|<li>|<\/li>|<\/h\d>|<hr>)/g, "$1<br>\n");

        // Restaura os blocos de código extraídos
        codeBlocks.forEach((block, index) => {
            html = html.replace(`@@CODE_BLOCK_${index}@@`, block);
        });

        // Restaura tags <br> literais
        html = html.replace(/@@BR_TAG@@/g, "<br>");

        return html;
    }

    /**
     * Extrai o título (primeira heading) do markdown
     */
    extractTitle(markdownText) {
        const lines = markdownText.split("\n");
        for (let line of lines) {
            if (line.startsWith("#")) {
                return line.replace(/^#+\s*/, "").trim();
            }
        }
        return "Sem título";
    }

    /**
     * Gera uma tabela de conteúdos (TDC) do markdown
     */
    generateTableOfContents(markdownText) {
        const lines = markdownText.split("\n");
        const toc = [];

        lines.forEach((line) => {
            const match = line.match(/^(#{1,6})\s+(.+)$/);
            if (match) {
                const level = match[1].length;
                const title = match[2].trim();
                toc.push({
                    level: level,
                    title: title,
                    id: this._generateId(title)
                });
            }
        });

        return toc;
    }

    /**
     * Gera um ID a partir do título (para ancoras)
     * @private
     */
    _generateId(title) {
        return title
            .toLowerCase()
            .replace(/[^\w\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .trim("-");
    }

    /**
     * Valida se o texto é um markdown válido
     */
    isValidMarkdown(text) {
        // Markdown é bem permissivo, então qualquer texto é tecnicamente válido
        // Esta função pode ser expandida com validações mais específicas
        return typeof text === "string";
    }
}

// Exporta para uso global
const markdownRenderer = new MarkdownRenderer();

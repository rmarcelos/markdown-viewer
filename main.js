/**
 * Script principal da extensão Markdown Reader & Editor
 * Gerencia a lógica da aplicação e eventos da UI
 */

class MarkdownApp {
    constructor() {
        this.currentFile = null;
        this.currentContent = "";
        this.isEditMode = false;
        this.isModified = false;

        this.initializeElements();
        this.setupEventListeners();
        this.loadDarkModePreference();
        this.checkAPISupport();
    }

    /**
     * Inicializa referências elementos do DOM
     */
    initializeElements() {
        // Buttons
        this.openFileBtn = document.getElementById("openFileBtn");
        this.openFolderBtn = document.getElementById("openFolderBtn");
        this.reloadFolderBtn = document.getElementById("reloadFolderBtn");
        this.toggleModeBtn = document.getElementById("toggleModeBtn");
        this.toggleDarkModeBtn = document.getElementById("toggleDarkModeBtn");
        this.saveBtn = document.getElementById("saveBtn");

        // Containers
        this.viewer = document.getElementById("viewer");
        this.editor = document.getElementById("editor");
        this.fileList = document.getElementById("fileList");
        this.folderPath = document.getElementById("folderPath");
        this.currentFileLabel = document.getElementById("currentFile");
        this.markdownContent = document.getElementById("markdownContent");
        this.markdownEditor = document.getElementById("markdownEditor");

        // Modais
        this.confirmModal = document.getElementById("confirmModal");
        this.confirmYes = document.getElementById("confirmYes");
        this.confirmNo = document.getElementById("confirmNo");
        this.confirmMessage = document.getElementById("confirmMessage");

        this.notificationModal = document.getElementById("notificationModal");
        this.notificationMessage = document.getElementById("notificationMessage");
    }

    /**
     * Configura listeners de eventos
     */
    setupEventListeners() {
        // Buttons
        this.openFileBtn.addEventListener("click", () => this.handleOpenFile());
        this.openFolderBtn.addEventListener("click", () => this.handleOpenFolder());
        this.reloadFolderBtn.addEventListener("click", () => this.handleReloadFolder());
        this.toggleModeBtn.addEventListener("click", () => this.toggleEditMode());
        this.toggleDarkModeBtn.addEventListener("click", () => this.toggleDarkMode());
        this.saveBtn.addEventListener("click", () => this.handleSave());

        // Modal de confirmação
        this.confirmYes.addEventListener("click", () => this.confirmSave());
        this.confirmNo.addEventListener("click", () => this.closeConfirmModal());

        // Editor
        this.markdownEditor.addEventListener("input", () => {
            this.isModified = true;
            this.currentContent = this.markdownEditor.value;
        });

        // Atalhos de teclado
        document.addEventListener("keydown", (e) => this.handleKeyboardShortcuts(e));

        // Fechar notificação
        this.notificationModal.addEventListener("click", () => {
            this.notificationModal.classList.remove("active");
        });
    }

    /**
     * Verifica suporte para File System Access API
     */
    checkAPISupport() {
        if (!FileManager.isSupported()) {
            this.showNotification("⚠️ Seu navegador não suporta File System Access API", 5000);
            this.openFileBtn.disabled = true;
            this.openFolderBtn.disabled = true;
        }
    }

    /**
     * Carrega preferência de dark mode
     */
    loadDarkModePreference() {
        const savedMode = localStorage.getItem("darkMode");
        if (savedMode === "true") {
            document.body.classList.add("dark-mode");
            this.updateDarkModeButton();
        }

        // Monitora mudanças de preferência do sistema
        if (window.matchMedia) {
            window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
                if (e.matches && !localStorage.getItem("darkMode")) {
                    document.body.classList.add("dark-mode");
                }
            });
        }
    }

    /**
     * Atualiza estado do botão de dark mode
     */
    updateDarkModeButton() {
        if (!this.toggleDarkModeBtn) return;
        if (document.body.classList.contains("dark-mode")) {
            this.toggleDarkModeBtn.classList.add("active");
        } else {
            this.toggleDarkModeBtn.classList.remove("active");
        }
    }

    /**
     * Alterna entre modo edição e visualização
     */
    toggleEditMode() {
        this.isEditMode = !this.isEditMode;

        if (this.isEditMode) {
            // Ativa modo edição
            this.markdownEditor.value = this.currentContent;
            this.markdownEditor.focus();
            this.editor.classList.add("active");
            this.viewer.classList.remove("active");
            this.toggleModeBtn.classList.add("active");
            this.saveBtn.style.display = "block";
            this.isModified = false;
        } else {
            // Ativa modo visualização
            if (this.isModified) {
                this.showConfirmModal("Descartar alterações sem salvar?", () => {
                    this.finishEditMode();
                });
            } else {
                this.finishEditMode();
            }
        }
    }

    /**
     * Finaliza o modo edição
     * @private
     */
    finishEditMode() {
        this.editor.classList.remove("active");
        this.viewer.classList.add("active");
        this.toggleModeBtn.classList.remove("active");
        this.saveBtn.style.display = "none";
        this.isModified = false;
        this.renderMarkdown();
    }

    /**
     * Abre arquivo individual
     */
    async handleOpenFile() {
        const result = await fileManager.openFile();
        if (result) {
            this.currentFile = result;
            this.currentContent = result.content;
            this.isModified = false;
            await this.displayFile();
        }
    }

    /**
     * Abre pasta
     */
    async handleOpenFolder() {
        const result = await fileManager.openFolder();
        if (result) {
            this.folderPath.textContent = result.path;
            this.displayFileList(result.files);

            // Seleciona o primeiro arquivo automaticamente
            if (result.files.length > 0) {
                await this.selectFile(result.files[0]);
            } else {
                this.showNotification("Nenhum arquivo .md encontrado na pasta");
            }
        }
    }

    async handleReloadFolder() {
        if (!fileManager.currentFolderHandle) {
            this.showNotification("Abra uma pasta antes de recarregar");
            return;
        }

        const result = await fileManager.refreshFolder();
        if (!result) {
            this.showNotification("Não foi possível recarregar a pasta");
            return;
        }

        this.folderPath.textContent = result.path;
        this.displayFileList(result.files);

        const currentName = this.currentFile?.name || this.currentFile?.shortName;
        const selectedFile = result.files.find((file) => file.name === currentName || file.shortName === currentName) || result.files[0];

        if (selectedFile) {
            await this.selectFile(selectedFile, null);
        }
    }

    /**
     * Exibe lista de arquivos na sidebar
     * @private
     */
    displayFileList(files) {
        this.fileList.innerHTML = "";

        if (files.length === 0) {
            this.fileList.innerHTML = '<p class="placeholder">Nenhum arquivo .md encontrado</p>';
            return;
        }

        const rootNode = document.createElement("div");
        rootNode.className = "tree-root";

        const rootTitle = document.createElement("div");
        rootTitle.className = "tree-root-title";
        rootTitle.textContent = this.folderPath.textContent || "Pasta";
        rootNode.appendChild(rootTitle);

        // Organiza arquivos por estrutura de pastas
        const fileTree = this._buildFileTree(files);
        const branch = this._renderFileTree(fileTree);
        
        rootNode.appendChild(branch);
        this.fileList.appendChild(rootNode);
    }

    /**
     * Constrói uma estrutura de árvore a partir dos arquivos
     * @private
     */
    _buildFileTree(files) {
        const tree = {};

        files.forEach((file) => {
            const parts = file.name.split("/");
            let current = tree;

            // Navega/cria a estrutura de pastas
            for (let i = 0; i < parts.length - 1; i++) {
                const folder = parts[i];
                if (!current[folder]) {
                    current[folder] = {};
                }
                current = current[folder];
            }

            // Adiciona o arquivo no final
            const fileName = parts[parts.length - 1];
            current[fileName] = file;
        });

        return tree;
    }

    /**
     * Renderiza a árvore de arquivos em HTML
     * @private
     */
    _renderFileTree(tree, depth = 0) {
        const branch = document.createElement("div");
        branch.className = depth === 0 ? "tree-branch" : "tree-branch-nested";
        branch.style.paddingLeft = depth > 0 ? `${depth * 12}px` : "10px";

        if (depth > 0) {
            branch.style.borderLeftWidth = "2px";
            branch.style.borderLeftStyle = "solid";
            branch.style.borderLeftColor = "rgba(0, 0, 0, 0.08)";
        }

        // Separa pastas e arquivos
        const items = Object.entries(tree).sort(([keyA], [keyB]) => {
            const isFileA = tree[keyA]?.handle !== undefined;
            const isFileB = tree[keyB]?.handle !== undefined;
            // Pastas primeiro, depois arquivos
            if (isFileA !== isFileB) return isFileA ? 1 : -1;
            return keyA.localeCompare(keyB, "pt-BR", { numeric: true });
        });

        items.forEach(([key, value]) => {
            const isFile = value?.handle !== undefined;

            if (isFile) {
                // É um arquivo
                const fileItem = document.createElement("div");
                fileItem.className = "file-item";
                fileItem.textContent = key;
                fileItem.style.paddingLeft = "8px";
                fileItem.addEventListener("click", (event) => this.selectFile(value, event));
                branch.appendChild(fileItem);
            } else {
                // É uma pasta
                const folderContainer = document.createElement("div");
                folderContainer.className = "folder-container";

                const folderToggle = document.createElement("div");
                folderToggle.className = "folder-item";
                folderToggle.innerHTML = `<span class="folder-icon">📁</span> ${key}`;
                folderToggle.style.paddingLeft = "8px";

                const subBranch = this._renderFileTree(value, depth + 1);
                subBranch.style.display = "block";

                folderToggle.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const isHidden = subBranch.style.display === "none";
                    subBranch.style.display = isHidden ? "block" : "none";
                    folderToggle.classList.toggle("collapsed");
                });

                folderContainer.appendChild(folderToggle);
                folderContainer.appendChild(subBranch);
                branch.appendChild(folderContainer);
            }
        });

        return branch;
    }

    /**
     * Seleciona um arquivo para visualizar
     */
    async selectFile(file, event) {
        try {
            const content = await fileManager.readFile(file.handle);
            if (content !== null) {
                this.currentFile = file;
                this.currentContent = content;
                this.isModified = false;
                this.isEditMode = false; // Volta ao modo visualização

                await this.displayFile();

                // Atualiza highlight visual na lista
                document.querySelectorAll(".file-item").forEach((item) => {
                    item.classList.remove("active");
                });

                if (event && event.currentTarget) {
                    event.currentTarget.classList.add("active");
                }
            }
        } catch (error) {
            console.error("Erro ao selecionar arquivo:", error);
            this.showNotification("❌ Erro ao abrir arquivo");
        }
    }

    /**
     * Exibe o arquivo selecionado
     * @private
     */
    async displayFile() {
        this.currentFileLabel.textContent = this.currentFile.name || this.currentFile.shortName;

        // Mostra preview do conteúdo
        this.renderMarkdown();

        // Atualiza editor se em modo edição
        if (this.isEditMode) {
            this.markdownEditor.value = this.currentContent;
        }
    }

    /**
     * Renderiza o markdown no visualizador
     */
    renderMarkdown() {
        const html = markdownRenderer.render(this.currentContent);
        this.markdownContent.innerHTML = html;
    }

    /**
     * Salva o arquivo
     */
    handleSave() {
        this.showConfirmModal("Salvar alterações neste arquivo?", () => {
            this.confirmSave();
        });
    }

    /**
     * Confirma o salvamento
     * @private
     */
    async confirmSave() {
        this.closeConfirmModal();

        if (!this.currentFile || !this.currentFile.handle) {
            this.showNotification("❌ Erro: nenhum arquivo selecionado");
            return;
        }

        try {
            const success = await fileManager.saveFile(
                this.currentFile.handle,
                this.markdownEditor.value
            );

            if (success) {
                this.currentContent = this.markdownEditor.value;
                this.isModified = false;
                this.renderMarkdown();
            } else {
                this.showNotification("❌ Erro ao salvar arquivo");
            }
        } catch (error) {
            console.error("Erro ao salvar:", error);
            this.showNotification("❌ Erro ao salvar arquivo");
        }
    }

    /**
     * Mostra modal de confirmação
     * @private
     */
    showConfirmModal(message, onYes) {
        this.confirmMessage.textContent = message;
        this.confirmModal.classList.add("active");

        this.confirmYes.onclick = onYes;
    }

    /**
     * Fecha modal de confirmação
     * @private
     */
    closeConfirmModal() {
        this.confirmModal.classList.remove("active");
    }

    /**
     * Mostra notificação
     * @private
     */
    showNotification(message, duration = 3000) {
        this.notificationMessage.textContent = message;
        this.notificationModal.classList.add("active");

        setTimeout(() => {
            this.notificationModal.classList.remove("active");
        }, duration);
    }

    /**
     * Atalhos de teclado
     * @private
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + S: Salvar
        if ((e.ctrlKey || e.metaKey) && e.key === "s") {
            e.preventDefault();
            if (this.isEditMode && !this.saveBtn.style.display || this.saveBtn.style.display === "inline-flex") {
                this.handleSave();
            }
        }

        // Ctrl/Cmd + E: Alternar modo edição
        if ((e.ctrlKey || e.metaKey) && e.key === "e") {
            e.preventDefault();
            this.toggleEditMode();
        }

        // Ctrl/Cmd + D: Alternar dark mode
        if ((e.ctrlKey || e.metaKey) && e.key === "d") {
            e.preventDefault();
            this.toggleDarkMode();
        }
    }

    /**
     * Alterna dark mode
     */
    toggleDarkMode() {
        const isDarkMode = document.body.classList.toggle("dark-mode");
        localStorage.setItem("darkMode", isDarkMode);
        this.updateDarkModeButton();
    }
}

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
    window.app = new MarkdownApp();
});

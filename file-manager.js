/**
 * Módulo de gerenciamento de arquivos
 * Usa File System Access API para abrir arquivos e pastas
 */

class FileManager {
    constructor() {
        this.currentFolderHandle = null;
        this.currentFileHandle = null;
        this.mdFiles = [];
    }

    /**
     * Abre um arquivo individual
     */
    async openFile() {
        try {
            const [fileHandle] = await window.showOpenFilePicker({
                types: [
                    {
                        description: "Arquivo Markdown",
                        accept: { "text/markdown": [".md"] }
                    }
                ],
                multiple: false
            });

            this.currentFileHandle = fileHandle;
            const file = await fileHandle.getFile();
            const content = await file.text();
            
            return {
                name: fileHandle.name,
                content: content,
                handle: fileHandle
            };
        } catch (error) {
            if (error.name === "AbortError") {
                console.log("Seleção de arquivo cancelada");
            } else {
                console.error("Erro ao abrir arquivo:", error);
            }
            return null;
        }
    }

    /**
     * Abre uma pasta e lista todos os arquivos .md
     */
    async openFolder() {
        try {
            const dirHandle = await window.showDirectoryPicker();
            this.currentFolderHandle = dirHandle;
            this.mdFiles = [];

            // Recursivamente busca todos os arquivos .md
            await this._scanDirectory(dirHandle, "");

            return {
                name: dirHandle.name,
                path: dirHandle.name,
                files: this.mdFiles
            };
        } catch (error) {
            if (error.name === "AbortError") {
                console.log("Seleção de pasta cancelada");
            } else {
                console.error("Erro ao abrir pasta:", error);
            }
            return null;
        }
    }

    /**
     * Atualiza a lista de arquivos da pasta já aberta
     */
    async refreshFolder() {
        if (!this.currentFolderHandle) {
            return null;
        }

        try {
            this.mdFiles = [];
            await this._scanDirectory(this.currentFolderHandle, "");
            return {
                name: this.currentFolderHandle.name,
                path: this.currentFolderHandle.name,
                files: this.mdFiles
            };
        } catch (error) {
            console.error("Erro ao atualizar pasta:", error);
            return null;
        }
    }

    /**
     * Recursivamente escaneia um diretório
     * @private
     */
    async _scanDirectory(dirHandle, prefix = "") {
        try {
            for await (const [name, handle] of dirHandle.entries()) {
                const displayName = prefix ? `${prefix}/${name}` : name;
                
                if (handle.kind === "directory") {
                    // Recursivamente escaneia subdiretórios
                    await this._scanDirectory(handle, displayName);
                } else if (handle.kind === "file" && name.endsWith(".md")) {
                    this.mdFiles.push({
                        name: displayName,
                        shortName: name,
                        handle: handle,
                        directory: prefix || dirHandle.name
                    });
                }
            }
        } catch (error) {
            console.error(`Erro ao escanear diretório: ${prefix}`, error);
        }
    }

    /**
     * Lê o conteúdo de um arquivo
     */
    async readFile(fileHandle) {
        try {
            const file = await fileHandle.getFile();
            const content = await file.text();
            return content;
        } catch (error) {
            console.error("Erro ao ler arquivo:", error);
            return null;
        }
    }

    /**
     * Salva conteúdo em um arquivo
     */
    async saveFile(fileHandle, content) {
        try {
            const writable = await fileHandle.createWritable();
            await writable.write(content);
            await writable.close();
            return true;
        } catch (error) {
            console.error("Erro ao salvar arquivo:", error);
            return false;
        }
    }

    /**
     * Verifica se a File System Access API é suportada
     */
    static isSupported() {
        return "showOpenFilePicker" in window && "showDirectoryPicker" in window;
    }

    /**
     * Obtém o caminho formatado da pasta atual
     */
    getCurrentFolderPath() {
        if (this.currentFolderHandle) {
            return this.currentFolderHandle.name;
        }
        return "";
    }

    /**
     * Obtém a lista de arquivos .md da pasta atual
     */
    getMarkdownFiles() {
        return this.mdFiles;
    }

    /**
     * Limpa os dados atuais
     */
    clear() {
        this.currentFolderHandle = null;
        this.currentFileHandle = null;
        this.mdFiles = [];
    }
}

// Exporta para uso global
const fileManager = new FileManager();

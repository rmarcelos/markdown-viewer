/**
 * Background Service Worker
 * Gerencia eventos da extensão fora de qualquer aba
 */

// Escuta clique no ícone da extensão
chrome.action.onClicked.addListener(() => {
    // Abre a interface em uma nova aba
    chrome.tabs.create({
        url: chrome.runtime.getURL('editor.html')
    });
});

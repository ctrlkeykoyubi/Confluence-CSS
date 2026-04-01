// スタイルを適用する関数
async function applyStyles() {
    const styleId = 'confluence-custom-styles';
    let styleElement = document.getElementById(styleId);
    if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = styleId;
        styleElement.type = 'text/css';
        // スタイルシートの内容を取得して設定
        styleElement.innerHTML = await (await fetch(chrome.runtime.getURL('styles.css'))).text();
        // headタグの末尾にスタイルを追加
        document.head.appendChild(styleElement);
    }
}

// スタイルを削除する関数
function removeStyles() {
    const styleElement = document.getElementById('confluence-custom-styles');
    if (styleElement) {
        styleElement.remove();
    }
}

// 初期状態の設定と監視
chrome.storage.local.get('enabled', function(data) {
    if (data.enabled) {
        applyStyles();
    }
});

// ストレージの変更を監視
chrome.storage.onChanged.addListener(function(changes, namespace) {
    if (changes.enabled) {
        if (changes.enabled.newValue) {
            applyStyles();
        } else {
            removeStyles();
        }
    }
});
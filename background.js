// 初期状態の設定
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ enabled: true });
});

// アイコンクリック時の処理
chrome.action.onClicked.addListener(async (tab) => {
  // 現在の状態を取得
  const data = await chrome.storage.local.get('enabled');
  const newState = !data.enabled;
  
  // 新しい状態を保存
  await chrome.storage.local.set({ enabled: newState });
  
  // アイコンの切り替え
  chrome.action.setIcon({
    path: newState ? "icon16.png" : "icon16_disable.png"
  });
});

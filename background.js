// background.js
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type === "TOGGLE_BLUR") {
    chrome.tabs.sendMessage(sender.tab.id, msg);
  }
});

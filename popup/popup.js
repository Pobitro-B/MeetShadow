document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toggleBlur");

  btn.addEventListener("click", () => {
    console.log("Popup button clicked");

    // Get the active tab in the current window
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs.length) {
        console.error("No active tab found");
        return;
      }

      const tabId = tabs[0].id;

      console.log("Sending message to tab:", tabId);

      chrome.tabs.sendMessage(tabId, {
        action: "TOGGLE_BLUR"
      });
    });
  });
});

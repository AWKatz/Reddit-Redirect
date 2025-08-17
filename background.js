browser.webRequest.onBeforeRequest.addListener(
  function(details) {
    const url = new URL(details.url);
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.replace("www.", "old.");
      return { redirectUrl: url.href };
    }
    return {};
  },
  { urls: ["*://www.reddit.com/*"] },
  ["blocking"]
);

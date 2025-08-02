const requests = {};

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    requests[details.requestId] = { 
      request: { 
        method: details.method,
        url: details.url,
        headers: [],
        postData: {},
      },
      response: {},
      startedDateTime: new Date(details.timeStamp).toISOString(),
    };
  },
  { urls: ["<all_urls>"] },
  ["requestBody"]
);

chrome.webRequest.onBeforeSendHeaders.addListener(
  (details) => {
    if (requests[details.requestId]) {
      requests[details.requestId].request.headers = details.requestHeaders;
    }
  },
  { urls: ["<all_urls>"] },
  ["requestHeaders"]
);

chrome.webRequest.onCompleted.addListener(
  (details) => {
    if (requests[details.requestId]) {
      requests[details.requestId].response = {
        status: details.statusCode,
        statusText: "", // Not easily available
        headers: details.responseHeaders,
      };
      saveLog(requests[details.requestId]);
      delete requests[details.requestId];
    }
  },
  { urls: ["<all_urls>"] },
  ["responseHeaders"]
);

chrome.webRequest.onErrorOccurred.addListener(
  (details) => {
    if (requests[details.requestId]) {
      requests[details.requestId].response = {
        status: -1,
        statusText: details.error,
        headers: [],
      };
      saveLog(requests[details.requestId]);
      delete requests[details.requestId];
    }
  },
  { urls: ["<all_urls>"] }
);

function saveLog(log) {
  chrome.storage.local.get({ networkLogs: [] }, (result) => {
    const logs = result.networkLogs;
    logs.push(log);
    chrome.storage.local.set({ networkLogs: logs });
  });
}
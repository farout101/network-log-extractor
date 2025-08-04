const requests = {};
let logQueue = [];
const SAVE_ALARM_NAME = "logSaverAlarm";

// Function to save the queued logs to storage
function saveLogBatch() {
  if (logQueue.length === 0) {
    return; // No logs to save
  }

  chrome.storage.local.get({ networkLogs: [] }, (result) => {
    const existingLogs = result.networkLogs;
    const updatedLogs = existingLogs.concat(logQueue);
    chrome.storage.local.set({ networkLogs: updatedLogs }, () => {
      logQueue = []; // Clear the queue after saving
    });
  });
}

// Create an alarm to periodically save logs
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(SAVE_ALARM_NAME, {
    periodInMinutes: 0.25, // Save every 15 seconds
  });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === SAVE_ALARM_NAME) {
    saveLogBatch();
  }
});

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
      logQueue.push(requests[details.requestId]); // Add to queue instead of saving immediately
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
      logQueue.push(requests[details.requestId]); // Add to queue instead of saving immediately
      delete requests[details.requestId];
    }
  },
  { urls: ["<all_urls>"] }
);

// Save any remaining logs when the browser is closing
// Note: This is a best-effort attempt and may not always work.
chrome.windows.onRemoved.addListener(() => {
  saveLogBatch();
});

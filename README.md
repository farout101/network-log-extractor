# Network Log Exporter Chrome Extension

## Description

This Chrome extension captures all network requests made by the browser and allows the user to export them into a detailed, custom-formatted text file. The output format is based on a predefined list of 49 network features, making it suitable for network analysis and data collection tasks.

## Features

- **Live Network Capture:** Monitors and logs network activity in real-time.
- **Custom Formatting:** Maps captured data to a specific key-value format defined in `network-mapping.md`.
- **Text File Export:** Downloads the captured network logs as a `network-log.txt` file.
- **Data Persistence:** Logs are stored using `chrome.storage` until cleared.
- **Simple UI:** Provides a popup with options to view, copy, download, or clear the logs.

## How to Use

### Installation

1.  Open Google Chrome.
2.  Navigate to `chrome://extensions`.
3.  Enable "Developer mode" using the toggle in the top-right corner.
4.  Click the "Load unpacked" button.
5.  Select the directory where you have saved these extension files (the `network-log` folder).

### Usage

1.  Once installed, the extension's icon will appear in the Chrome toolbar.
2.  The extension will automatically start capturing network requests from any open tabs.
3.  Click the extension icon to open the popup.
4.  Inside the popup, you will see the captured network data in raw HAR/JSON format.
5.  - **Copy:** Copies the raw JSON data to your clipboard.
    - **Download:** This is the main feature. It will generate and download a `network-log.txt` file containing the network requests formatted according to the specified key-value structure.
    - **Clear:** Clears all captured logs from the extension's storage.

## Output Format (`network-log.txt`)

The downloaded file contains a series of entries, where each entry represents a single network request. The entries are separated by a `--- Entry X ---` line.

Each entry consists of 49 key-value pairs as defined in the `network-mapping.md` file.

**Example Entry:**

```
--- Entry 1 ---
scip: 
sport: 
dstip: 
dsport: 
proto: GET
state: 
dur: 123.45
sbytes: 1024
dbytes: 2048
... (and so on for all 49 fields)
```

**Note:** Many fields (like `scip`, `sport`, `sttl`, etc.) will be empty. This is because browser extension APIs do not have access to this low-level network information for security and privacy reasons. The output provides all the data that is programmatically accessible via the Chrome WebRequest API.

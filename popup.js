document.addEventListener('DOMContentLoaded', () => {
  const logTextarea = document.getElementById('log');
  const copyButton = document.getElementById('copy');
  const downloadButton = document.getElementById('download');
  const clearButton = document.getElementById('clear');

  let har = {};

  // Function to parse markdown table to get the 'Name' column
  function parseMarkdownTable(markdown) {
    const lines = markdown.trim().split('\n');
    if (lines.length < 4) return []; // Not a valid table

    const keys = lines.slice(3).map(line => {
      const columns = line.split('|').map(c => c.trim());
      if (columns.length > 2) {
        return columns[2].replace(/`/g, ''); // Get content of 'Name' column and remove backticks
      }
      return null;
    });
    return keys.filter(key => key); // Filter out any null or empty keys
  }

  // Function to map HAR data to key-value pairs
  function mapToKeyValue(harData, keys) {
    let keyValueText = '';

    if (!harData || !harData.log || !harData.log.entries) {
      return 'Invalid or empty HAR data';
    }

    harData.log.entries.forEach((entry, index) => {
      keyValueText += `--- Entry ${index + 1} ---\n`;

      const row = {
        'scip': '', // Source IP - Not available in chrome extension APIs
        'sport': '', // Source Port - Not available
        'dstip': '', // Destination IP - Not available
        'dsport': '', // Destination Port - Not available
        'proto': entry.request ? entry.request.method : '',
        'state': '', // Connection state - Not available
        'dur': entry.timings ? entry.timings.wait : '',
        'sbytes': entry.request ? entry.request.bodySize : '',
        'dbytes': entry.response ? entry.response.bodySize : '',
        'sttl': '', // TTL - Not available
        'dttl': '', // TTL - Not available
        'sloss': '', // Packet loss - Not available
        'dloss': '', // Packet loss - Not available
        'service': '', // Service - Not available
        'Sload': '', // Source bits per second - Not available
        'Dload': '', // Destination bits per second - Not available
        'Spkts': '', // Source packets - Not available
        'Dpkts': '', // Destination packets - Not available
        'swin': '', // TCP window size - Not available
        'dwin': '', // TCP window size - Not available
        'stcpb': '', // TCP base sequence number - Not available
        'dtcpb': '', // TCP base sequence number - Not available
        'smeansz': '', // Mean packet size - Not available
        'dmeansz': '', // Mean packet size - Not available
        'trans_depth': '', // Transaction depth - Not available
        'res_bdy_len': (entry.response && entry.response.content) ? entry.response.content.size : '',
        'Sjit': '', // Jitter - Not available
        'Djit': '', // Jitter - Not available
        'Stime': entry.startedDateTime || '',
        'Ltime': '', // Last time - Not available
        'Sintpkt': '', // Inter-packet arrival time - Not available
        'Dintpkt': '', // Inter-packet arrival time - Not available
        'tcprtt': '', // TCP RTT - Not available
        'synack': '', // SYN/ACK time - Not available
        'ackdat': '', // ACK data time - Not available
        'is_sm_ips_ports': '', // Same IP/ports - Not available
        'ct_state_tl': '', // State/TTL count - Not available
        'ct_flw_http_mthd': '', // HTTP method count - Not available
        'is_ftp_login': '', // FTP login - Not available
        'ct_ftp_cmd': '', // FTP command count - Not available
        'ct_srv_src': '', // Server source count - Not available
        'ct_srv_dst': '', // Server destination count - Not available
        'ct_dst_ltm': '', // Destination count - Not available
        'ct_src_ltm': '', // Source count - Not available
        'ct_src_dport_ltm': '', // Source/destination port count - Not available
        'ct_dst_sport_ltm': '', // Destination/source port count - Not available
        'ct_dst_src_ltm': '', // Destination/source count - Not available
        'attack_cat': '', // Attack category - Not available
        'Label': '' // Label - Not available
      };

      keys.forEach(key => {
        if (key) {
          const value = row[key] !== undefined ? row[key] : '';
          keyValueText += `${key}: ${value}\n`;
        }
      });
      keyValueText += '\n';
    });

    return keyValueText;
  }

  // Load logs from chrome storage and format as HAR
  chrome.storage.local.get({ networkLogs: [] }, (result) => {
    const entries = result.networkLogs.map(item => {
      return {
        startedDateTime: item.startedDateTime,
        request: item.request,
        response: item.response,
        cache: {},
        timings: { send: -1, wait: -1, receive: -1 }, // Timings are not fully available
      };
    });

    har = {
      log: {
        version: '1.2',
        creator: {
          name: 'Network Log Exporter',
          version: '1.0'
        },
        entries: entries
      }
    };

    logTextarea.value = JSON.stringify(har, null, 2);
  });

  // Copy to Clipboard
  copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(logTextarea.value);
  });

  // Download as Key-Value Text File
  downloadButton.addEventListener('click', () => {
    fetch('network-mapping.md')
      .then(response => response.text())
      .then(markdown => {
        const keys = parseMarkdownTable(markdown);
        const keyValueData = mapToKeyValue(har, keys);
        const blob = new Blob([keyValueData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        chrome.downloads.download({
          url: url,
          filename: 'network-log.txt'
        });
      });
  });

  // Clear logs
  clearButton.addEventListener('click', () => {
    chrome.storage.local.set({ networkLogs: [] }, () => {
      logTextarea.value = '';
      har = {};
    });
  });
});
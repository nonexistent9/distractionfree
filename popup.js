// Get current tab and send messages to content script
async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function sendMessage(action, data = {}) {
  const tab = await getCurrentTab();
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action, ...data });
    return response;
  } catch (error) {
    console.error('Error sending message:', error);
    showStatus('Error: Please refresh the page', true);
    return null;
  }
}

function showStatus(message, isError = false) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'status show' + (isError ? ' error' : ' success');
  
  setTimeout(() => {
    status.classList.remove('show');
  }, 3000);
}

// Element Picker
let pickerActive = false;
const togglePickerBtn = document.getElementById('togglePicker');

togglePickerBtn.addEventListener('click', async () => {
  pickerActive = !pickerActive;
  
  if (pickerActive) {
    togglePickerBtn.innerHTML = '<span class="btn-icon">✕</span><span class="btn-text">Stop Picker</span>';
    togglePickerBtn.classList.add('active');
    await sendMessage('startPicker');
    showStatus('Element picker activated. Click elements to remove them.');
  } else {
    togglePickerBtn.innerHTML = '<span class="btn-icon">⌖</span><span class="btn-text">Element Picker</span>';
    togglePickerBtn.classList.remove('active');
    await sendMessage('stopPicker');
    showStatus('Element picker deactivated.');
  }
});

// Quick Actions
document.getElementById('removeImages').addEventListener('click', async () => {
  const result = await sendMessage('removeImages');
  if (result) showStatus(`Removed ${result.count} image(s)`);
});

document.getElementById('removeVideos').addEventListener('click', async () => {
  const result = await sendMessage('removeVideos');
  if (result) showStatus(`Removed ${result.count} video(s)`);
});

document.getElementById('removeBanners').addEventListener('click', async () => {
  const result = await sendMessage('removeBanners');
  if (result) showStatus(`Removed ${result.count} banner(s)/ad(s)`);
});

document.getElementById('removeSidebars').addEventListener('click', async () => {
  const result = await sendMessage('removeSidebars');
  if (result) showStatus(`Removed ${result.count} sidebar(s)`);
});

document.getElementById('removeHeaders').addEventListener('click', async () => {
  const result = await sendMessage('removeHeaders');
  if (result) showStatus(`Removed ${result.count} header(s)`);
});

document.getElementById('removeFooters').addEventListener('click', async () => {
  const result = await sendMessage('removeFooters');
  if (result) showStatus(`Removed ${result.count} footer(s)`);
});

// Page Controls
document.getElementById('undoLast').addEventListener('click', async () => {
  const result = await sendMessage('undoLast');
  if (result) {
    if (result.success) {
      showStatus('Last removal undone');
    } else {
      showStatus('Nothing to undo', true);
    }
  }
});

document.getElementById('restoreAll').addEventListener('click', async () => {
  const result = await sendMessage('restoreAll');
  if (result) {
    showStatus(`Restored ${result.count} element(s)`);
    pickerActive = false;
    togglePickerBtn.innerHTML = '<span class="btn-icon">⌖</span><span class="btn-text">Element Picker</span>';
    togglePickerBtn.classList.remove('active');
  }
});

// Storage Management
let currentDomain = '';

async function getDomain() {
  const tab = await getCurrentTab();
  try {
    const url = new URL(tab.url);
    return url.hostname;
  } catch (e) {
    return null;
  }
}

async function loadSavedConfig() {
  const domain = await getDomain();
  if (!domain) return null;
  
  const result = await chrome.storage.local.get(['configs', 'autoApply']);
  const configs = result.configs || {};
  return {
    config: configs[domain] || null,
    autoApply: result.autoApply || {}
  };
}

async function saveConfig() {
  const domain = await getDomain();
  if (!domain) {
    showStatus('Cannot save: Invalid domain', true);
    return;
  }
  
  // Get current removed elements from content script
  const result = await sendMessage('getSelectors');
  if (!result || !result.selectors || result.selectors.length === 0) {
    showStatus('No elements removed yet. Remove some elements first!', true);
    return;
  }
  
  // Save to storage
  const stored = await chrome.storage.local.get('configs');
  const configs = stored.configs || {};
  configs[domain] = {
    selectors: result.selectors,
    timestamp: Date.now()
  };
  
  await chrome.storage.local.set({ configs });
  showStatus(`✓ Saved configuration for ${domain}`);
  await updateSavedSitesList();
}

async function loadConfig() {
  const domain = await getDomain();
  if (!domain) return;
  
  const { config } = await loadSavedConfig();
  if (!config) {
    showStatus('No saved configuration for this site', true);
    return;
  }
  
  // Apply the saved configuration
  const result = await sendMessage('applySelectors', { selectors: config.selectors });
  if (result) {
    showStatus(`✓ Applied saved config: removed ${result.count} element(s)`);
  }
}

async function deleteConfig() {
  const domain = await getDomain();
  if (!domain) return;
  
  const stored = await chrome.storage.local.get(['configs', 'autoApply']);
  const configs = stored.configs || {};
  const autoApply = stored.autoApply || {};
  
  if (!configs[domain]) {
    showStatus('No saved configuration for this site', true);
    return;
  }
  
  delete configs[domain];
  delete autoApply[domain];
  
  await chrome.storage.local.set({ configs, autoApply });
  showStatus(`✓ Deleted configuration for ${domain}`);
  await updateSavedSitesList();
  await updateAutoApplyCheckbox();
}

async function toggleAutoApply() {
  const domain = await getDomain();
  if (!domain) return;
  
  const checkbox = document.getElementById('autoApply');
  const stored = await chrome.storage.local.get('autoApply');
  const autoApply = stored.autoApply || {};
  
  autoApply[domain] = checkbox.checked;
  await chrome.storage.local.set({ autoApply });
  
  showStatus(checkbox.checked ? '✓ Auto-apply enabled' : 'Auto-apply disabled');
}

async function updateAutoApplyCheckbox() {
  const domain = await getDomain();
  if (!domain) return;
  
  const { autoApply } = await loadSavedConfig();
  const checkbox = document.getElementById('autoApply');
  checkbox.checked = autoApply[domain] || false;
}

async function updateSavedSitesList() {
  const stored = await chrome.storage.local.get('configs');
  const configs = stored.configs || {};
  
  const listContainer = document.getElementById('savedSitesList');
  const section = document.getElementById('savedSitesSection');
  
  const domains = Object.keys(configs);
  
  if (domains.length === 0) {
    section.style.display = 'none';
    return;
  }
  
  section.style.display = 'block';
  listContainer.innerHTML = '';
  
  domains.sort().forEach(domain => {
    const item = document.createElement('div');
    item.className = 'saved-site-item';
    
    const name = document.createElement('span');
    name.className = 'saved-site-name';
    name.textContent = domain;
    
    const actions = document.createElement('div');
    actions.className = 'saved-site-actions';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.title = 'Delete';
    deleteBtn.onclick = async () => {
      const stored = await chrome.storage.local.get(['configs', 'autoApply']);
      const configs = stored.configs || {};
      const autoApply = stored.autoApply || {};
      delete configs[domain];
      delete autoApply[domain];
      await chrome.storage.local.set({ configs, autoApply });
      await updateSavedSitesList();
      showStatus(`Deleted config for ${domain}`);
    };
    
    actions.appendChild(deleteBtn);
    item.appendChild(name);
    item.appendChild(actions);
    listContainer.appendChild(item);
  });
}

// Event Listeners for Save/Load
document.getElementById('saveConfig').addEventListener('click', saveConfig);
document.getElementById('loadConfig').addEventListener('click', loadConfig);
document.getElementById('deleteConfig').addEventListener('click', deleteConfig);
document.getElementById('autoApply').addEventListener('change', toggleAutoApply);

// Initialize on popup open
(async () => {
  currentDomain = await getDomain();
  if (currentDomain) {
    document.getElementById('currentDomain').textContent = currentDomain;
  }
  await updateAutoApplyCheckbox();
  await updateSavedSitesList();
})();


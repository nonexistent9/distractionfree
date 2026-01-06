// Store removed elements for undo functionality
let removedElements = [];
let pickerEnabled = false;
let hoveredElement = null;
let removedSelectors = []; // Track selectors for saving

// Create highlight overlay
const highlightOverlay = document.createElement('div');
highlightOverlay.id = 'df-highlight-overlay';
highlightOverlay.style.cssText = `
  position: absolute;
  border: 2px solid #1a73e8;
  background: rgba(26, 115, 232, 0.08);
  pointer-events: none;
  z-index: 999999;
  display: none;
  box-shadow: 0 0 0 1px rgba(26, 115, 232, 0.2), 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.1s ease;
`;

// Create tooltip
const tooltip = document.createElement('div');
tooltip.id = 'df-tooltip';
tooltip.style.cssText = `
  position: absolute;
  background: #202124;
  color: #ffffff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-weight: 500;
  pointer-events: none;
  z-index: 1000000;
  display: none;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  letter-spacing: 0.02em;
`;

document.body.appendChild(highlightOverlay);
document.body.appendChild(tooltip);

// Element picker functionality
function startPicker() {
  pickerEnabled = true;
  document.body.style.cursor = 'crosshair';
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('click', handleClick, true);
}

function stopPicker() {
  pickerEnabled = false;
  document.body.style.cursor = 'auto';
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('click', handleClick, true);
  highlightOverlay.style.display = 'none';
  tooltip.style.display = 'none';
}

function handleMouseMove(e) {
  if (!pickerEnabled) return;
  
  const element = e.target;
  if (element === highlightOverlay || element === tooltip) return;
  
  hoveredElement = element;
  
  const rect = element.getBoundingClientRect();
  const scrollX = window.scrollX || window.pageXOffset;
  const scrollY = window.scrollY || window.pageYOffset;
  
  highlightOverlay.style.display = 'block';
  highlightOverlay.style.left = (rect.left + scrollX) + 'px';
  highlightOverlay.style.top = (rect.top + scrollY) + 'px';
  highlightOverlay.style.width = rect.width + 'px';
  highlightOverlay.style.height = rect.height + 'px';
  
  // Show tooltip with element info
  const tagName = element.tagName.toLowerCase();
  const className = element.className ? `.${element.className.split(' ').join('.')}` : '';
  const id = element.id ? `#${element.id}` : '';
  
  tooltip.textContent = `${tagName}${id}${className}`;
  tooltip.style.display = 'block';
  tooltip.style.left = (e.clientX + scrollX + 10) + 'px';
  tooltip.style.top = (e.clientY + scrollY + 10) + 'px';
}

function handleClick(e) {
  if (!pickerEnabled) return;
  
  e.preventDefault();
  e.stopPropagation();
  
  if (hoveredElement && hoveredElement !== document.body && hoveredElement !== document.documentElement) {
    removeElement(hoveredElement);
  }
}

// Generate unique CSS selector for an element
function getElementSelector(element) {
  if (element.id) {
    return `#${element.id}`;
  }
  
  if (element.className && typeof element.className === 'string') {
    const classes = element.className.trim().split(/\s+/).filter(c => c);
    if (classes.length > 0) {
      return `${element.tagName.toLowerCase()}.${classes.join('.')}`;
    }
  }
  
  // Use tag name with nth-of-type
  const parent = element.parentNode;
  if (parent) {
    const siblings = Array.from(parent.children).filter(e => e.tagName === element.tagName);
    const index = siblings.indexOf(element);
    if (index !== -1) {
      return `${element.tagName.toLowerCase()}:nth-of-type(${index + 1})`;
    }
  }
  
  return element.tagName.toLowerCase();
}

// Remove element and store for undo
function removeElement(element, selector = null) {
  if (!element || element === document.body || element === document.documentElement) return;
  
  const parent = element.parentNode;
  const nextSibling = element.nextSibling;
  
  // Generate or use provided selector
  const elementSelector = selector || getElementSelector(element);
  
  removedElements.push({
    element: element,
    parent: parent,
    nextSibling: nextSibling,
    selector: elementSelector
  });
  
  // Track selector for saving
  if (!removedSelectors.includes(elementSelector)) {
    removedSelectors.push(elementSelector);
  }
  
  element.remove();
}

// Batch remove elements
function removeElements(elements) {
  let count = 0;
  elements.forEach(element => {
    if (element && element !== document.body && element !== document.documentElement) {
      removeElement(element);
      count++;
    }
  });
  return count;
}

// Smart element detection
function removeImages() {
  const images = document.querySelectorAll('img, picture, svg[class*="image"], [style*="background-image"]');
  return { count: removeElements(Array.from(images)) };
}

function removeVideos() {
  const videos = document.querySelectorAll('video, iframe[src*="youtube"], iframe[src*="vimeo"], iframe[src*="video"]');
  return { count: removeElements(Array.from(videos)) };
}

function removeBanners() {
  const selectors = [
    '[class*="banner"]',
    '[class*="ad-"]',
    '[class*="advertisement"]',
    '[id*="banner"]',
    '[id*="ad-"]',
    '[class*="promo"]',
    '[class*="notification"]',
    'aside[class*="ad"]',
    '[aria-label*="advertisement"]',
    '[data-ad]'
  ];
  
  const elements = document.querySelectorAll(selectors.join(', '));
  return { count: removeElements(Array.from(elements)) };
}

function removeSidebars() {
  const selectors = [
    'aside',
    '[class*="sidebar"]',
    '[id*="sidebar"]',
    '[class*="side-bar"]',
    '[role="complementary"]'
  ];
  
  const elements = document.querySelectorAll(selectors.join(', '));
  return { count: removeElements(Array.from(elements)) };
}

function removeHeaders() {
  const headers = document.querySelectorAll('header, [class*="header"]:not(h1):not(h2):not(h3):not(h4):not(h5):not(h6), [id*="header"], [role="banner"]');
  return { count: removeElements(Array.from(headers)) };
}

function removeFooters() {
  const footers = document.querySelectorAll('footer, [class*="footer"], [id*="footer"], [role="contentinfo"]');
  return { count: removeElements(Array.from(footers)) };
}

// Undo functionality
function undoLast() {
  if (removedElements.length === 0) {
    return { success: false };
  }
  
  const last = removedElements.pop();
  if (last.nextSibling) {
    last.parent.insertBefore(last.element, last.nextSibling);
  } else {
    last.parent.appendChild(last.element);
  }
  
  return { success: true };
}

function restoreAll() {
  let count = 0;
  while (removedElements.length > 0) {
    undoLast();
    count++;
  }
  removedSelectors = []; // Clear tracked selectors
  stopPicker();
  return { count };
}

// Get current selectors for saving
function getSelectors() {
  return { selectors: removedSelectors };
}

// Apply saved selectors
function applySelectors(selectors) {
  if (!selectors || !Array.isArray(selectors)) {
    return { count: 0 };
  }
  
  let count = 0;
  selectors.forEach(selector => {
    try {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        if (element && element !== document.body && element !== document.documentElement) {
          removeElement(element, selector);
          count++;
        }
      });
    } catch (e) {
      console.warn('Invalid selector:', selector, e);
    }
  });
  
  return { count };
}

// Auto-apply saved configuration on page load
async function checkAutoApply() {
  try {
    const url = new URL(window.location.href);
    const domain = url.hostname;
    
    const result = await chrome.storage.local.get(['configs', 'autoApply']);
    const configs = result.configs || {};
    const autoApply = result.autoApply || {};
    
    if (autoApply[domain] && configs[domain]) {
      // Wait a bit for page to load
      setTimeout(() => {
        const applied = applySelectors(configs[domain].selectors);
        if (applied.count > 0) {
          console.log(`DistractionFree: Auto-applied ${applied.count} removals for ${domain}`);
        }
      }, 1000);
    }
  } catch (e) {
    console.error('DistractionFree: Auto-apply error', e);
  }
}

// Run auto-apply on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAutoApply);
} else {
  checkAutoApply();
}

// Message listener
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'startPicker':
      startPicker();
      sendResponse({ success: true });
      break;
    case 'stopPicker':
      stopPicker();
      sendResponse({ success: true });
      break;
    case 'removeImages':
      sendResponse(removeImages());
      break;
    case 'removeVideos':
      sendResponse(removeVideos());
      break;
    case 'removeBanners':
      sendResponse(removeBanners());
      break;
    case 'removeSidebars':
      sendResponse(removeSidebars());
      break;
    case 'removeHeaders':
      sendResponse(removeHeaders());
      break;
    case 'removeFooters':
      sendResponse(removeFooters());
      break;
    case 'undoLast':
      sendResponse(undoLast());
      break;
    case 'restoreAll':
      sendResponse(restoreAll());
      break;
    case 'getSelectors':
      sendResponse(getSelectors());
      break;
    case 'applySelectors':
      sendResponse(applySelectors(request.selectors));
      break;
    default:
      sendResponse({ error: 'Unknown action' });
  }
  return true;
});


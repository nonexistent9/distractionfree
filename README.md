# 🎯 DistractionFree

A lightweight Chrome extension to remove unwanted elements from webpages for cleaner screenshots. Perfect for content creators, designers, and anyone who needs to capture clean, distraction-free screenshots.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-1.0.0-orange)

## Features

- **🖱️ Element Picker**: Click and select any element on a page to remove it
- **⚡ Quick Actions**: One-click removal of common elements:
  - Remove all images
  - Remove all videos
  - Remove banners and ads
  - Remove sidebars
  - Remove headers
  - Remove footers
- **💾 Save & Recall Configurations**: Save your customizations for each website
  - Save element removal preferences per domain
  - Load saved configurations with one click
  - Auto-apply saved configs on page load
  - Manage all saved sites in one place
- **↩️ Undo/Restore**: Undo last removal or restore all removed elements
- **🎨 Visual Feedback**: Hover highlighting and element info tooltips

## Installation

### Quick Install

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/distractionfree.git
   cd distractionfree
   ```

2. **Load the extension in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **"Developer mode"** (toggle in top-right corner)
   - Click **"Load unpacked"**
   - Select the `distractionfree` folder
   - The extension icon should now appear in your toolbar! 🎉

### Optional: Generate Custom Icons

The extension works without custom icons (Chrome uses a default), but you can generate custom ones:

**Option 1: Using Python**
```bash
pip3 install --user Pillow
python3 generate_icons.py
```

**Option 2: Using HTML Tool**
```bash
open create-icons.html
# Click the download buttons to save icon files
```

## How to Use

### Element Picker Mode
1. Click the DistractionFree extension icon in your browser toolbar
2. Click "Start Element Picker"
3. Hover over any element on the page to see it highlighted
4. Click on any element to remove it
5. Click "Stop Element Picker" when done

### Quick Actions
1. Click the extension icon
2. Use any of the quick action buttons to remove all elements of a specific type
3. Examples:
   - "Remove All Images" - removes all `<img>` tags and background images
   - "Remove Banners/Ads" - removes elements with ad-related classes and IDs
   - "Remove Sidebars" - removes all `<aside>` and sidebar elements

### Save & Load Configurations
1. Remove elements you want to hide on a specific website
2. Click "💾 Save for This Site" to save the configuration
3. The configuration is now saved for that domain (e.g., `example.com`)
4. Next time you visit, click "📂 Load Saved Config" to apply it instantly
5. Enable "Auto-apply on page load" checkbox to automatically remove elements when you visit the page

**Managing Saved Sites**
- View all saved sites in the "Saved Sites" section
- Delete configurations you no longer need
- Each site's configuration is stored independently

### Undo/Restore
- **Undo Last**: Restores the last removed element
- **Restore All**: Brings back all removed elements and resets the page

## Tips

- Use the element picker for precise control over what to remove
- Use quick actions for bulk removal of common elements
- Save configurations for frequently visited sites to save time
- Enable auto-apply for sites you screenshot regularly
- You can undo actions if you remove something by mistake
- Saved configurations persist across browser sessions
- Each domain has its own independent configuration
- Works on any website you visit

## Technical Details

- **Manifest Version**: 3
- **Permissions**: activeTab, scripting, storage
- **Storage**: Uses Chrome's local storage API to save configurations
- **Files**:
  - `manifest.json` - Extension configuration
  - `popup.html/css/js` - Extension UI
  - `content.js/css` - Page interaction scripts
  - `README.md` - Documentation
  - `generate_icons.py` - Icon generator script

## Privacy

This extension:
- Runs only on pages where you activate it
- Does NOT collect or send any data
- Does NOT track your browsing
- Works completely locally in your browser
- For personal use only

## Troubleshooting

**Extension not working?**
- Try refreshing the page
- Make sure you've clicked the extension icon and activated a feature
- Check that Developer mode is enabled in `chrome://extensions/`

**Elements not removing?**
- Some pages have protections against DOM manipulation
- Try using element picker for more precise control
- Refresh the page and try again

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to contribute to this project.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built for content creators, designers, and anyone who needs cleaner screenshots
- Inspired by the need for quick, temporary page cleanup
- No tracking, no analytics, no BS - just a tool that works

## Support

If you find this extension useful:
- ⭐ Star this repository
- 🐛 Report bugs in Issues
- 💡 Suggest features
- 🔧 Submit pull requests

---

Made with ❤️ for the screenshot community


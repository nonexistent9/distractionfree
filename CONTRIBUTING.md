# Contributing to DistractionFree

Thank you for your interest in contributing to DistractionFree! This document provides guidelines for contributing to the project.

## How to Contribute

### Reporting Bugs
- Check if the bug has already been reported in Issues
- If not, create a new issue with a clear description
- Include steps to reproduce the bug
- Mention your Chrome version and OS

### Suggesting Features
- Open an issue with the "enhancement" label
- Clearly describe the feature and its use case
- Explain why it would be useful

### Pull Requests
1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Test thoroughly in Chrome
5. Commit your changes with clear messages
6. Push to your fork
7. Open a Pull Request

## Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/distractionfree.git
   cd distractionfree
   ```

2. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the project directory

3. Make your changes and test

4. Reload the extension to see your changes:
   - Go to `chrome://extensions/`
   - Click the refresh icon on DistractionFree

## Code Guidelines

- Keep code clean and well-commented
- Follow existing code style
- Test on multiple websites before submitting
- Ensure no console errors
- Keep the extension lightweight

## File Structure

```
distractionfree/
├── manifest.json       # Extension configuration
├── popup.html/css/js  # Extension popup UI
├── content.js/css     # Page interaction scripts
├── README.md          # Documentation
└── LICENSE            # MIT License
```

## Testing

Before submitting a PR, test:
- Element picker on different websites
- Quick actions (remove images, videos, etc.)
- Save/load functionality
- Auto-apply feature
- Undo/restore functionality

## Questions?

Feel free to open an issue for any questions!


# Security Policy

## Overview

DistractionFree is a client-side Chrome extension that runs entirely in your browser. We take security seriously and appreciate the community's help in identifying vulnerabilities.

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Security Features

- **No Data Collection**: The extension does not collect, transmit, or store any personal data outside your browser
- **Local Storage Only**: All saved configurations are stored locally using Chrome's Storage API
- **No External Requests**: The extension does not make any network requests
- **Minimal Permissions**: Only requests `activeTab`, `scripting`, and `storage` permissions
- **Open Source**: All code is publicly available for review

## Reporting a Vulnerability

If you discover a security vulnerability, please follow these steps:

1. **Do NOT** open a public issue
2. Email the maintainer directly (provide your email in the repository)
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours and work with you to understand and address the issue.

## Security Best Practices for Users

- Only install this extension from trusted sources
- Review the code before installation if you have concerns
- Keep your Chrome browser updated
- Only use the extension on websites you trust
- Be cautious when saving configurations for sensitive sites

## Known Limitations

- The extension can modify the DOM of any webpage you visit (by design)
- Some websites may have Content Security Policies that prevent the extension from working
- Saved configurations are stored in Chrome's local storage (not encrypted)

## Disclosure Policy

- We will confirm the vulnerability within 48 hours
- We will work to fix confirmed vulnerabilities within 30 days
- We will credit reporters (unless they prefer to remain anonymous)
- We will notify users of security updates through release notes

## Contact

For security concerns, please contact: [Add your contact method]

For general issues, use the GitHub Issues page.


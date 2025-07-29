# Keyman 🔑

A simple and secure command-line key management utility for storing and managing sensitive information like API keys, passwords, and other secrets.

## Features

- 🔒 Secure storage of sensitive information
- 🔑 Easy management of keys and secrets
- 📋 List all stored keys
- ➕ Add new keys with encryption
- 👁️ View stored key values
- ❌ Remove existing keys
- 🔄 Multiple storage file support

## Installation

```bash
# Install globally
npm install -g @rxpm/keyman-cli
```

## Usage

### List all keys
```bash
keyman list
```

### Add a new key
```bash
keyman add <key-name>
```
You'll be prompted to enter the key value securely.

### View a key's value
```bash
keyman show <key-name>
```

### Remove a key
```bash
keyman remove <key-name>
```

### Using a custom storage file
```bash
keyman list --filename custom-keys.json
keyman add mykey --filename custom-keys.json
```

## Security

- All key values are encrypted before being stored
- Uses secure password hashing
- No sensitive data is logged

## License

ISC License

## Author

Rajat Sharma
- Email: rajatxt@proton.me
- GitHub: https://github.com/rajatxs

/**
 * File: lib/crypto.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Crypto file
 */

import crypto from 'crypto';

/**
 * Derive a key from a passphrase and salt
 * @param {string} passphrase
 * @param {Buffer} salt
 * @returns {Buffer}
 */
function deriveKey(passphrase, salt) {
    return crypto.pbkdf2Sync(
        passphrase,
        salt,
        100000, // iterations
        32, // key length (32 bytes = 256 bits)
        'sha512',
    );
}

/**
 * Generate a SHA-256 hash of a text
 * @param {string} text
 * @returns {string}
 */
export function sha256(text) {
    return crypto.createHash('sha256').update(text).digest('base64');
}

/**
 * Encrypt a text using AES-256-CBC
 * @param {string} text
 * @param {string} passphrase
 * @returns {string}
 */
export function encryptText(text, passphrase) {
    const salt = crypto.randomBytes(16);
    const key = deriveKey(passphrase, salt);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    let encrypted = cipher.update(text, 'utf8', 'base64');
    encrypted += cipher.final('base64');

    // Store salt + IV + encrypted data
    return salt.toString('base64') + ':' + iv.toString('base64') + ':' + encrypted;
}

/**
 * Decrypt an encrypted text using AES-256-CBC
 * @param {string} encryptedText
 * @param {string} passphrase
 * @returns {string}
 */
export function decryptText(encryptedText, passphrase) {
    const parts = encryptedText.split(':');
    const salt = Buffer.from(parts[0], 'base64');
    const iv = Buffer.from(parts[1], 'base64');
    const encrypted = parts[2];
    const key = deriveKey(passphrase, salt);
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);

    let decrypted = decipher.update(encrypted, 'base64', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}

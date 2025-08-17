/**
 * File: models/Key.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Key model
 */

export class Key {
    name = '';
    value = '';
    hash = '';
    createdAt = new Date();

    /**
     * Parse data to Key object
     * @param {Object} data
     * @returns {Key}
     */
    static parse(data) {
        const key = new Key();

        key.name = String(data.name);
        key.value = String(data.value);
        key.hash = String(data.hash);
        key.createdAt = new Date(data.createdAt);
        return key;
    }
}

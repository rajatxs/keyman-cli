/**
 * File: db/key.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Database file
 */

import store from '../lib/store.js';
import { sha256 } from '../lib/crypto.js';
import { Key } from '../models/Key.js';

export default {
    /**
     * Get a key record by name
     * @param {string} name
     * @returns {Key | null}
     */
    get(name = '') {
        return store.data.keys.find(function (key) {
            return key.name === name;
        });
    },

    /**
     * Get all keys
     * @returns {Key[]}
     */
    findAll() {
        return store.data.keys;
    },

    /**
     * Check if a key record exists by name
     * @param {string} name
     * @returns {boolean}
     */
    exists(name = '') {
        return store.data.keys.some(function (key) {
            return key.name === name;
        });
    },

    /**
     * Insert a new key record
     * @param {string} name
     * @param {string} value
     * @returns {Promise<void>}
     */
    async insert(name = `key_${Date.now()}`, value = '') {
        const key = new Key();
        key.name = name;
        key.value = value;
        key.hash = sha256(value);
        store.data.keys.push(key);
        await store.commit();
    },

    /**
     * Remove a key record by name
     * @param {string} name
     * @returns {Promise<void>}
     */
    async remove(name = '') {
        store.data.keys = store.data.keys.filter(function (key) {
            return key.name !== name;
        });
        await store.commit();
    },
};

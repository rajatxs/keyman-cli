/**
 * File: config.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * Description: Configuration file
 * License: ISC
 */

export default {
    /**
     * Get default root directory
     * @returns {string}
     */
    get defaultRootDir() {
        return process.cwd();
    },

    /**
     * Get default store file
     * @returns {string}
     */
    get defaultStoreFile() {
        return 'keys.json';
    },
};

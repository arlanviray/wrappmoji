import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
    {
        files: ['js/app.src.js'],
        extends: [js.configs.recommended],
        languageOptions: {
            ecmaVersion: 5,
            sourceType: 'script',
            globals: {
                ...globals.browser,
                ...globals.jquery,
                // set in index.php
                _siteURL: 'readonly',
                _siteTitle: 'readonly',
                _sharingDescription: 'readonly',
                // loaded from js/ and the CDN before app.js
                htmlentities: 'readonly',
                Base64: 'readonly',
                ClipboardJS: 'readonly',
                Clipboard: 'readonly',
                Modernizr: 'readonly',
                Detectizr: 'readonly',
                TweenMax: 'readonly',
                TweenLite: 'readonly',
                TimelineMax: 'readonly',
                Power1: 'readonly',
                Power2: 'readonly',
                Power3: 'readonly',
                Power4: 'readonly',
                Back: 'readonly',
                Elastic: 'readonly',
                Linear: 'readonly',
            },
        },
        rules: {
            // the app is one global namespace object
            'no-redeclare': ['error', { builtinGlobals: false }],
        },
    },
]);

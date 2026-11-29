
/*
 * NeverEnding Legacy - Creative Mode for Magix
 * Load AFTER MagixUtils.js and magix.js.
 */

(function () {
    'use strict';

    if (typeof G === 'undefined' || typeof G.AddData !== 'function') {
        throw new Error('[Creative Mode] Game data loader unavailable. Check mod order.');
    }

    function installCreativeMode() {
        if (!G.creativeMode) G.creativeMode = {};

        if (typeof G.creativeMode.enabled !== 'boolean') {
            G.creativeMode.enabled = true;
        }

        function enabled() {
            return G.creativeMode.enabled !== false;
        }

        function patch(name, makeWrapper) {
            var original = G[name];

            if (typeof original !== 'function') {
                console.warn('[Creative Mode] G.' + name + ' unavailable.');
                return;
            }

            if (original.__creativeModePatched) return;

            var wrapped = makeWrapper(original);
            wrapped.__creativeModePatched = true;
            wrapped.__creativeModeOriginal = original;

            G[name] = wrapped;
        }

        // Allow all purchases and construction.
        patch('testCost', function (original) {
            return function () {
                if (enabled()) return true;
                return original.apply(this, arguments);
            };
        });

        // Prevent resource costs.
        patch('doCost', function (original) {
            return function () {
                if (enabled()) return 0;
                return original.apply(this, arguments);
            };
        });

        // Prevent resource losses.
        patch('lose', function (original) {
            return function () {
                if (enabled()) return 0;
                return original.apply(this, arguments);
            };
        });

        // Prevent negative resource gains.
        patch('gain', function (original) {
            return function (what, amount) {
                if (enabled() &&
                    typeof amount === 'number' &&
                    amount < 0) {
                    return 0;
                }

                return original.apply(this, arguments);
            };
        });

        console.log('[Creative Mode] Installed successfully!');
    }

    // Human civilization.
    G.AddData({
        name: 'Creative Mode (Human)',
        author: 'Custom',
        desc: 'Unlimited resources for the Human civilization.',
        engineVersion: 1,
        manifest: 0,
        requires: ['Default dataset*'],
        func: installCreativeMode
    });

    // Elf civilization.
    G.AddData({
        name: 'Creative Mode (Elf)',
        author: 'Custom',
        desc: 'Unlimited resources for the Elf civilization.',
        engineVersion: 1,
        manifest: 0,
        requires: ['Elves*'],
        func: installCreativeMode
    });

    console.log('[Creative Mode] Mod script registered!');
}());

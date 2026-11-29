
/*
 * NeverEnding Legacy - Creative Mode
 * Compatible with the Magix mod structure.
 *
 * Add this file AFTER MagixUtils.js and magix.js in the Use Mods list.
 */

G.AddData({
    name: 'Creative Mode',
    author: 'Custom',
    desc: 'Creative mode: resource costs are free and resources cannot be spent or reduced.',
    engineVersion: 1,
    manifest: 0,
    func: function () {
        // Enabled by default. You can turn it off from the browser console with:
        // G.creativeMode.enabled = false;
        if (!G.creativeMode) G.creativeMode = {};
        if (typeof G.creativeMode.enabled !== 'boolean') {
            G.creativeMode.enabled = true;
        }

        function isCreativeModeEnabled() {
            return !G.creativeMode || G.creativeMode.enabled !== false;
        }

        // Wrap each engine function only once. This avoids stacking wrappers
        // if the game reloads its data or starts another run.
        function patchMethod(methodName, makeWrapper) {
            var original = G[methodName];

            if (typeof original !== 'function') {
                console.warn('[Creative Mode] Could not find G.' + methodName + '().');
                return;
            }

            if (original.__creativeModeWrapper) return;

            var wrapper = makeWrapper(original);
            wrapper.__creativeModeWrapper = true;
            wrapper.__creativeModeOriginal = original;
            G[methodName] = wrapper;
        }

        // Let every purchase/build/research cost check pass.
        patchMethod('testCost', function (original) {
            return function () {
                if (isCreativeModeEnabled()) return true;
                return original.apply(this, arguments);
            };
        });

        // Do not deduct costs when the game completes an action.
        patchMethod('doCost', function (original) {
            return function () {
                if (isCreativeModeEnabled()) return 0;
                return original.apply(this, arguments);
            };
        });

        // Block resource reductions made through the normal loss function.
        patchMethod('lose', function (original) {
            return function () {
                if (isCreativeModeEnabled()) return 0;
                return original.apply(this, arguments);
            };
        });

        // Magix also uses negative G.gain(...) calls to reduce resources.
        patchMethod('gain', function (original) {
            return function (what, amount) {
                if (isCreativeModeEnabled() && typeof amount === 'number' && amount < 0) {
                    return 0;
                }
                return original.apply(this, arguments);
            };
        });

        console.log('[Creative Mode] Loaded successfully. Resource spending is disabled.');
    }
});

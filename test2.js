/*
 * NeverEnding Legacy - Creative Mode for Magix
 * Based on the single-registration G.AddData pattern used by Magix sub-mods.
 * Add this as a separate mod AFTER MagixUtils.js and magix.js.
 */

G.AddData({
    name: 'Creative Mode',
    author: 'Custom',
    desc: 'Unlimited resources: purchases are free and resource losses are prevented.',
    engineVersion: 1,
    manifest: 0,

    func: function () {

        // Public toggle. Enabled by default.
        if (!G.creativeMode) G.creativeMode = {};

        if (typeof G.creativeMode.enabled !== 'boolean') {
            G.creativeMode.enabled = true;
        }

        function creativeModeEnabled() {
            return G.creativeMode.enabled !== false;
        }

        // Prevent this mod from wrapping the same function more than once.
        function patch(name, makeWrapper) {
            var original = G[name];

            if (typeof original !== 'function') {
                console.warn('[Creative Mode] G.' + name + ' was not found.');
                return;
            }

            if (original.__creativeModePatched) return;

            var replacement = makeWrapper(original);
            replacement.__creativeModePatched = true;
            replacement.__creativeModeOriginal = original;

            G[name] = replacement;
        }

        // All resource-cost checks succeed.
        patch('testCost', function (original) {
            return function () {
                if (creativeModeEnabled()) return true;
                return original.apply(this, arguments);
            };
        });

        // Do not deduct costs after an action has passed its cost check.
        patch('doCost', function (original) {
            return function () {
                if (creativeModeEnabled()) return true;
                return original.apply(this, arguments);
            };
        });

        // Keep resources unchanged, but report the requested amount
        // as successfully handled.
        patch('lose', function (original) {
            return function (what, amount) {
                if (
                    creativeModeEnabled() &&
                    typeof amount === 'number' &&
                    amount > 0
                ) {
                    return amount;
                }

                return original.apply(this, arguments);
            };
        });

        // Magix sometimes removes resources using a negative G.gain call.
        patch('gain', function (original) {
            return function (what, amount) {
                if (
                    creativeModeEnabled() &&
                    typeof amount === 'number' &&
                    amount < 0
                ) {
                    return 0;
                }

                return original.apply(this, arguments);
            };
        });

        console.log('[Creative Mode] Loaded and enabled.');
    }
});

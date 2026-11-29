
/*
 * NeverEnding Legacy - Infinite Land
 * Magix compatibility: Human + Elf
 * Version 1.0
 *
 * Load AFTER MagixUtils.js and magix.js.
 */

(function () {
    'use strict';

    if (typeof G === 'undefined' || typeof G.AddData !== 'function') {
        throw new Error('[Infinite Land] Game API unavailable.');
    }

    var LAND_AMOUNT = 1000000000000;

    function installInfiniteLand() {

        if (!G.infiniteLand) G.infiniteLand = {};

        if (typeof G.infiniteLand.enabled !== 'boolean') {
            G.infiniteLand.enabled = true;
        }

        function enabled() {
            return G.infiniteLand.enabled !== false;
        }

        function isLand(what) {
            return what === 'land' ||
                (what && what.name === 'land');
        }

        function patchFunction(name, makeWrapper) {
            var original = G[name];

            if (typeof original !== 'function') {
                console.warn('[Infinite Land] Missing G.' + name);
                return;
            }

            if (original.__infiniteLandPatched) return;

            var replacement = makeWrapper(original);

            replacement.__infiniteLandPatched = true;
            replacement.__infiniteLandOriginal = original;

            G[name] = replacement;
        }

        // Get the actual land resource.
        var land = G.getRes('land');

        if (!land) {
            console.error('[Infinite Land] Land resource not found.');
            return;
        }

        // Store and replace the original land calculation.
        if (!land.__infiniteLandTickPatched) {

            land.__infiniteLandOriginalTick = land.tick;

            land.tick = function (me) {

                if (!enabled()) {
                    if (typeof land.__infiniteLandOriginalTick === 'function') {
                        return land.__infiniteLandOriginalTick.apply(
                            this, arguments
                        );
                    }
                    return;
                }

                // Infinite available building space.
                me.amount = LAND_AMOUNT;
            };

            land.__infiniteLandTickPatched = true;
        }

        // Apply immediately.
        if (enabled()) {
            land.amount = LAND_AMOUNT;
        }

        // Prevent land from being lost.
        patchFunction('lose', function (original) {
            return function (what) {

                if (enabled() && isLand(what)) {
                    return 0;
                }

                return original.apply(this, arguments);
            };
        });

        // Prevent negative land gains.
        patchFunction('gain', function (original) {
            return function (what, amount) {

                if (
                    enabled() &&
                    isLand(what) &&
                    typeof amount === 'number' &&
                    amount < 0
                ) {
                    return 0;
                }

                return original.apply(this, arguments);
            };
        });

        // Remove land from purchase costs, without affecting
        // the other resources required by the purchase.
        patchFunction('doCost', function (original) {
            return function (costs) {

                if (
                    !enabled() ||
                    !costs ||
                    typeof costs !== 'object' ||
                    typeof costs.land !== 'number' ||
                    costs.land <= 0
                ) {
                    return original.apply(this, arguments);
                }

                var adjustedCosts = {};

                for (var key in costs) {
                    if (
                        Object.prototype.hasOwnProperty.call(costs, key) &&
                        key !== 'land'
                    ) {
                        adjustedCosts[key] = costs[key];
                    }
                }

                var args = Array.prototype.slice.call(arguments);
                args[0] = adjustedCosts;

                return original.apply(this, args);
            };
        });

        console.log(
            '[Infinite Land] Enabled! Land: ' + LAND_AMOUNT
        );
    }

    // Human civilization.
    G.AddData({
        name: 'Infinite Land (Human)',
        author: 'Custom',
        desc: 'Provides effectively unlimited land.',
        engineVersion: 1,
        manifest: 0,
        requires: ['Default dataset*'],
        func: installInfiniteLand
    });

    // Elf civilization.
    G.AddData({
        name: 'Infinite Land (Elves)',
        author: 'Custom',
        desc: 'Provides effectively unlimited land.',
        engineVersion: 1,
        manifest: 0,
        requires: ['Elves*'],
        func: installInfiniteLand
    });

    console.log('[Infinite Land] Mod registered!');

}());

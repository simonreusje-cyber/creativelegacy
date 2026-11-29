
/*
 * NeverEnding Legacy - Infinite Land
 * Magix compatibility
 * Version 1.2
 */

G.AddData({
    name: 'Infinite Land',
    author: 'Custom',
    desc: 'Provides effectively unlimited building land.',
    engineVersion: 1,
    manifest: 0,

    // Only requires the Magix Human dataset.
    requires: ['Default dataset*'],

    func: function () {

        var LAND_AMOUNT = 1000000000000;
        var land = G.getRes('land');

        if (!land) {
            console.error('[Infinite Land] Land resource not found!');
            return;
        }

        // Prevent duplicate installation.
        if (land.__infiniteLandInstalled) {
            land.amount = LAND_AMOUNT;
            return;
        }

        // Preserve the original function.
        land.__infiniteLandOriginalTick = land.tick;

        // Override the normal territory-based calculation.
        land.tick = function (me) {
            me.amount = LAND_AMOUNT;
        };

        land.__infiniteLandInstalled = true;

        // Apply immediately.
        land.amount = LAND_AMOUNT;

        console.log('[Infinite Land] Successfully installed!');
        console.log('[Infinite Land] Available land: ' + LAND_AMOUNT);
    }
});

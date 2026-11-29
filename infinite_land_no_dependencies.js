
/*
 * NeverEnding Legacy - Infinite Land
 * Version 1.3
 * No mod dependencies.
 * Load AFTER MagixUtils.js and magix.js.
 */

G.AddData({
    name: 'Infinite Land',
    author: 'Custom',
    desc: 'Provides effectively unlimited land for construction.',
    engineVersion: 1,

    func: function () {

        var LAND_AMOUNT = 1000000000000;
        var land = G.getRes('land');

        if (!land) {
            console.error('[Infinite Land] Land resource not found.');
            return;
        }

        // Replace the normal territory-based land calculation.
        land.tick = function (me) {
            me.amount = LAND_AMOUNT;
        };

        // Apply immediately.
        land.amount = LAND_AMOUNT;

        console.log('[Infinite Land] Successfully installed!');
        console.log('[Infinite Land] Available land: ' + LAND_AMOUNT);
    }
});

console.log('[Infinite Land] Mod registered!');

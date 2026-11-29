
/*
 * NeverEnding Legacy - Infinite Land
 * Version 1.4
 * Dependency: MagixUtils only.
 */

G.AddData({
    name: 'Infinite Land',
    author: 'Custom',
    desc: 'Provides unlimited land for construction.',
    engineVersion: 1,
    manifest: 0,

    requires: ['MagixUtils'],

    func: function () {

        var LAND_AMOUNT = 1000000000000;
        var land = G.getRes('land');

        if (!land) {
            console.error('[Infinite Land] Land not found!');
            return;
        }

        // Replace the normal territory-based land calculation.
        land.tick = function (me) {
            me.amount = LAND_AMOUNT;
        };

        // Set land immediately.
        land.amount = LAND_AMOUNT;

        console.log('[Infinite Land] Successfully installed!');
        console.log('[Infinite Land] Land: ' + LAND_AMOUNT);
    }
});

console.log('[Infinite Land] Registered!');


/*
 * NeverEnding Legacy - Infinite Land
 * Version 2.0
 * NO MOD DEPENDENCIES
 */

G.AddData({
    name: 'Infinite Land',
    author: 'Custom',
    desc: 'Unlimited land for construction.',
    engineVersion: 1,

    func: function () {

        var LAND_AMOUNT = 1000000000000;
        var land = G.getRes('land');

        if (!land) {
            console.error('[Infinite Land] Land resource unavailable!');
            return;
        }

        // Replace the original land calculation.
        land.tick = function (me) {
            me.amount = LAND_AMOUNT;
        };

        // Apply immediately.
        land.amount = LAND_AMOUNT;

        console.log('[Infinite Land] INSTALLED SUCCESSFULLY!');
        console.log('[Infinite Land] Available land: ' + LAND_AMOUNT);
    }
});

console.log('[Infinite Land] Registered successfully!');

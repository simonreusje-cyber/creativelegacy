
/*
 * Neverending Legacy - Creative Mode
 * Compatibility: Vanilla + Magix
 * Version: 1.0.0
 */

if (!window.creativeModeLoaded) {
    window.creativeModeLoaded = true;

    G.AddData({
        name: "Creative Mode",
        author: "Custom",
        desc: "Unlimited resources and free construction.",
        engineVersion: 1,

        func: function () {

            // Prevent resource costs
            if (G.testCost) {
                G.testCost = function () {
                    return true;
                };
            }

            // Prevent resources from being spent
            if (G.doCost) {
                G.doCost = function () {
                    return true;
                };
            }

            // Prevent direct resource losses
            if (G.lose) {
                G.lose = function () {
                    return true;
                };
            }

            // Prevent negative resource gains
            if (G.gain) {
                var originalGain = G.gain;

                G.gain = function (what, amount, context) {
                    if (amount < 0) return true;

                    return originalGain.apply(this, arguments);
                };
            }

            console.log("[Creative Mode] Successfully loaded!");
        }
    });
}

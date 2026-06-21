// ==UserScript==
// @name         ADBLOCK G
// @match        *://*/*
// @grant        none
// @author       Gangtaxxx (twitch.tv/gangtaxxx)
// ==/UserScript==

(function () {
    'use strict';

    // Mots-clés typiques de pubs
    const adKeywords = [
        "ad", "ads", "advert", "advertisement",
        "sponsor", "sponsored",
        "promo", "promotion",
        "banniere", "banner"
    ];

    function isAd(element) {
        if (!element || !element.className) return false;

        const className = element.className.toString().toLowerCase();
        const id = (element.id || "").toLowerCase();

        return adKeywords.some(k =>
            className.includes(k) || id.includes(k)
        );
    }

    function removeAds() {
        const all = document.querySelectorAll("div, section, aside, iframe");

        all.forEach(el => {
            try {
                // supprime si match de classe/id
                if (isAd(el)) {
                    el.remove();
                }

                // supprime iframe suspecte (souvent pub)
                if (el.tagName === "IFRAME") {
                    const src = el.src || "";
                    if (src.includes("ad") || src.includes("doubleclick") || src.includes("ads")) {
                        el.remove();
                    }
                }

            } catch (e) {}
        });
    }

    // Nettoyage initial
    removeAds();

    // Nettoyage continu (sites dynamiques)
    const observer = new MutationObserver(() => {
        removeAds();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    console.log("🧼 Ultra Ad Cleaner actif");
})();

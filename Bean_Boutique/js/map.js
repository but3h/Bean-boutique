// Standalone Google Map script for Sublime Text (replace YOUR_API_KEY with your restricted key)
const GOOGLE_MAPS_API_KEY = "YOUR_API_KEY";
const SHOP_LOCATION = { lat: 16.8409, lng: 96.1735 };
const SHOP_TITLE = "Bean Boutique";

function loadMapsScript(apiKey) {
    return new Promise((resolve, reject) => {
        if (window.google && window.google.maps && window.google.maps.importLibrary) {
            resolve();
            return;
        }
        ((g) => {
            var h, a, k, p = "The Google Maps JavaScript API", c = "google", l = "importLibrary", q = "__ib__", m = document, b = window;
            b = b[c] || (b[c] = {});
            var d = b.maps || (b.maps = {}), r = new Set(), e = new URLSearchParams();
            var u = () => h || (h = new Promise(async (f, n) => {
                await (a = m.createElement("script"));
                e.set("libraries", [...r] + "");
                for (k in g) e.set(k.replace(/[A-Z]/g, (t) => "_" + t[0].toLowerCase()), g[k]);
                e.set("callback", c + ".maps." + q);
                a.src = "https://maps." + c + "apis.com/maps/api/js?" + e;
                d[q] = f;
                a.onerror = () => (h = n(Error(p + " could not load.")));
                a.nonce = m.querySelector("script[nonce]")?.nonce || "";
                m.head.append(a);
            }));
            if (d[l]) {
                resolve();
            } else {
                d[l] = (f, ...n) => r.add(f) && u().then(() => d[l](f, ...n));
                resolve();
            }
        })({ key: apiKey, v: "weekly" });
        setTimeout(() => resolve(), 50);
    });
}

async function initBeanBoutiqueMap() {
    const container = document.getElementById("beanBoutiqueMap");
    if (!container) return;

    if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === "YOUR_API_KEY") {
        container.innerHTML =
            '<div class="h-100 d-flex flex-column align-items-center justify-content-center text-center p-4 bg-light">' +
            '<p class="fw-semibold mb-1">Google Map Placeholder</p>' +
            '<p class="small text-muted mb-3">Replace <code>YOUR_API_KEY</code> in <code>js/map.js</code> with your restricted Google Maps API key.</p>' +
            '<a class="btn btn-sm bb-btn-navy" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=' +
            SHOP_LOCATION.lat + "," + SHOP_LOCATION.lng + '">Open in Google Maps</a>' +
            "</div>";
        return;
    }

    try {
        await loadMapsScript(GOOGLE_MAPS_API_KEY);
        const [{ Map, InfoWindow }, { AdvancedMarkerElement }] = await Promise.all([
            google.maps.importLibrary("maps"),
            google.maps.importLibrary("marker"),
        ]);

        const map = new Map(container, {
            center: SHOP_LOCATION,
            zoom: 12,
            mapId: "DEMO_MAP_ID",
            gestureHandling: "cooperative",
            mapTypeControl: false,
            internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
        });

        const marker = new AdvancedMarkerElement({
            map: map,
            position: SHOP_LOCATION,
            title: SHOP_TITLE,
        });

        const infoWindow = new InfoWindow({
            content: "<strong>" + SHOP_TITLE + "</strong><br>Specialty Coffee &amp; Roastery &middot; Yangon, Myanmar",
        });

        marker.addEventListener("click", () => infoWindow.open({ anchor: marker, map: map }));
        infoWindow.open({ anchor: marker, map: map });
    } catch (err) {
        console.error("Map failed to load:", err);
    }
}

document.addEventListener("DOMContentLoaded", initBeanBoutiqueMap);

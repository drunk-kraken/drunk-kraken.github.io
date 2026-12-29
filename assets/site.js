(function () {
  "use strict";
  var endpoint = "https://abacus.jasoncameron.dev/hit/drunk-kraken.github.io/";

  function hit(event) {
    if (location.hostname !== "drunk-kraken.github.io") return;
    var day = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
    fetch(endpoint + event + "-home-" + day, {
      method: "GET", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer"
    }).catch(function () {});
  }

  function expirePromo() {
    if (Date.now() < Date.parse("2027-01-12T02:59:00Z")) return;
    document.querySelectorAll("[data-bloodlaunch]").forEach(function (el) {
      el.hidden = true;
      el.style.display = "none";
    });
  }
  expirePromo();

  // Carry a recognized incoming campaign into the existing Blood sites.
  var aliases = {
    x:"x", devto:"devto", hashnode:"hashnode",
    harbor:"harbor", bloodharbor:"harbor", bloodbyexample:"harbor", brimstone:"harbor",
    discord:"discord", "blood-discord":"discord",
    newsletters:"newsletters", newsletter:"newsletters", "state-of-blood":"newsletters", stateofblood:"newsletters",
    reddit:"reddit", quora:"quora"
  };
  var params = new URLSearchParams(location.search);
  var incoming = params.get("utm_source");
  if (incoming !== null) {
    try {
      if (Object.prototype.hasOwnProperty.call(aliases, incoming)) {
        var content = params.get("utm_content");
        sessionStorage.setItem("drunk-kraken-acquisition", JSON.stringify({
          channel: aliases[incoming],
          content: typeof content === "string" && /^[a-z0-9-]{1,24}$/.test(content) ? content : ""
        }));
      } else {
        sessionStorage.removeItem("drunk-kraken-acquisition");
      }
    } catch (e) {}
  }

  hit("visits");

  function countStoreClick(event) {
    var a = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!a) return;
    var host;
    try { host = new URL(a.href, location.href).hostname; } catch (e) { return; }
    if (["whop.com", "www.whop.com", "blueprintkits.gumroad.com", "apify.com", "hotmart.com", "pay.hotmart.com"].indexOf(host) !== -1) {
      hit("clicks");
    }
  }
  document.addEventListener("click", countStoreClick, true);
  document.addEventListener("auxclick", function (event) {
    if (event.button === 1) countStoreClick(event);
  }, true);
})();

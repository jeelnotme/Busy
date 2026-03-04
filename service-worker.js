self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open("busy-balance-cache").then(function(cache) {
      return cache.addAll(["index.html"]);
    })
  );
});

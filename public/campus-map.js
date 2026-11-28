"use strict";
// Bounds of the local street maps, rendered from OpenStreetMap in Web Mercator.
const campusNeighborhoods = [
  ["myas", [55.75705, 37.625], [55.76605, 37.641]],
  ["pok", [55.75, 37.641], [55.759, 37.657]],
  ["bas", [55.7625, 37.655], [55.7715, 37.671]],
  ["shab", [55.71568, 37.5999], [55.72468, 37.6159]],
  ["tal", [55.7985, 37.403], [55.8075, 37.419]],
];

function createCampusMap(element, card, places, assetRoot, onPreview) {
  const map = L.map(element, {
    zoomControl: false, attributionControl: false, minZoom: 10, maxZoom: 19,
    zoomAnimation: false, markerZoomAnimation: false,
  });
  L.control.zoom({ position: "bottomright", zoomInTitle: "Приблизить", zoomOutTitle: "Отдалить" }).addTo(map);
  const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, updateWhenIdle: true,
  });
  const neighborhoods = campusNeighborhoods.map(([name, sw, ne]) => {
    const bounds = L.latLngBounds(sw, ne);
    return { bounds, image: L.imageOverlay(new URL("map-" + name + ".webp", assetRoot).href, bounds) };
  });
  function updateStreets() {
    const bounds = map.getBounds();
    const detailed = map.getZoom() >= 15;
    for (const area of neighborhoods) {
      if (detailed && bounds.intersects(area.bounds)) area.image.addTo(map);
      else area.image.remove();
    }
    if (detailed && neighborhoods.some((area) => area.bounds.contains(bounds))) streets.remove();
    else streets.addTo(map);
  }
  const pins = new Map();
  function pinIcon(active) {
    const size = active ? 54 : 30;
    return L.divIcon({ className: active ? "campus-pin active" : "campus-pin",
      html: '<span><svg aria-hidden="true"><use href="#i-utensils"></use></svg></span>',
      iconSize: [size, size], iconAnchor: [size / 2, size + 5],
    });
  }
  for (const place of places) {
    const marker = L.marker(place.coordinates, { icon: pinIcon(false), title: place.title,
      alt: place.title, autoPanOnFocus: false }).addTo(map);
    marker.on("click", () => onPreview(place));
    pins.set(place.id, marker);
  }
  let current;
  function center() {
    if (!current || !element.isConnected || card.hidden) return;
    map.invalidateSize({ pan: false });
    const scene = element.getBoundingClientRect();
    const panel = card.getBoundingClientRect();
    const beside = matchMedia("(min-width: 760px)").matches;
    const x = beside ? (panel.right - scene.left + scene.width) / 2 : scene.width / 2;
    const y = beside ? scene.height * .5 : Math.max(76, (panel.top - scene.top) * .56 + 20);
    const zoom = 17;
    const centerPoint = map.project(current.coordinates, zoom)
      .add([scene.width / 2 - x, scene.height / 2 - y]);
    map.setView(map.unproject(centerPoint, zoom), zoom, { animate: false });
    updateStreets();
  }
  map.on("moveend", updateStreets);
  const resize = new ResizeObserver(center);
  resize.observe(element);
  resize.observe(card);
  return {
    select(place) {
      if (current) pins.get(current.id).setIcon(pinIcon(false)).unbindTooltip().setZIndexOffset(0);
      current = place;
      const label = document.createElement("span");
      label.textContent = place.title;
      pins.get(place.id).setIcon(pinIcon(true)).setZIndexOffset(1000)
        .bindTooltip(label, { permanent: true, className: "campus-pin-label", direction: "bottom", offset: [0, 7] });
      center();
    },
    destroy() { resize.disconnect(); map.remove(); },
  };
}

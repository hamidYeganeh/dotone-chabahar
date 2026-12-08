import type { StyleSpecification } from "maplibre-gl";

import routes from "@lib/chabahar-road-routes.json";

// Offline OpenStreetMap water geometry from OpenFreeMap regional tiles.
const roads = Object.values(routes).flatMap((hotel) =>
  Object.values(hotel).map((route) => route.points),
);
export const mockMapStyle: StyleSpecification = {
  version: 8,
  sources: {
    water: {
      type: "geojson",
      data: "/chabahar-water.geojson",
      attribution:
        '<a href="https://openfreemap.org/">OpenFreeMap</a> ? <a href="https://openmaptiles.org/">OpenMapTiles</a> ? &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    },
    roads: {
      type: "geojson",
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      data: { type: "MultiLineString", coordinates: roads },
    },
  },
  layers: [
    {
      id: "land",
      type: "background",
      paint: { "background-color": "#eeeee5" },
    },
    {
      id: "sea",
      type: "fill",
      source: "water",
      paint: { "fill-color": "#a5dffc" },
    },
    {
      id: "road-edge",
      type: "line",
      source: "roads",
      paint: { "line-color": "#d5d3c8", "line-width": 7 },
    },
    {
      id: "roads",
      type: "line",
      source: "roads",
      paint: { "line-color": "#ffffff", "line-width": 5 },
    },
  ],
};

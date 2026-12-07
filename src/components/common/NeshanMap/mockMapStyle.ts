import type { StyleSpecification } from "maplibre-gl";

// Simplified coastline and roads for the offline Chabahar demo.
const shoreline = [
  [59, 25.3],
  [60.31, 25.35],
  [60.39, 25.38],
  [60.42, 25.42],
  [60.51, 25.45],
  [60.59, 25.4],
  [60.61, 25.34],
  [60.62, 25.31],
  [60.62, 25.27],
  [60.74, 25.25],
  [61.1, 25.17],
  [61.5, 25.13],
  [62, 25.1],
];
const roads = [
  [
    [60.38, 25.44],
    [60.46, 25.43],
    [60.58, 25.43],
    [60.64, 25.36],
    [60.64, 25.3],
    [60.67, 25.307],
    [60.81, 25.28],
    [61.09, 25.23],
    [61.18, 25.15],
    [61.5, 25.17],
  ],
  [
    [60.31639, 25.35806],
    [60.39, 25.37],
    [60.46, 25.43],
  ],
  [
    [60.622738, 25.322435],
    [60.63, 25.322],
    [60.64, 25.32],
  ],
  [
    [60.6263, 25.3093],
    [60.632, 25.311],
    [60.64, 25.31],
  ],
  [
    [60.63, 25.322],
    [60.632, 25.311],
    [60.633, 25.3],
    [60.641, 25.292],
  ],
];
export const mockMapStyle: StyleSpecification = {
  version: 8,
  sources: {
    water: {
      type: "geojson",
      data: {
        type: "Polygon",
        coordinates: [[...shoreline, [62, 23], [59, 23], shoreline[0]]],
      },
    },
    roads: {
      type: "geojson",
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

import { MapConfig } from './types';

export const MAP_CONFIG: MapConfig = {
  provider: 'openfreemap',
  styleUrl:
    process.env.NEXT_PUBLIC_MAP_STYLE_URL ||
    'https://tiles.openfreemap.org/styles/liberty',
  attribution:
    '&copy; <a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
  minZoom: 4.5,
  maxZoom: 20,
  worldCopies: false,
  // Restrict map panning/zooming to India's geographic premises [west, south, east, north]
  maxBounds: [67.0, 6.0, 98.0, 38.0],
};

export function getMapConfig(): MapConfig {
  return MAP_CONFIG;
}

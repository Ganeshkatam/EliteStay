'use client';

import React, { useCallback } from 'react';
import Map, {
  NavigationControl,
  ViewStateChangeEvent,
} from 'react-map-gl/maplibre';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useSearchData } from '../../context/SearchProvider';
import { getMapConfig } from '@/lib/maps';
import { MapViewport } from '../../hooks/useMapSearch';

if (
  typeof window !== 'undefined' &&
  typeof maplibregl.setWorkerUrl === 'function'
) {
  maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs?v=6.14.0');
}

interface MapCanvasProps {
  children: React.ReactNode;
  onViewportChange: (vp: MapViewport) => void;
}

export function MapCanvas({ children, onViewportChange }: MapCanvasProps) {
  const { map } = useSearchData();
  const mapConfig = getMapConfig();

  // Fallback to neutral India view and clamp coordinates inside configured premises
  const rawLat = map.centerLat ?? 20.5937;
  const rawLng = map.centerLng ?? 78.9629;
  const bounds = mapConfig.maxBounds;
  const initialLat = bounds
    ? Math.min(Math.max(rawLat, bounds[1]), bounds[3])
    : rawLat;
  const initialLng = bounds
    ? Math.min(Math.max(rawLng, bounds[0]), bounds[2])
    : rawLng;
  const initialZoom = Math.max(
    mapConfig.minZoom,
    map.zoom ?? (map.centerLat != null ? 12 : 4.5)
  );

  const handleMapMove = useCallback(
    (evt: ViewStateChangeEvent) => {
      const bounds = evt.target.getBounds();
      if (!bounds) return;
      const center = evt.target.getCenter();

      onViewportChange({
        center: {
          lat: center.lat,
          lng: center.lng,
        },
        zoom: evt.target.getZoom(),
        bounds: {
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest(),
        },
      });
    },
    [onViewportChange]
  );

  return (
    <Map
      mapLib={maplibregl}
      initialViewState={{
        longitude: initialLng,
        latitude: initialLat,
        zoom: initialZoom,
      }}
      mapStyle={mapConfig.styleUrl as string}
      minZoom={mapConfig.minZoom}
      maxZoom={mapConfig.maxZoom}
      maxBounds={mapConfig.maxBounds}
      onMoveEnd={handleMapMove}
      fadeDuration={0}
      renderWorldCopies={false}
      maxTileCacheSize={150}
      reuseMaps={true}
      style={{ width: '100%', height: '100%' }}
    >
      <NavigationControl position="top-right" />
      {children}
    </Map>
  );
}

import React from "react";
import {
  LayersControl,
  MapContainer,
  Marker,
  TileLayer,
  useMap,
} from "react-leaflet";
const Layers = () => {
  return (
    <LayersControl>
      {/* 1. basemap */}
      <LayersControl.BaseLayer name="OSM" checked>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </LayersControl.BaseLayer>
      {/* 2. basemap */}
      <LayersControl.BaseLayer name="WorldImagery">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="  https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}
      "
        />

        <LayersControl.Overlay name="Test" checked>
          <Marker position={[13, 101]}></Marker>
        </LayersControl.Overlay>
      </LayersControl.BaseLayer>
    </LayersControl>
  );
};

export default Layers;

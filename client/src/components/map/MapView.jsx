import React from "react";
import { LayersControl, MapContainer, TileLayer, useMap } from "react-leaflet";
import 'leaflet/dist/leaflet.css'

const MapView = () => {
  return (
    <div className="flex-1">
     
      <MapContainer className="h-full" center={[13, 100]} zoom={7} scrollWheelZoom={true}>
     <LayersControl>
      {/* 1. basemap */}
      <LayersControl.BaseLayer name="OSM" checked>
         <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </LayersControl.BaseLayer>
      </LayersControl> 
       
      </MapContainer>
    </div>
  );
};

export default MapView;

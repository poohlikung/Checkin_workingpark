import React from "react";
import {
  LayersControl,
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Layers from "./Layers";
const ClickToAdd = ({ onPick, adding }) => {
  // fnbody
  const map = useMapEvents({
    click(e) {
      // map.flyTo(e.latlng,10)
      if (adding) onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return;
};
const MapView = ({ onPick, adding }) => {
  const center = [13, 100];
  console.log(adding);
  return (
    <div className="flex-1">
      <MapContainer
        className="h-full"
        center={center}
        zoom={7}
        scrollWheelZoom={true}
      >
        <Layers />
        <ClickToAdd onPick={onPick} adding={adding} />
      </MapContainer>
    </div>
  );
};

export default MapView;

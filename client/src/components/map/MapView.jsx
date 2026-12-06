import React from "react";
import {
  CircleMarker,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Layers from "./Layers";
import useDutyStore from "../../store/useDutyStore";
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
  const location = useDutyStore((s) => s.location);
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
        {
          location.map((item)=>{
            return <Marker key={item.id} position={[item.lat,item.lng]}>
           <Popup>
            <div className="font-semibold text-gray-700">
              {item.name}
              <div className="font-semibold text-gray-700">{item.lat}, {item.lng}</div>
            </div>
           </Popup>
           <Tooltip direction="center">
            {item.name}
           </Tooltip>
            </Marker>
          })
        }
      </MapContainer>
    </div>
  );
};

export default MapView;

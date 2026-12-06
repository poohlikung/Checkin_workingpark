import React, { useEffect, useState } from "react";
import PersonList from "./components/people/PersonList";
import Header from "./components/layout/Header";
import LocationList from "./components/locations/LocationList";
import MapView from "./components/map/MapView";
import axios from "axios";
import useDutyStore from "./store/useDutyStore";
const App = () => {
  // JS
  const [adding, setAdding] = useState(false);

  const fetchAll = useDutyStore((state) => state.fetchAll);
  useEffect(() => {
    // console.log("hello world")
    fetchAll();
  }, []);

  const onPick = (lat, lng) => {
    // fn body
    console.log(lat, lng);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <PersonList />

      <div className="flex flex-col flex-1">
        <Header adding={adding} setAdding={setAdding} />
        <div className="flex flex-1 overflow-hidden">
          <MapView onPick={onPick} adding={adding} />
          <LocationList />
        </div>
      </div>
    </div>
  );
};

export default App;

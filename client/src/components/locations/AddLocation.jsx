import React, { useState } from "react";
import useDutyStore from "../../store/useDutyStore";

const AddLocation = ({ lat, lng, adding, setAdding, setPending }) => {
  // js
  const [name, setName] = useState("");
  const addLocation = useDutyStore((s) => s.addLocation);
  const hdlAddLocation = async () => {
    await addLocation(lat, lng, name);
    setAdding(false);
    setPending(null);
  };

  const hdlCancel = () => {
    setAdding(false);
    setPending(null);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]">
      <div className="bg-white p-6 rounded-2xl shadow-2xl border w-96">
        <h3 className="text-xl text-gray-500 mb-2">เพิ่มจุดเข้าเวรใหม่</h3>
        <div className="text-xs mb-3">
          Lat: {lat.toFixed(6)}, Lng: {lng.toFixed(6)}
        </div>
        <input
          className="w-full border-gray-500 mb-2 border rounded-2xl px-4 py-4
        focus:outline-none focus:ring-blue-500 focus:ring-2"
          autoFocus
          placeholder="Input Name"
          type="text"
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex gap-4">
          <button
            disabled={!name.trim()}
            onClick={hdlAddLocation}
            className="disabled:cursor-not-allowed flex-1 bg-green-700 py-3 shadow-2xl hover:bg-green-900 rounded-2xl text-white text-semibold"
          >
            Save
          </button>
          <button
            onClick={hdlCancel}
            className="flex-1 bg-red-700 py-3 shadow-2xl rounded-2xl hover:bg-red-900 text-white text-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddLocation;

// library global state
import { create } from "zustand";
// api axios before
import { api } from "../lib/api";

// object ที่มารองรับไว้
const dutyStore = (set, get) => ({
  personnel: [],
  location: [],
  assignments: [],
  selectedLocationId: null,
  // ฟังก์ชั่นที่เราทำไว้ เป็นการดึงทุกคนเข้ามาใส่ไว้ในตัวแปรที่เราสร้างไว้ก่อนหฟน้า พร้อมส่ง
  // personnel path ไปหา api.js เพื่อให้ axios ไปหามาให้
  fetchAll: async () => {
    try {
      const personnel = await api.get("/personnel");
      const locations = await api.get("/locations");
      const assignments = await api.get("/locationPersonnel");
      // set ตัวแปรที่เราสร้า่งมให้ = personnel from axios
      set({
        personnel: personnel,
        location: locations,
        assignments:assignments,
      });
    } catch (error) {
      console.log(error);
    }
  },
  addLocation: async (lat, lng, name) => {
    // fnbody
    try {
      await api.post("/locations", {
        name,
        lat,
        lng,
        maxCapacity: 5,
      });
      await get().fetchAll();
    } catch (error) {
      console.log("error_location:", error);
    }
  },
  assignPerson: async (personId, locationId) => {
    // fn body
    try {
      console.log(personId, locationId);
      const res = await api.post("/locationPersonnel", {
        personId,
        locationId,
      });
    } catch (error) {
      console.log(error);
    }
  },

  kaika: "tam",
  jukkru: () => console.log("Hello!!!!"),
});
// Globalstate set
const useDutyStore = create(dutyStore);

export default useDutyStore;

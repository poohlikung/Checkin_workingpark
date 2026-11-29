import { create } from "zustand";

const dutyStore = () => ({
  personnel: [],
  location:[],
  assignments:[],
  selectedLocationId:null,
  
  kaika: "tam",
  jukkru: () => console.log("Hello!!!!"),
});

const useDutyStore = create(dutyStore);

export default useDutyStore
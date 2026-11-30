import React, { useEffect } from "react";
import useDutyStore from "../../store/useDutyStore";

const PersonList = () => {
// เรีัยกใช้ตัวแปรมาเก็บไว้ใน person จาก global state
  const person = useDutyStore((state) => state.personnel);

  console.log(person);

  return <div className="w-80 bg-white overflow-y-auto">PersonList</div>;
};

export default PersonList;

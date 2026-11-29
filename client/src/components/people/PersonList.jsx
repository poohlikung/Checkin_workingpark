import React, { useEffect } from "react";
import useDutyStore from "../../store/useDutyStore";

const PersonList = () => {
  const kaikar = useDutyStore((state)=>state.jukkru);
  const person = useDutyStore((state)=>state.kaika);
  
  useEffect(()=>console.log(kaikar()),[])
  useEffect(()=>console.log(person),[])
  

  return <div className="w-80 bg-white overflow-y-auto">PersonList</div>;
};

export default PersonList;

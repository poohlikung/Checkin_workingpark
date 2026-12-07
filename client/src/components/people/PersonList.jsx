import React, { useEffect } from "react";
import useDutyStore from "../../store/useDutyStore";
import { Users, AlarmClockPlus } from "lucide-react";
const PersonList = () => {
  // เรีัยกใช้ตัวแปรมาเก็บไว้ใน person จาก global state
  const person = useDutyStore((state) => state.personnel);

  const onDragStart = (e,personId) =>{
    console.log(e,personId)
    e.dataTransfer.setData('text/plain',personId)
  }

  return (
    <div className="w-80 bg-white overflow-y-auto">
      <div className="p6 border-b border-gray-200">
        <div className="flex item-center gap-3 mb-2">
          <Users className="text-blue-500" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">List Admin</h2>
        </div>
        <p className="text-sm text-gray-500">Drag to point</p>
      </div>

      <div className="p-4 space-y-2">
        {person.map((item) => {
          return (
            <div
            key={item.id}
            draggable={true}
            onDragStart={(e)=> onDragStart(e,item.id)}
              className="flex items-center gap-3 p-3
      bg-blue-100 border border-blue-300 rounded-md
      cursor-move hover:scale-105"
            >
              <div className="text-3xl">{item.avatar}</div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800">{item.name}</div>
                <div className="text-xs text-gray-500">{item.position}</div>
              </div>
              <div className="text-gray-500">
                <AlarmClockPlus />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonList;

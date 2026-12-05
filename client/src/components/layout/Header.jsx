import React, { useEffect } from "react";
import {Plus, X} from "lucide-react"
const Header = ({adding,setAdding}) => {
  // JS
  // useEffect(()=>console.log(adding),[adding])
  
  
  return (
    <div
      className="p-4 bg-white shadow-lg border-b
    border-gray-200
    "
    >
      <div className="flex justify-between">
        <h2 className="text-2xl font-semibold text-gray-700">ระบบจัดการเวรประจำจุด</h2>
        <button onClick={()=>setAdding((prev)=>!prev)} className={`text-white flex rounded-lg item-center gap-2 p-3
          ${
            adding
            ? "bg-red-500 hover:bg-red-900 " : "bg-green-500 hover:bg-green-900"
          }
          `}>
            {
              adding
              ? (<><X size={22}/> ยกเลิก</>)
              : (<><Plus/>เพิ่มจุดเวร</>)
            }
         
          </button>
         
      </div>
          {
            adding &&  <div className="mt-2 text-sm text-amber-600 bg-amber-100 p-3 border rounded-lg">คลิกบนแผนที่เพื่อเพิ่มเข้าเวร</div>
          }
    </div>
  );
};

export default Header;

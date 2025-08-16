import React, { useState } from "react";
import img from "../assets/Emblem.png";
import img1 from "../assets/Lunara.png";
import img2 from "../assets/circle.jpg";

import {
  Bolt,
  ChartColumnDecreasing,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Landmark,
  LaptopMinimal,
  ListCollapse,
  RotateCw,
  Search,
  ShoppingBag,
  Sun,
  Users,
  ZoomIn,
} from "lucide-react";
import Nav from "../Component/Nav";
import { ChartBarInteractive } from "../Component/ui/chartbar";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../Component/ui/Table";
import TableData from "../Component/common/TableData";
import { useMyContext } from "../context/UserContext";
import { DatePickerDemo } from "../Component/ui/date";
const Home = () => {
  const [selctedItem, setselctedItem] = useState(1);
  const [ls, setLs] = useState(1)
  const [text, setText] = useState("")
  const {name,setname} = useMyContext()
  const {name1,setname1} = useMyContext()
 
 
  const upperNav = [
    {
      id: 1,
      name: "Runway Overview",
      icon: <ChartColumnDecreasing />,
    },
    {
      id: 2,
      name: "Financial Health",
      icon: <LaptopMinimal />,
    },
    {
      id: 3,
      name: "Data Source",
      icon: <ListCollapse />,
    },
  ];
const list1 = [
  {
    id:1,
    name:"Sample scenario",
    icon:<ChartNoAxesCombined/>
  },
  {
    id:2,
    name:"B2B SaaS Ravenue",
    icon:<ChartNoAxesCombined/>
  }
];
  return (
    <div>
      <div className="h-screen w-full flex  bg-black">
        <div className="w-[360px]  border-r flex justify-between border-[#212121] bg-[#111111] ">
          <div className="flex flex-col w-full justify-between">
            <div className="flex flex-col">
              <div className="flex flex-col   border-b border-[#252525] p-[24px] gap-[32px]">
                <div className="flex  gap-[24px] items-center">
                  <img src={img} alt="" className="h-[19px] w-[19px]" />
                  <img src={img1} alt="" className="h-[11px] w-[72px]" />
                </div>
                <div className="flex flex-col gap-[8px]">
                  {upperNav?.map((item, index) => (
                    <div
                      onClick={() => {setselctedItem(item.id)
                               setname(item.name)
                      }
                      }
                      className={`flex cursor-pointer ${
                        item.id == selctedItem && "bg-[#5F5F5F]"
                      } pt-[6px] pr-[8px] pl-2 pb-2 gap-2 `}
                    >
                      <div className="text-white">{item.icon}</div>
                      <h1 className="text-4 w-full font-normal text-white">
                        {item?.name}
                      </h1>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col p-[24px] gap-[16px] ">
                <div className="flex justify-between">
                  <div className="text-[12px] w-full font-normal text-[#9B9B9B]">
                    Linked Scenarios
                  </div>
                  <button className="flex h-[28px] w-[28px] rounded-[8px] p-1 gap-2 bg-[#303030] items-center ">
                    {" "}
                    <ZoomIn className="text-white" />
                  </button>
                </div>
                <div className="flex flex-col gap-[4px]">
                
                      <div className="flex flex-col gap-[8px]">
                          {
                    list1?.map((item1,index)=>(
  
                      <div onClick={()=>{
                        setLs(item1.id)
                        setname1(item1.name)
                      }} className = {  ` cursor-pointer flex pt-[6px] pr-[8px] pl-2 pb-2 gap-2 rounded-[4px] ${item1.id == ls ?" bg-[#5F5F5F] text-white" :"text-black bg-[#303030]"} `} >
                      <button className="flex h-[28px] w-[28px] rounded-[8px] p-1 gap-2 bg-[#5F5F5F] items-center ">
                        {" "}
                        <ChartNoAxesCombined className="text-white" />
                      </button>
                      <h1 className="text-4 w-full font-normal ">
                       {item1.name}
                      </h1>
                    </div>
                    ))
                  }
                   
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-4 p-6 border-t border-[#212121]">
              <div className="flex gap-3 pt-2 pb-2">
                <div className="text-[#9B9B9B] flex  gap-[8px] text-center  ">
                  <Landmark />
                  <div className="w-full text-[14px] font-medium ">
                    Lunara Banking
                  </div>
                </div>
              </div>
              <div className="w-full flex items-center gap-3">
                <div className="w-full text-[#9B9B9B] flex gap-2 text-center">
                  <Sun />
                  <div className="w-full text-[14px] font-medium ">
                    Upgrade to plus{" "}
                  </div>
                </div>
                <button className=" rounded-[24px] border border-[#DC6803] bg-[#F790091A] py-[7px] px-2  flex items-center ">
                  <h1 className="text-[#E6E6E6] font-medium text-xs">New</h1>
                </button>
              </div>
              <div className="w-full flex justify-between items-center p-2 rounded-[4px] bg-[#212121]">
                <div className="flex gap-[10px] items-center">
                  <img
                    src={img2}
                    alt=""
                    className="size-[32px] rounded-[200px]"
                  />
                  <div className="w-full flex flex-col gap-2   pb-2 ">
                    <h1 className="w-full font-medium text-[14px] text-[#FFFFFF]">
                      Solace
                    </h1>
                    <h1 className="w-full  font-medium text-[14px] text-[#9B9B9B]">
                      Salena James
                    </h1>
                  </div>
                </div>
                <button className="  text-[#5F5F5F]">
                  {" "}
                  <ChevronUp />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col  w-full">
          <Nav />
          <div className="border-b border-[#212121] bg-[#111111] flex justify-between py-2 px-10">
            <div className="flex gap-[24px]">
              <div className="border-r border-[#303030] pr-[24px] gap-[8px]">
                <h1 className="text-[16px] font-medium text-[#9B9B9B]">
                  Projected runway:{" "}
                  <span className="text-[#E6E6E6] font-medium">18</span>
                </h1>
              </div>
              <div className="flex gap-1 text-[16px] text-[#80A3FF] font-semibold">
                <ShoppingBag />
                <div className="">Starting date, Jan ‘22, 2023</div>
           
                <ChevronDown />
              </div>
            </div>
            <div className="flex gap-4 justify-between items-center">
              <div className="flex text-center size-8  items-center justify-center rounded-[200px] bg-[#403528]">
                <h1 className="font-semibold text-[14px] text-[#FFC47F]">BS</h1>
              </div>
              <div className="relative flex text-center size-8  items-center justify-center rounded-[200px] bg-[#354C28]">
                <h1 className="  font-semibold text-[14px]  text-[#FFC47F]">
                  AT
                </h1>
                <div className="absolute bottom-1 right-0  h-[8px] w-[8px]  rounded bg-[#61D47A] border-[1.5px] border-[#111111]"></div>
              </div>
              <div className=" gap-2 py-[9px] px-[12px] rounded-[8px] bg-[#383838]">
                <div className="w-full flex gap-2  items-center text-[14px] font-medium text-[#FFFFFF]">
                  <Users />
                  <div className="">Share</div>
                </div>
              </div>
              <div className="h-full border border-[#212121]"></div>
              <EyeOff className="text-[#838383] " />
              <RotateCw className="text-[#838383] " />
              <Bolt className="text-[#838383] " />
            </div>
          </div>
          <ChartBarInteractive />
          <div className="w-full flex border-t border-b pl-10 pr-10 bg-[#111111] border-[#212121]">
            <div className="w-1/3 flex gap-[4px] items-center font-normal text-[12px] text-[#5F5F5F]">
              <Search />
              <input
                className=" py-2 flex gap-[32px] outline-none bg-[#111111] placeholder-[#5F5F5F] "
                type="text"
                placeholder="Search Entries"
                value={text}
                onChange={(e)=>setText(e.target.value)}
              />
            </div>
            <div className="flex border-l border-[#212121] gap-[32px] py-2 pl-4 pr-10">
              <h1 className="font-normal text-[12px] text-[#5F5F5F]">
                Select cell to see the value
              </h1>
            </div>
          </div>
         <TableData text={text}/>
        </div>
      </div>
    </div>
  );
};

export default Home;

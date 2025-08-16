import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../Component/ui/Table";
import {
  Check,
  ChevronDown,
  EyeOff,
  Info,
  RotateCcw,
  Trash,
} from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/dialog";

const Arr = [
  {
    id: 1,
    desc: "Starting Cash balance",
    amount: 505654,
    date: "Jan ‘22, 2023",
    action: true,
  },
  {
    id: 2,
    desc: "Random",
    amount: 505654,
    date: "Jan ‘22, 2023",
    action: true,
  },
  {
    id: 3,
    desc: "Cloud Infrastructure",
    amount: 505654,
    date: "Jan ‘22, 2023",
    action: true,
  },
  {
    id: 4,
    desc: "Engineering I Salary",
    amount: 505654,
    date: "Jan ‘22, 2023",
    action: true,
  },
];

const TableData = ({ text }) => {
  console.log("text", text);
  const [arr, setArr] = useState(Arr);

  const handleDelete = (item) => {
    setArr((prev) => prev.filter((obj) => obj.id !== item.id));
  };
  //   const handleUndo = (item) =>{
  //  setArr((prev) => prev.filter((obj) => obj.id !== item.id))
  //   }
  return (
    <Table className="bg-[#111111] w-full">
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow className="flex justify-between items-center px-[31px]">
          <TableHead className="flex  items-center py-[13px] px-[12px] gap-2">
            <Check className="bg-[#32D583] rounded-[4px] " />
          </TableHead>
          <TableHead className="py-[12px]  pr-[24px] pl-[12px] gap-2 flex justify-between items-center text-[#5F5F5F] border-r border-[#212121]">
            <h1 className="font-bold text-[12px] ">Entry description</h1>
          </TableHead>
          <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
            <h1 className="font-bold text-[12px]">Amount (PKR)</h1>
          </TableHead>
          <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
            <h1 className="">Cost/Rev</h1>
          </TableHead>
          <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
            <h1 className="">Frequency </h1>
          </TableHead>
          <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
            <h1 className="">Applicable date</h1>
          </TableHead>
          <TableHead className="flex p-3  items-center font-bold text-[12px] text-[#5F5F5F] ">
            <h1 className="">Action</h1>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {arr.map((item, index) =>
          item.action ? (
            <TableRow className="flex justify-between items-center px-[31px]">
              {/* <TableHead className="flex  items-center py-[13px] px-[12px] gap-2 "> */}
              <Checkbox className="bg-white" />

              <TableHead className="py-[12px]  pr-[24px] pl-[12px] gap-2 flex justify-between items-center text-[#5F5F5F] border-r border-[#212121]">
                <h1 className="font-bold text-[12px] ">{item.desc}</h1>
              </TableHead>
              <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
                <Info />
                <h1 className="font-bold text-[12px]">{item.amount}</h1>
                <EyeOff />
              </TableHead>
              <TableHead className="py-[12px]   pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
                <h1 className="">Cost/Rev</h1>
                <Info />
              </TableHead>
              <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
                <h1 className="">Frequency </h1>
                <Info />
              </TableHead>
              <TableHead className="py-[12px]  pr-[24px] pl-[12px] flex gap-3 items-center text-[#5F5F5F]">
                <h1 className="">{item.date}</h1>
                <Info />
              </TableHead>
              <TableHead className="flex p-3 gap-3 items-center font-bold text-[12px] text-[#5F5F5F] ">
                <AlertDialog>
                  <AlertDialogTrigger><Trash
                  className="cursor-pointer"
                 
                /></AlertDialogTrigger>
                  <AlertDialogContent className="bg-white text-black">
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                       
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction  className="bg-red-500 text-white" onClick={() => handleDelete(item)}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                
                {/* <RotateCcw className="cursor-pointer" onClick={handleUndo(item)} /> */}
              </TableHead>
            </TableRow>
          ) : (
            h1
          )
        )}
      </TableBody>
    </Table>
  );
};

export default TableData;

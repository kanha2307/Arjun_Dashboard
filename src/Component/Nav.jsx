import { ChevronRight, Eye, EyeOff, House } from 'lucide-react'
import React, { useState } from 'react'
import { useMyContext } from '../context/UserContext'

const Nav = () => {
const {name} = useMyContext()
const {name1} = useMyContext()
const [eye, seteye] = useState(true)
  return (
    <div className='w-full '>
      <div className="w-full flex justify-between items-center text-center py-4 px-10 bg-[#111111] border border-[#212121]">
        <div className=" w-full flex gap-[12px] text-[#6A6A6A]">
             <House className='text-[#9B9B9B]' />
            <ChevronRight className='text-[#9B9B9B]' />
            <div className="font-normal text-[#6A6A6A] ">{name}</div>
            <ChevronRight className='text-[#9B9B9B]'/>
            <div className="font-medium text-white">{name1}</div>
        </div>
        <div className="flex justify-between  py rounded-[4px] bg-[#212121] w-1/4">
            <div className="flex  py-[10px] px-[14px] gap-[24px]">
                <div className="flex jus gap-2">
                  {
                    
                   
                    eye ?<>
                    <Eye onClick={()=>seteye(false)} className='text-[#5F5F5F]'/>
                      

                 
                    <h1 className='font-medium text-white'>354,575.00</h1>
                    
                      
                    
                      </>: <>
                       <EyeOff  onClick={()=>seteye(true)}  className='text-[#5F5F5F] w-full'/>
                    
                      </>
                  }
                    
                </div>
            </div>
            <div className="border  border-[#4B4B4B]"></div>
            <div className="flex  py-[10px] px-[14px] gap-[24px]">
                <div className="flex  gap-2">
                 
                    <h1 className='font-medium text-white '>1.5 years</h1>
                </div>
            </div>
            
        </div>
      </div>
    </div>
  )
}

export default Nav

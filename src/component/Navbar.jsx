import React from 'react'
import { CiSearch } from "react-icons/ci";
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <div className=' w-[1695px] mx-auto py-[50px] flex  items-center  justify-between'>
      <div className='flex gap-[50px] items-center'>
<h1 className='text-[22px] text-black cursor-pointer'>Artisan Academy</h1>

<div className="relative">

      <CiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-xl pointer-events-none text-[28px] font-black " />

<input   type="tex" placeholder='Search for courses...'  className='border w-[630px] h-[50px] text-[22px] py-[17px] px-[76px]  bg-[#d6b3b11e] border-[#2727277b] rounded-[10px] outline-0 '/>
</div>

                   
      </div>

      <div className='flex  gap-[120px] items-center '>
        <div>
<ul className='flex items-center   font-normal  font-[Inter] ul justify-center nev'>
  <li className='text-[22px] leading-8 w-[100px] text-center'>
  <Link to={"/"}>Home</Link>
  </li>
  <li className='text-[22px] w-[100px] text-center'>
  <Link className='' to={"Courses"}>Courses</Link>
  </li>
  <li className='text-[22px]  w-[100px] text-center'>
  <Link to={"contact"}>Contact</Link>
  </li>
  
</ul>
        </div>
        <div className=' flex items-center  '>
          <h1 className=' cursor-pointer text-[22px] font-normal hover:font-bold w-[100px] text-center '>
            <Link to={"admission"}>
            Enroll
            </Link>
            </h1>
          <button className='cursor-pointer border py-[10px] px-[40px]  font-[Inter] text-[22px] rounded-[5px]'>Sign Up</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar 
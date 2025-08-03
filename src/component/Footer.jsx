import React from 'react'
import { BiLogoFacebook } from "react-icons/bi";
import { FaInstagram, FaTwitter } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='bg-[#517A77] '>
<div className='w-[1585px] mx-auto  pt-[125px] pb-[76px]  '>

<div className='flex justify-between '>


<div>
    <h1 className='w-[204px] text-[28px] text-white font-semibold'>Artisan Academy</h1>
</div>
<div className=' flex  flex-col gap-[23px]'>
    <h1  className='w-[204px] text-[28px] text-white font-semibold'>
        Quick Links
    </h1>
    <p className=' text-[18px] text-white font-normal'>Online Courses</p>
    <p className=' text-[18px] text-white font-normal'>On-site Courses</p>
    <p className=' text-[18px] text-white font-normal'>Entrepreneurship</p>
</div>
<div className=' flex  flex-col gap-[23px]'>
    <h1  className='w-[204px] text-[28px] text-white font-semibold'>
Community    </h1>
    <p className=' text-[18px] text-white font-normal'>Blog</p>
    <p className=' text-[18px] text-white font-normal'>Alumni</p>
    <p className=' text-[18px] text-white font-normal'>Testimonials</p>
    <p className=' text-[18px] text-white font-normal'>Instructors</p>
    <p className=' text-[18px] text-white font-normal'>Customer Support</p>
</div>
<div className=' flex  flex-col gap-[23px] '>
    <h1  className='w-[204px] text-[28px] text-white font-semibold'>
        About Us
    </h1>
    <p className=' text-[18px] text-white font-normal'>About Artisan Academy</p>
    <p className=' text-[18px] text-white font-normal'>Terms and Conditions</p>
    <p className=' text-[18px] text-white font-normal'>Refund Policy</p>
</div>
<div className=' flex  flex-col gap-[23px]'>
    <h1  className='w-[204px] text-[28px] text-white font-semibold'>
        Social Links
    </h1>
 <div className='flex gap-2'>
  
   <BiLogoFacebook className='text-[22px] text-[#517A77] bg-white rounded-[2px]' />
   <FaInstagram className='text-[22px] text-[#517A77] bg-white rounded-[2px]' />
   <FaTwitter className='text-[22px] text-[#517A77] bg-white rounded-[2px]'/>
<FaYoutube className='text-[22px] text-[#517A77] bg-white rounded-[2px]'/>
<FaTiktok className='text-[22px] text-[#517A77] bg-white rounded-[2px]'/>
 </div>
</div>




</div>










<p className='text-white pt-[85px]'>@2023 |  Artisan Academy. All rights reserved. </p>
</div>
    </div>
  )
}

export default Footer
import React from 'react'
import { FaAngleDown } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { AiOutlineLike } from "react-icons/ai";
import { Link } from 'react-router-dom';

const Courses = () => {
  return (
   
      <section className='w-[1695px] m-auto flex '>

<div className='left crous w-[242px] '>
  <div className='pb-[70px]'>
<h1 className='text-[22px] font-bold pb-6'>Courses</h1>
  <ul className=' flex flex-col  gap-3 '>
    <li className='text-[22px] font-normal'>All Courses</li>
    <li className='text-[22px] font-normal'>On-Site Courses</li>
    <li className='text-[22px] font-normal '>Entrepreneurship </li>
    <li className='text-[22px] font-normal'>New Courses</li>
    <li className='text-[22px] font-normal'>Top Rated Courses</li>
  </ul>
  </div>
  <div className='pb-[70px] '>
<h1 className='text-[22px] font-bold pb-6'>Categories</h1>
  <ul className=' flex flex-col  gap-3'>
    <li className='text-[22px] font-normal'>Ceramics</li>
    <li className='text-[22px] font-normal '>Tufting</li>
    <li className='text-[22px] font-normal'>Crocheting </li>
    <li className='text-[22px] font-normal'>Sewing</li>
    <li className='text-[22px] font-normal'>Painting</li>
    <li className='text-[22px] font-normal'>Drawing</li>
  </ul>
  </div>
  <div className='pb-[70px]'>
<h1 className='text-[22px] font-bold pb-6'>Filters</h1>
  <ul className=' flex flex-col  gap-3'>
    <li className='text-[22px] font-normal'>Duration</li>
    <li className='text-[22px] font-normal'>Type </li>
    <li className='text-[22px] font-normal'>Provider</li>
    <li className='text-[22px] font-normal'>Price</li>
  </ul>
  </div>
</div>
<div className='raght w-full'>
<div className='flex justify-between items-center'>
  <h1 className='text-3xl font-bold'>Online Handcraft Courses</h1>
  <div className='flex gap-1.5 border-b-3 pb-1 items-center'>
    <p className='text-[22px] font-normal'>Sort by: </p>
    <button className='text-[22px] font-bold'>Popular</button>
    <FaAngleDown  className='text-[22px] font-bold' />
    </div>
</div>
{/* strat */}
<div className='pt-[25px] flex gap-15 flex-wrap pb-28'>
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (2).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>250</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>100%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>
  Enroll for $17.99 </button>
</div>

{/* copy */}
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (3).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>200</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>95%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>Enroll for $17.99 </button>
</div>

{/* copy */}
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (4).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>255</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>85%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>Enroll for $17.99 </button>
</div>

{/* copy */}
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (3).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>300</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>90%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>Enroll for $17.99 </button>
</div>

{/* copy */}
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (4).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>310</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>100%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>Enroll for $17.99 </button>
</div>

{/* copy */}
{/* copy */}

<div className='bg-[#d6b3b166] rounded-3xl overflow-hidden'>

<img className='w-' src="./images/Intersect (2).png" alt="" />
<div className='ml-6'>
  <h1 className='text-[22px] font-bold w-[412px] pt-6'>Color and Lighting Techniques with Acrylic Paint</h1>
  <p className='pt-5 pb-5 text-[22px] font-light '>A course by Paintyourlife</p> 
  <p className='text-[22px] font-extralight w-[425px]' >Learn to work with color harmoniously to create the perfect mood in your illustrations</p> 
<div className='flex gap-10 pt-[25px] pb-[30px]'>
  <div className='flex  items-center gap-2.5'>
    <FaRegUser className='text-[20px]' />
    <p className='text-[22px] font-extralight'>260</p>
    </div>
  <div className='flex  items-center gap-2.5'>
    <AiOutlineLike className='text-[22px]'/>
    <p className='text-[22px] font-extralight'>98%</p>
    </div>
</div>


</div>
<button className='py-4 w-full bg-[#B5E5CF] text-[22px] font-bold'>Enroll for $17.99 </button>
</div>

{/* copy */}
</div>
{/* end?\ */}
</div>
      </section>
   
  )
}

export default Courses
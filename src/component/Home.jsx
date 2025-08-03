import React from 'react'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { IoMdStar } from "react-icons/io";


const Home = () => {
  return (
    <div>
      <section className=''>
        <div className=' w-[1695px] m-auto  justify-between pr-[208px] flex  pb-[128px]'>
          <div className=''>
            <h1 className='text-[64px] font-semibold w-[785px] '>Learn  Handcraft to start your own business</h1>
            <p className='text-[24px]  font-normal w-[601px] py-[60px]'>Select desired courses from online or on-site categories, get individual assistance from instructors and master your new skills</p>


            <div className=' flex gap-[47px]'>
              <button className='  cursor-pointer drop-shadow-2xl py-[22px] px-[35px] text-white rounded-[10px] text-[24px] font-[poppoins font-normal bg-[#C4928F]'>Explore Courses</button>
              <button className='  cursor-pointer  py-[22px] px-[35px] rounded-[10px] text-white text-[24px] font-[poppoins font-normal bg-[#517A77]'>Become Artisan</button>
            </div>

            <div className='flex pt-[70px] gap-[75px]'>
              <div className=' flex flex-col gap-1.5'>
                <h1 className='text-[40px] font-semibold text-[#D6B3B1]'>30 K </h1>
                <p className='text-[20px] font-light '>Students</p>
              </div>
              <div className=' flex flex-col gap-1.5'>
                <h1 className='text-[40px] font-semibold text-[#D6B3B1]'>180 </h1>
                <p className='text-[20px] font-light '>Courses</p>
              </div>
              <div className=' flex flex-col gap-1.5'>
                <h1 className='text-[40px] font-semibold text-[#D6B3B1]'>99% </h1>
                <p className='text-[20px] font-light '>Positive Reviews</p>
              </div>




            </div>
            <div className='flex pt-[70px]'>
              <p className='text-[22px] font-normal text-[#272727]'>Learn from Top handcraft instructors and course providers</p>

            </div>
          </div>
          <div>
            <img className='h-[600px] w-[718px] my-[30px]' src="./images/Banner.png" alt="#" />
            <div className='flex items-center  pt-1.5'>
              <img className='h-[130px] pt-2.5  pr-[15px] text-center' src="./images/bg1.png " alt="" />
              <img className='h-[95px]' src="./images/315699269_499641345523717_3453291700775780103_n-removebg-preview 1.png" alt="" />
              <img className='j-[85px] px-[49px]' src="./images/326959116_899272661421816_1316973572200691695_n-removebg-preview 1.png" alt="" />
              <img className='h-[79px]' src="./images/2122cba581551eb37b205e7f0aab4e02-removebg-preview 1.png" alt="" />
            </div>
          </div>
        </div>










      </section>



      <section className=' pt-[57px] pb-[90px] bg-[#C4928F]'>
        <div className=' flex justify-center items-center gap-[65px]'>


          <div className='flex gap-[32px] '>
            <div>

              <img className=' bg-white py-2 px-3  rounded-[5px]' src="./images/Online Learning Online Course 3.png" alt="" />
            </div>
            <div>
              <h1 className='text-[22px] font-bold  text-white'>Best Course Providers</h1>
              <p className='text-[16px] font-normal text-white  w-[286px] pt-[8px]'>We monitor and choose the instructors with best skills</p>
            </div>
          </div>
          <div className='flex gap-[32px] '>
            <div>

              <img className='text-black bg-white py-2 px-3 rounded-[5px] ' src="./images/Dog Certificate Quality.png" alt="" />
            </div>
            <div>
              <h1 className='text-[22px] font-bold  text-white'>High Quality Video Courses</h1>
              <p className='text-[16px] font-normal text-white  w-[319px] pt-[8px]'>High Quality Online courses are crafted with help of our production team</p>
            </div>
          </div>
          <div className='flex gap-[32px] '>
            <div>

              <img className='text-black bg-white py-2 px-3 rounded-[5px] ' src="./images/Module Hands Puzzle.png" alt="" />
            </div>
            <div>
              <h1 className='text-[22px] font-bold  text-white'>Preserving Traditional Handcraft</h1>
              <p className='text-[16px] font-normal text-white  w-[440px] pt-[8px]'>students learn skills and techniques from experienced artisans, ensuring the continuity of tradition</p>
            </div>
          </div>



        </div>
      </section>






      <section className='flex flex-col py-[162px] bg-[#FBEDE0] justify-center items-center gap-[130px]'>

        <h1 className='text-[50px] font-bold '>Course Categories</h1>

        <div className='flex gap-[55px] relative '>
          <FaAngleLeft className='absolute left-0 top-[50%] translate-y-[-50%] translate-x-[-300%] z-10 text-4xl ' />
          <FaAngleRight className='absolute right-0 top-[50%] translate-y-[-50%] translate-x-[300%] z-10 text-4xl' />



          <div className='drop w-[299px] relative bg-[#517A77] pt-[66px] pb-[21px] px-[82px] rounded-[10px]  '>
            <div className=' absolute top-[-50%] left-[50%] translate-x-[-50%]  translate-y-[25%]   p-[30px] bg-[#B1D4D6] rounded-full object-cover ' >

              <img src="./images/History Urn.png" alt="#" />
            </div>


            <h2 className='text-center text-[24px] font-semibold text-white'>Sculpting</h2>
            <p className='p-2 text-center text-[16px] font-normal text-white tracking-tighter'>28 Courses</p>
          </div>
          <div className='drop w-[299px] relative bg-[#517A77] pt-[55px] pb-[21px] px-[82px] rounded-[10px]  '>
            <div className=' absolute top-[-50%] left-[50%] translate-x-[-50%]  translate-y-[25%]   p-[30px] bg-[#B1D4D6] rounded-full object-cover ' >

              <img src="./images/Islamic Prayer Mat 2.png" alt="#" />
            </div>

            <h2 className='text-center text-[24px] font-semibold text-white'>Tufting</h2>
            <p className='p-2 text-center text-[16px] font-normal text-white tracking-tighter'>20 Courses</p>
          </div>
          <div className='drop w-[299px] relative bg-[#517A77] pt-[55px] pb-[21px] px-[82px] rounded-[10px]  '>

            <div className=' absolute top-[-50%] left-[50%] translate-x-[-50%]  translate-y-[25%]   p-[30px] bg-[#B1D4D6] rounded-full object-cover ' >

              <img src="./images/Clothes Design Needle Yarn.png" alt="" />
            </div>





            <h2 className='text-center text-[24px] font-semibold text-white'>Crocheting</h2>
            <p className='p-2 text-center text-[16px] font-normal text-white tracking-tighter'>35 Courses</p>
          </div>
          <div className='drop w-[299px] relative bg-[#517A77] pt-[55px] pb-[21px] px-[82px] rounded-[10px]  '>
            <div className=' absolute top-[-50%] left-[50%] translate-x-[-50%]  translate-y-[25%]   p-[30px] bg-[#B1D4D6] rounded-full object-cover ' >

              <img src="./images/Clothes Design Sewing Machine.png" alt="#" />
            </div>

            <h2 className='text-center text-[24px] font-semibold text-white'>Sewing</h2>
            <p className='p-2 text-center text-[16px] font-normal text-white tracking-tighter'>19 Courses</p>
          </div>

        </div>

        <button className=' button cursor-pointer drop-shadow-2xl py-[22px] px-[35px] text-white rounded-[10px] text-[24px] font-[poppoins font-normal bg-[#C4928F]'>Explore Courses</button>
      </section>


      <section className='pt-[50px] pb-[81px]'>
        <div className='flex justify-center items-center gap-11'>
          <h1 className='text-[50px] font-bold'>Featured Courses</h1>
          <p className='text-2xl font-normal w-[400px]'>Browse through the selection of  courses both online and on-site</p>
        </div>

<div className=' flex gap-[33px] justify-center pt-[27px] pb[61px]'>
              <button className=' button cursor-pointer  py-[22px] px-[35px] rounded-[10px] text-white text-[24px] font-[poppoins font-normal bg-[#517A77]'>Online Courses</button>
              <button className=' button cursor-pointer drop-shadow-2xl py-[22px] px-[35px] text-white rounded-[10px] text-[24px] font-[poppoins font-normal bg-[#C4928F]'>On-site Courses</button>
              <button className=' button cursor-pointer drop-shadow-2xl py-[22px] px-[35px] text-white rounded-[10px] text-[24px] font-[poppoins font-normal bg-[#C4928F]'>Ent  <span className='px-5'></span>          repreneurship </button>
            </div>



<div className='py-14 flex flex-col gap-[60px]'>

<div className='top flex justify-center gap-12'>
<div className='left pr-[68px] pl-[54px] pt-[22px] pb-[54px] rounded-[20px] bg-[#B5E5CF] shadow'>
<div className=' flex justify-between items-center'>
  <img className='h-[80px]' src="./images/bg1.png " alt="#" />
  <div className='flex gap-1.5 items-center'>
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
   


  </div>
</div>
<h2 className='text-2xl font-semibold pt-[18px] pb-3'>Creating Your First Ceramic Vessel</h2>
<p className='font-light text-[20px] w-[500px]'>Learn the entire process of working with clay at home, from the initial design to the final glaze
  
</p>
<div className='flex justify-between pt-11 items-center'>
  <p>400 Students Enrolled</p>
  <h2 className=' border py-3 px-4 rounded-lg'>Enroll Now</h2>
</div>
</div>
<div className='left pr-[68px] pl-[54px] pt-[22px] pb-[54px] rounded-[20px] bg-[#B5E5CF] shadow'>
<div className=' flex justify-between items-center'>
  <img className='h-[80px]' src="./images/bg_2-removebg-preview.png" alt="#" />
  <div className='flex gap-1.5 items-center'>
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
   


  </div>
</div>
<h2 className='text-2xl font-semibold pt-[18px] pb-3'>Tufting Technique for Creating Rugs</h2>
<p className='font-light text-[20px] w-[500px]'>Learn to master the tufting gun to create a striking rug filled with shapes, colors and textures.
  
</p>
<div className='flex justify-between pt-11 items-center'>
  <p>540 Students Enrolled</p>
  <h2 className=' border py-3 px-4 rounded-lg'>Enroll Now</h2>
</div>
</div>


</div>
<div className='top flex justify-center gap-12'>
<div className='left pr-[68px] pl-[54px] pt-[22px] pb-[54px] rounded-[20px] bg-[#B5E5CF] shadow'>
<div className=' flex justify-between items-center'>
  <img className='h-[80px]' src="./images/bg3-removebg-preview.png" alt="#" />
  <div className='flex gap-1.5 items-center'>
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
   


  </div>
</div>
<h2 className='text-2xl font-semibold pt-[18px] pb-3'>Cardboard Sculptures for Beginners</h2>
<p className='font-light text-[20px] w-[500px]'>Learn to transform your favorite subjects into cardboard sculptures of any size, playing with shape
  
</p>
<div className='flex justify-between pt-11 items-center'>
  <p>145 Students Enrolled</p>
  <h2 className=' border py-3 px-4 rounded-lg'>Enroll Now</h2>
</div>
</div>
<div className='left pr-[68px] pl-[54px] pt-[22px] pb-[54px] rounded-[20px] bg-[#B5E5CF] shadow'>
<div className=' flex justify-between items-center'>
  <img className='h-[80px]' src="./images/bg4-removebg-preview.png" alt="#" />
  <div className='flex gap-1.5 items-center'>
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
   


  </div>
</div>
<h2 className='text-2xl font-semibold pt-[18px] pb-3'>Creating Garments Using Crochet</h2>
<p className='font-light text-[20px] w-[500px]'>Learn to create colorful and textured garments using a crochet hook
</p>
<div className='flex justify-between pt-[70px] items-center'>
  <p>230 Students Enrolled</p>
  <h2 className=' border py-3 px-4 rounded-lg'>Enroll Now</h2>
</div>
</div>


</div>

</div>



<div className=' flex justify-center'>
<button className=' button cursor-pointer  py-[22px] px-[46px] rounded-[10px] text-white text-[24px] font-[poppoins font-normal bg-[#517A77]'>Explore More</button>
</div>




      </section  >

<section class="pt-[96px] pb-[90px] bg-[#D6B3B1]">
  <div class="flex  gap-11 text-left justify-center ml-[350px] items-center ">
    <h1 class="text-[50px] font-bold whitespace-nowrap">Testimonials</h1>
    <p className='text-2xl font-normal'>
      Still not sure?<br />
      Read reviews and ask questions to Alumni directly.
    </p>
  </div>






<div className='1 flex gap-12 justify-center items-center pt-[142px] pb[93px] '>






  <div className='relative left h-[378px] rounded-[20px]  bg-[#FBEDE0]  pt-[35px] pl-[35px] pr-[50px] pb-[70px]  box'>
    <FaAngleLeft className='absolute left-0 top-[50%] translate-y-[-50%] translate-x-[-300%] z-10 text-4xl ' />
          
<div className='flex justify-end pb-8 '>
   <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
</div>
<img className='absolute top-[-40%] translate-y-[50%] left-[50%] translate-x-[-50%]' src="./images/Intersect.png " alt="" />
<div className=' flex flex-col justify-center items-center pb-[28px]'>

<h1 className='text-[28px] font-bold'>Nino</h1>
<p className='text-2xl font-light tracking-[6%]'>Alumna of Sewing Course by Rviani</p>



</div>


<div className='flex items-center gap-[18px] justify-center '>
  <img src="./images/icon.png" alt="" />
  <p className='w-[611px] text-[18px] font-normal tracking-[6%]'>This course was an empowering journey that equipped me with essential techniques and knowledge to bring my creative ideas to life through beautifully crafted garments and textile projects.</p>
</div>


  </div>







  <div className='left h-[378px] rounded-[20px]  bg-[#FBEDE0]  pt-[35px] pl-[35px] pr-[50px] pb-[70px] relative box'>

          <FaAngleRight className='absolute right-0 top-[50%] translate-y-[-50%] translate-x-[300%] z-10 text-4xl' />
<div className='flex justify-end pb-8 '>
   <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
    <IoMdStar className='h-[30px] w-[30px] text-[#C4928F]' />
</div>
<img className='absolute top-[-40%] translate-y-[50%] left-[50%] translate-x-[-50%]' src="./images/Intersect (1).png " alt="" />
<div className=' flex flex-col justify-center items-center pb-[28px]'>

<h1 className='text-[28px] font-bold'>Tako</h1>
<p className='text-2xl font-light tracking-[6%]'>Alumna of Pottery Course by Glimmeria</p>



</div>


<div className='flex items-center gap-[18px] justify-center '>
  <img src="./images/icon.png" alt="" />
  <p className='w-[611px] text-[18px] font-normal tracking-[6%]'>This was a transformative experience that allowed me to unleash my creativity and develop a deep appreciation for the art of ceramics.</p>
</div>


  </div>




</div>
<div className='flex justify-center pt-[92px]'>

<button className=' button cursor-pointer  py-[22px] px-[46px] rounded-[10px] text-white text-[24px] font-[poppoins font-normal bg-[#517A77]'>Explore More</button>


  
</div>
</section>







    </div>
  )
}

export default Home
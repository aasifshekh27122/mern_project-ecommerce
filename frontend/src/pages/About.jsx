import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetter'
import MyOwn from '../components/MyOwn'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={' US'}/>

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Fast Mover is your one-stop destination for the latest fashion in men’s, women’s, and kids’ wear. Located opposite Station Road, Palsana, Sikar District, Rajasthan, we bring together a wide variety of stylish and comfortable clothing for every age group. </p>
          <p>At Fast Mover, we believe fashion should be for everyone. That’s why we provide a collection that blends quality, affordability, and trendiness, so you can always find something that fits your personality and style. Whether it’s casual wear, party outfits, or everyday essentials, our shelves are stocked with the latest designs to keep you ahead in fashion.</p>
           <b className='text-gray-800'>Our Mission</b>
           <p>Our mission is simple — to deliver the best quality clothing at affordable prices, with a focus on building trust and long-term relationships with our customers. We aim to provide a shopping experience where fashion meets comfort and every purchase leaves you satisfied.</p>
          </div>
      </div>

      <div className='text-xl py-4 '>
        <Title text1={'WHY'} text2={' CHOOSE US'}/>
      </div>


      <div className='flex flex-col md:flex-row  text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
           <p className='text-gray-600'>We handpick every item to ensure it meets the highest standards of fabric, durability, and style. When you shop at Fast Mover, you shop with confidence.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Trendy & Stylish Collections:</b>
           <p className='text-gray-600'>Fashion changes fast, and so do we! We keep updating our stock with the latest trends so you always have fresh and stylish options to choose from.</p>
        </div>
        
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience & Local Delivery:</b>
           <p className='text-gray-600'>We are proud to be a trusted name in our community. Our commitment to honesty, service, and quality makes customers come back again and again.</p>
        </div>


      </div>

      <NewsLetterBox/>
      <MyOwn/>
      
    </div>
  )
}

export default About

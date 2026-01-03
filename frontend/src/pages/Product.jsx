import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {


  const {productId} = useParams();
  const {products,currency, addToCart} = useContext(ShopContext);
  const [productData,setProductData] =useState(false);
  const [image,setImage]= useState('');
  const [size,setSize] = useState('');




  const fetchProductData =async () => {
     
  products.map((item)=>{
   if (item._id === productId) {
    setProductData(item)
    setImage(item.image[0])
    
    return null;
   }
  })

}
  
  useEffect(()=>{
    fetchProductData();
  },[productId,products])

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Prod data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
         
         {/* pro image */}
         <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
           {
            productData.image.map((item,index)=>(
              <img onClick={()=>setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'  alt="" />
            ))
           }
          </div>
             <div className='w-full s,:w-[80%]'>
              <img className='w-full h-auto' src={image} alt="" />
             </div>

         </div>

         {/* pro info */}
         <div className='flex-1'>
         <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
           <div className='flex items-center gap-1 mt-2'>
             <img src={assets.star_icon} alt="" className="w-3" />
             <img src={assets.star_icon} alt="" className="w-3" />
             <img src={assets.star_icon} alt="" className="w-3" />
             <img src={assets.star_icon} alt="" className="w-3" />
             <img src={assets.star_dull_icon} alt="" className="w-3" />
             <p className='pl-2'>(122)</p>

           </div>
           <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
           <p className='mt-5 text-gray-500 md:-4/5'>{productData.description}</p>
           <div className='flex flex-col gap-4 my-8'>
              <p>Select Size</p>
              <div className='flex gap-2'>
                {productData.sizes.map((item,index)=>(
                  <button onClick={()=>setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>{item}</button>
                ))}

              </div>


           </div>
             <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
             <hr className='mt-8 sm:w-4/5' />
             <div className='text-sm text-gray-500 mt-5 felx flex-col gap-1'>
              <p>100% Original Product.</p>
              <p>Cash on devilvey is avalible on this product</p>
              <p>Easy exchange policy within 2 days</p>

             </div>
         </div>


      </div>
       
       {/* ------------desrip and rewiew----------- */}
       <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <b className='border px-5 py-3 text-sm'>Riviews (122)</b>

        </div>
         <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit eos dolore nam aliquid tempore! Vitae quae facere excepturi fuga libero mollitia rem, ipsum reprehenderit molestiae repellat vel maiores ducimus perferendis!</p>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum dolore omnis id deleniti fugit exercitationem, saepe fugiat quod impedit dicta consequatur repellendus nobis quis aperiam vitae eveniet sit. Aut, dicta!</p>
         </div>

       </div>

       {/*------dislay related producs----------  */}

       <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
        
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product

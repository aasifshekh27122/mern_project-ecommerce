import React from 'react'

const NewsLetterBox = () => {

   const onSubmitHandler = (event) => {
    event.preventDefault();

   }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Thanks for for visiting our official website</p>
      
    </div>
  )
}

export default NewsLetterBox
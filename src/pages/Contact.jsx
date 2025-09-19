import React from 'react'
import NavBar from '../components/NavBar'
import Icon1 from './../assets/Icon1.png'
import Icon2 from './../assets/Icon2.png'
import Icon3 from './../assets/Icon3.png'

function Contact() {
  const cc = { color: "yellow" };
  return (
    <>
      <NavBar cc={cc} />

      <div className='text-white ml-30  flex items-right justify-right mt-6'>
        <h1 style={{ fontFamily: 'Lora' }} className='text-5xl font-extrabold ml-5'>
          Contact
        </h1>
      </div>
      <div className='text-white flex items-center justify-center'>
        <p style={{ fontFamily: 'Lora' }} className='text-3xl font-extrabold mt-10 mb-10 '>
          Let's Connect
        </p>
      </div>
      <div className='text-gray-300 flex items-center justify-center'>
        <p style={{ fontFamily: 'Lora' }} className='text-2xl font-extrabold  '>
          Don't be shy! Feel free to reach out for collaborations.
        </p>
      </div>
      <div className='flex items-right justify-right mt-10'>
        <div className=' ml-20 '>
          <img src={Icon1} alt="Icon1" className='w-30 h-30 mt-30 ml-2 bg-black ' />          
          <h1 className='text-2xl  text-gray-300  font-extrabold '>guy@gmail.com</h1>          
        </div>

        <div className="text-white text-2xl ml-70 mb-40">       
            <img src={Icon2} alt="Icon2" className='w-35 h-35 ml-17 bg-black mt-20 mb-5' />
            <p className='text-2xl text-gray-300 font-extrabold ml-7'>Thailand, Bangkok</p>
        </div>

        <div className='text-white text-2xl ml-77 mb-40'>
          <h1 className='text-5xl font-extrabold'>
            <img src={Icon3} alt="Icon3" className='w-30 h-30 mr-2 bg-black mt-30' />
            <p className='text-2xl ml-6 text-gray-300'>GUY SAU</p>
          </h1>
        </div>
      </div>
      </>
      )
}

      export default Contact

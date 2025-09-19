import React from 'react'
import NavBar from '../components/NavBar'
import { AiTwotoneEnvironment } from 'react-icons/ai';
import { FaComments } from 'react-icons/fa';
import { BsFillPersonFill } from 'react-icons/bs';
function Contact() {
  const cc = { color: "yellow" };
  return (
    <>
      <NavBar cc={cc} />

      <div className='text-white ml-20  flex items-right justify-right mt-6'>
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
        <div className='text-white text-2xl ml-20 mb-40'>
          <h1 className='text-5xl font-extrabold ml-5'>
            <BsFillPersonFill className='w-25 h-25  bg-black mt-30' />
            <p className='text-2xl ml-4 text-gray-300'>Name</p>
          </h1>
        </div>

        <div className="text-white text-2xl ml-85 mb-40">
          <h1 className='text-5xl font-extrabold ml-7'>
            <AiTwotoneEnvironment className='w-40 h-40  bg-black mt-15' />
            <p className='text-2xl text-gray-300'>Thailand, Bangkok</p>
          </h1>
        </div>

        <div className='text-white text-2xl ml-85 mb-40'>
          <h1 className='text-5xl font-extrabold ml-5'>
            <FaComments className='w-25 h-25  bg-black mt-30' />
            <p className='text-2xl mr-8 text-gray-300'>NinniN sau</p>
          </h1>
        </div>
      </div>
      </>
      )
}

      export default Contact

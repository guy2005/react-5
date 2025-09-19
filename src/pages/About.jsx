// About.jsx (โค้ดสำหรับจัดกึ่งกลางและชิดล่าง)

import React from 'react';
import NavBar from "../components/NavBar";
import Loader from '../assets/Loader1.png';

function About() {
  const ac = { color: "yellow" };
  return (
    <>
      <NavBar ac={ac} />

      {/* 1. SECTION หลัก: flex items-center เพื่อจัดกึ่งกลางแนวตั้ง */}
      <section className="flex max-w-7xl mx-auto px-5 min-h-screen pt-20  text-white **items-center**">

        {/* 2. คอลัมน์ซ้าย (About Me): w-2/5 */}
        <div className="w-2/5  flex flex-col font-extrabold items-center">
          <h1 style={{ fontFamily: 'Lora' }} className='text-5xl mb-8'>
            About Me
          </h1>
          <img className='w-50 h-47   mt-7' src={Loader} alt='Profile' />
        </div>

        {/* 3. คอลัมน์ขวา (เนื้อหา): w-3/5, flex-col, ***m-0 p-0*** */}
        <div className="w-3/5 flex flex-col h-full ml-45 ">

          {/* HEADER (Hi, I'm Ninnin SAU...) */}
          <p style={{ fontFamily: 'Lora' }}  className="text-xl font-semibold leading-relaxed mr-50">
            Hi, I'm Ninnin SAU. A passionate Front-end Web
            Developer based in Thailand.
          </p>

          {/* ย่อหน้า (Lorem ipsum...) */}
          <div className='text-base leading-relaxed mt-4  mr-30 text-gray-300'>
            Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Nesciunt rem odit labore unde nemo omnis sequi
            hic sit laudantium repellendus recusandae vitae ea
            laborum, ipsa nisi eos autem. Blanditiis consequuntur
            velit nesciunt aperiam odit excepturi repellat libero in
            enim praesentium! Ex dicta est suscipit ipsam
            voluptate tempora voluptatum quam distinctio minus
            saepe nobis nulla amet fugiat sit autem deserunt
            asperiores vitae ea, libero sed! Libero fugit non,
            placeat nulla quae odio asperiores ratione!
            Accusantium placeat dolorem minus eos excepturi
            modi.
          </div>

          


        </div>
      </section>
      <div className="flex justify-center -mt-50">
            <button className="px-7 py-2 border border-white rounded-3xl font-normal text-white block text-2xl ">
              Download CV
            </button>
      </div>
    </>
  );
};

export default About;
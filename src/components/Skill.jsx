import axios from "axios";
import { useEffect, useState } from "react"
import 'swiper/css';
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Skill = () => {
    const[data,setData]=useState([]);

    useEffect(()=>{
        axios.get("https://api.jsonbin.io/v3/b/6a1f1f5cf5f4af5e29ae9e3d",{
          headers: {
                "X-Master-Key": "$2a$10$IS9ugWauRHEC9I4S.ZMvOevq..cCVnLdOfDYRL3zuDF.KgtAWIGr2"
            }
        })
        .then((res)=>{
            setData(res.data.record)
            console.log(res.data);
        }

        )
    },[])
  return (
    <div>
        <main>
      <section className="section2" id="skills">
        
       
    <div className="container">
      <div className="textrow">
 <h2 data-aos="fade-up"> My Skills</h2>
        <p data-aos="fade-up">My technical toolkit for building scalable web applications and creative digital solutions. Constantly learning, building, and evolving.</p>
        </div>
  
    <Swiper
      modules={[Autoplay]} 
      spaceBetween={24} 
      slidesPerView={1} 
      loop={true} 
      autoplay={{
        delay: 2500, 
        disableOnInteraction: false, 
      }}
      breakpoints={{
        576: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 3,
        }
      }}
      className="skills-swiper"
    >
      {data.skills?.map((item, index) => (
        <SwiperSlide key={index} >
          <div className="skill-item p-3 border rounded shadow-sm" data-aos="fade-down" >
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div className="d-flex align-items-center gap-2">
                <img 
                  src={item.logo} 
                  width={80} 
                  height={80} 
                  alt={item.title} 
                  style={{ objectFit: 'cover' }} 
                />
                <span className="text-light fw-bold">{item.title}</span>
              </div>
              <span className="text-info fw-bold">{parseInt(item.percent)}%</span>
            </div>

            <div className="progress" style={{ height: '12px' }}>
              <div 
                className="progress-bar progress-bar-striped progress-bar-animated" 
                role="progressbar" 
                style={{ 
                  width: `${parseInt(item.percent)}%`,
                  transition: 'width 1.5s ease',
                  backgroundColor: "#7a47e0"
                }} 
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
</div>
    </section>  
</main>
    </div>
  )
}

export default Skill
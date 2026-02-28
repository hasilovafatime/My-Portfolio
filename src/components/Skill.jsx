import axios from "axios";
import { useEffect, useState } from "react"

const Skill = () => {
    const[data,setData]=useState([]);

    useEffect(()=>{
        axios.get("https://mocki.io/v1/3b156a17-5137-41ed-a2f8-acc59098444e")
        .then((res)=>{
            setData(res.data)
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
 <h2> My Skills</h2>
        <p>My technical toolkit for building scalable web applications and creative digital solutions. Constantly learning, building, and evolving.</p>
        </div>
  <div className="row g-4 mt-4"> 
    {data.skills?.map((item, index) => (
     
      <div className="col-12 col-sm-6 " key={index}> 
        <div className="skill-item p-3 border rounded shadow-sm">
         
          <div className="d-flex align-items-center justify-content-between mb-2">
             <div className="d-flex align-items-center gap-2">
                <img src={item.logo} width={40} height={40} alt={item.title} style={{objectFit:'contain'}} />
                <span className=" text-light fw-bold" >{item.title}</span>
             </div>
             <span className="text-info fw-bold">{parseInt(item.percent)}%</span>
          </div>

          
          <div className="progress" style={{ height: '12px' }} >
            <div 
              className="progress-bar progress-bar-striped progress-bar-animated" 
              role="progressbar" 
              style={{ 
                width: `${parseInt(item.percent)}%`,
                transition: 'width 1.5s ease' ,
                backgroundColor: " #7a47e0 "
              }} 
            />
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
    </section>  
</main>
    </div>
  )
}

export default Skill
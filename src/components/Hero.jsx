import fatimecvImg from '../assets/img/fatimecv.png';
import fatimeCV from "../assets/img/HasilovaFatime_CV (1).docx.pdf";
import Typewriter from "typewriter-effect";

const Hero = () => {
  return (
    <div>
 <div>
  <main className="all">
 <section id="hero">
    <div className="hero">
     
      <div className="boxtext2" data-aos="fade-right" data-aos-delay="200">
       <div style={{ minHeight: '250px' }} className="typewriter-container">
    <Typewriter
      options={{
        delay: 80, 
        cursor: "▎" 
      }}
      onInit={(typewriter) => {
        typewriter
          .typeString('<h3>I am Fatime</h3>')
          .pauseFor(600)
          
          .typeString('<h1>Junior Frontend <br />Developer</h1>')
          .pauseFor(600) 
          
          .typeString('<p>I analyze user challenges to create practical solutions that enhance everyday experiences.</p>')
          .start(); 
      }}
    />
  </div>
        <div className="cvicon" style={{display: 'flex', gap: 20}}>
          <div className="cv">
            
              <a href={fatimeCV} download="HasilovaFatime_CV (1).docx.pdf">
              <button type='button'>Download CV
              <i className="fa-solid fa-download" />
               </button>
          </a>
          </div>
          <div className="icons">
            <button>
              <i className="fa-brands fa-twitter" />
            </button>
            <button>
              <i className="fa-solid fa-basketball" />
            </button>
            <button onClick={() => window.open("https://www.linkedin.com/in/fatimə-hasilova-895600377", "_blank", "noopener,noreferrer")}>
              <i className="fa-brands fa-linkedin-in" />
            </button>
            <button onClick={() => window.open("https://github.com/hasilovafatime", "_blank", "noopener,noreferrer")}>
              <i className="fa-brands fa-github" />
            </button>
          </div>
         
        </div>
        
      </div>
       <div className="cvfatime" data-aos="fade-left" data-aos-delay="400">
            <img src="https://raw.githubusercontent.com/judygab/web-dev-projects/42c815099332e69edcef4593d6f593224b94ba40/personal-portfolio/src/assets/img/header-img.svg"/>
          </div>
    </div>
  </section>
 
  
  
  </main>
  
 
</div>

    </div>
  )
}

export default Hero
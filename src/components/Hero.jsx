import fatimecvImg from '../assets/img/fatimecv.png';

const Hero = () => {
  return (
    <div>
 <div>
  <main className="all">
 <section id="hero">
    <div className="hero">
     
      <div className="boxtext2">
        <h3>I am Fatime</h3>
        <h1>Mid-Level Frontend <br />Developer</h1>
        <p>I analyze user challenges to create practical solutions that enhance everyday experiences</p>
        <div className="cvicon" style={{display: 'flex', gap: 20}}>
          <div className="cv">
            <button>
              <a href="/Hasilova Fatime.pdf" download="Hasilova Fatime.pdf">Download CV</a>
              <i className="fa-solid fa-download" />
            </button>
          </div>
          <div className="icons">
            <button>
              <i className="fa-brands fa-twitter" />
            </button>
            <button>
              <i className="fa-solid fa-basketball" />
            </button>
            <button>
              <i className="fa-brands fa-linkedin-in" />
            </button>
            <button>
              <i className="fa-brands fa-github" />
            </button>
          </div>
         
        </div>
        
      </div>
       <div className="cvfatime">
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
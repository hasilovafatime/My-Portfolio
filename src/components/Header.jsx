import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import logo from '../assets/img/Adobe Express - file (3).png';

const Header = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,     
    });
  }, []);

  return (
    <div>
      <header>
        <div className="boxall">
          
          <div className="logo" data-aos="fade-down" data-aos-delay="100">
            <img src={logo} alt="Logo" />
          </div>
          
          <div className="text" data-aos="fade-down" data-aos-delay="200">
            <a href="#">hasilovafatime@gmail.com</a>
          </div>
          
          <div className="box" data-aos="fade-down-left" data-aos-delay="300">
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#project">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="drop" data-aos="fade-down" data-aos-delay="300">
            <div className="btn-group">
              <button type="button" className="btn dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="fa-solid fa-bars"></i>
              </button>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#hero">Home</a></li>
                <li><a className="dropdown-item" href="#about">About</a></li>
                <li><a className="dropdown-item" href="#skills">Skills</a></li>
                <li><a className="dropdown-item" href="#project">Projects</a></li>
                <li><a className="dropdown-item" href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="boxbutton" data-aos="fade-down" data-aos-delay="400">
            <button>Hire Me!</button>
          </div>

        </div>
      </header>
    </div>
  );
}

export default Header;
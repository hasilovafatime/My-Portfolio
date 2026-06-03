import logo from '../assets/img/Adobe Express - file (3).png';

const Footer = () => {
 
  return (
    <div>
      <footer>
        <div className="container-fluid">
          <div className="foot">
            <div className="logof"  data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <img src={logo} alt="Logo" />
            </div>
            <div className="textf"  data-aos="fade-up" data-aos-delay="200" data-aos-anchor-placement="top-bottom">
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#project">Projects</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="textlink"  data-aos="fade" data-aos-delay="400" data-aos-anchor-placement="top-bottom">
              <p>© {new Date().getFullYear()} All rights reserved by <a href="#">ThemeJunction</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
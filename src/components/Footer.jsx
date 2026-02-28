import logo from '../assets/img/Adobe Express - file (3).png';

const Footer = () => {
  return (
    <div>
     <footer>
  <div className="container-fluid">
    <div className="foot">
      <div className="logof">
        <img src={logo} />
      </div>
      <div className="textf">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#project">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className="textlink">
        <p>© {new Date().getFullYear()} All rights reserved by <a href="#">ThemeJunction</a></p>
      </div>
    </div>
  </div>
</footer>

    </div>
  )
}

export default Footer
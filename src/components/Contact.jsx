
const Contact = () => {
  return (
    <div>
        <main>
        <section className="section3" id="contact">
    <div className="container-fluid">
      <div className="boxcont">
        <div className="textcont">
          <h1>Let’s work together!</h1>
          <p1>I design and code beautifully simple things and i love what i do. Just simple like that!</p1>
        </div>
        <div className="boxinp">
          <input type="text" placeholder="First name" />
          <input type="text" placeholder="Last name" />
        </div>
        <div className="boxinp1">
          <input type="email" placeholder="Email address" />
          <input type="tel" placeholder="Phone number" />
        </div>
        <div className="serv">
          <select>
            <option>Choose Services</option>
            <option>Web Design</option>
            <option>App Design</option>
            <option>Branding Design</option>
          </select>
        </div>
        <div className="boxmes">
          <textarea placeholder="Message" defaultValue={""} />
        </div>
        <div className="buttoncont">
          <button>Send Message</button>
        </div>
      </div>
      <div className="boxfont">
      </div>

      <div className="rightcon">
  <div className="buttocon">
    <div className="icon-box">
     <button> <i className="fa-solid fa-phone-volume"></i></button>
    </div>
    <div className="textcon">
      <p>Phone</p>
      <a href="tel:+994554144851">055 414 48 51</a>
    </div>
  </div>

  <div className="buttocon">
    <div className="icon-box">
     <button> <i className="fa-regular fa-envelope"></i></button>
    </div>
    <div className="textcon">
      <p>Email</p>
      <a href="mailto:hasilovafatime@gmail.com">hasilovafatime@gmail.com</a>
    </div>
  </div>

  <div className="buttocon">
    <div className="icon-box">
     <button> <i className="fa-solid fa-location-dot"></i></button>
    </div>
    <div className="textcon">
      <p>Ünvan</p>
      <a href="#">Suraxanı rayonu, Cəfər Cabbarlı küçəsi</a>
    </div>
  </div>
</div>
    </div>

  </section>
  </main>
    </div>
  )
}

export default Contact
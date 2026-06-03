import { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "service_stmf8up",
      "template_7x5a4mu",
      form.current,
      "KZqk7JSYvSKorAJMS"
    )
    .then(() => {
      alert("Message send successfully");
    }, (error) => {
      console.log(error.text);
    });
  };

  return (
    <div>
      <main>
        <section className="section3" id="contact">
          <div className="container-fluid">
            <form className="boxcont" ref={form} onSubmit={sendEmail} data-aos="fade-right">
              <div className="textcont">
                <h1>Let’s work together!</h1>
                <p1>I design and code beautifully simple things and i love what i do. Just simple like that!</p1>
              </div>
              <div className="boxinp">
                <input type="text" placeholder="First name" name="From_name" />
                <input type="text" placeholder="Last name" />
              </div>
              <div className="boxinp1">
                <input type="email" placeholder="Email address" name="From_email" />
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
                <textarea placeholder="Message" defaultValue={""} name="message" />
              </div>
              <div className="buttoncont">
                <button type="submit">Send Message</button>
              </div>
            </form>
            <div className="boxfont"></div>

            <div className="rightcon" data-aos="fade-left">
              <div className="buttocon">
                <div className="icon-box">
                  <button><i className="fa-solid fa-phone-volume"></i></button>
                </div>
                <div className="textcon">
                  <p>Phone</p>
                  <a href="tel:+994554144851">055 414 48 51</a>
                </div>
              </div>

              <div className="buttocon">
                <div className="icon-box">
                  <button><i className="fa-regular fa-envelope"></i></button>
                </div>
                <div className="textcon">
                  <p>Email</p>
                  <a href="mailto:hasilovafatime@gmail.com">hasilovafatime@gmail.com</a>
                </div>
              </div>

              <div className="buttocon">
                <div className="icon-box">
                  <button><i className="fa-solid fa-location-dot"></i></button>
                </div>
                <div className="textcon">
                  <p>Address</p>
                  <a href="#">Jafar Jabbarli Street, Surakhani district</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
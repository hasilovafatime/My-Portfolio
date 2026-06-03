import axios from "axios";
import { useEffect, useState } from "react";

const Eduexp = () => {
  const [data, setData] = useState({
    experience: [],
    education: []
  });

  useEffect(() => {
    axios
      .get("https://api.jsonbin.io/v3/b/6a1f1f5cf5f4af5e29ae9e3d",{
         headers: {
                "X-Master-Key": "$2a$10$IS9ugWauRHEC9I4S.ZMvOevq..cCVnLdOfDYRL3zuDF.KgtAWIGr2"
            }
      })
      .then((res) => setData(res.data.record));
  }, []);

  return (
    <main className=" bg-light">
      <section className="section1 mx-auto" id="about">
        <div className="container-fluid">
          <div className="row ">
            
            <div className="col-12 col-md-6">
              <div className="d-flex align-items-center mb-4" data-aos="fade-right">
                <img src="https://cdn-icons-png.flaticon.com/128/10645/10645776.png" width="40" className="me-2"/>
                <h2 className="fw-bold m-0">My Experience</h2>
              </div>
              
              <div className="timeline-wrapper">
                {data?.experience?.map((item, index) => (
                  <div className="timeline-item" key={index} data-aos="fade-down">
                    <div className="timeline-dot"></div>
                    <div className="card shadow-sm border-0">
                      <div className="card-body">
                        <span className="badge  mb-2" style={{background:'linear-gradient(to bottom, #9999ff 0%, #cc99ff 100%)'}}>{item.date}</span>
                        <h5 className="card-title fw-bold">{item.title}</h5>
                        <h6 className="text-muted">{item.institution}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            
            <div className="col-12 col-md-6">
              <div className="d-flex align-items-center mb-4" data-aos="fade-left">
                <img src="https://cdn-icons-png.flaticon.com/128/4344/4344907.png" width="40" className="me-2"/>
                <h2 className="fw-bold m-0">My Education</h2>
              </div>
              
              <div className="timeline-wrapper">
                {data.education.map((item, index) => (
                  <div className="timeline-item" key={index} data-aos="fade-down">
                    <div className="timeline-dot"></div>
                    <div className="card shadow-sm border-0">
                      <div className="card-body">
                        <span className="badge  mb-2" style={{background:'linear-gradient(to bottom, #864FF5 0%, #ffcccc 100%)'}}>{item.date}</span>
                        <h5 className="card-title fw-bold">{item.specialty}</h5>
                        <h6 className="text-muted">{item.university}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Eduexp;
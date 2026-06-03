import { projectsData } from '../js/project.js';

const Projects = () => {
  return (
    <div>
        <main>
        <section className="section4" id='project'>
 <div className="container pt-5">
            <h2 data-aos="fade-down">My Projects</h2>
            <div className="row g-4">
              {projectsData?.map((item,index)=>(
                <div className="col-12 col-md-6 col-lg-6" key={index}  data-aos="fade-up">
                 <div className="card text-bg-light">
  <a target='_blank' href={item.link}>
    <img src={item.imgUrl} className="card-img"  />
    </a>
 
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

export default Projects;
import Navbar from '../components/Navbar'

function About() {
  return (
    <>
      <Navbar />
      <section className="section">
        <h1>About Us</h1>
        <p>
          SkillSpark is a creative web development company that helps students,
          businesses and creators build their online presence.
        </p>

        <div className="stats">
          <div><h2>50+</h2><p>Happy Clients</p></div>
          <div><h2>120+</h2><p>Projects</p></div>
          <div><h2>5+</h2><p>Years Experience</p></div>
        </div>
      </section>
    </>
  )
}

export default About
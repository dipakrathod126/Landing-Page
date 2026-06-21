import Navbar from '../components/Navbar'

function Services() {
  return (
    <>
      <Navbar />
      <section className="section">
        <h1>Our Services</h1>

        <div className="cards">
          <div className="card">
            <h2>Web Development</h2>
            <p>We build responsive and modern websites.</p>
          </div>

          <div className="card">
            <h2>App Development</h2>
            <p>We create simple and user-friendly mobile apps.</p>
          </div>

          <div className="card">
            <h2>Digital Marketing</h2>
            <p>We help you grow your business online.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
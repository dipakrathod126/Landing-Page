import Navbar from '../components/Navbar'

function Home() {
  return (
    <>
      <Navbar />
      <section className="hero">
        <h1>Welcome to SkillSpark</h1>
        <p>We create modern websites and digital solutions for your growth.</p>
        <button>Get Started</button>
      </section>
    </>
  )
}

export default Home
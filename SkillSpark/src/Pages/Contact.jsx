import Navbar from '../components/Navbar'

function Contact() {
  return (
    <>
      <Navbar />
      <section className="section contact">
        <h1>Contact Us</h1>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </form>
      </section>
    </>
  )
}

export default Contact
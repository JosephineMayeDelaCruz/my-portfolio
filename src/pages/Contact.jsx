export default function Contact() {
    function handleSubmit(event) {
      event.preventDefault();
      alert('Thank you for your message!');
    }
  
    return (
      <section className="page">
        <h1>Contact Me</h1>
  
        <p>
          If you would like to get in touch with me, you can use the
          information below or send me a message.
        </p>
  
        <div className="contact-info">
          <p>
            <strong>Email:</strong> maye.email@example.com
          </p>
  
          <p>
            <strong>GitHub:</strong> github.com/yourusername
          </p>
        </div>
  
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Maye Dela Cruz"
            required
          />
  
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="xmaye0189@gmail.com"
            required
          />
  
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Message"
            required
          ></textarea>
  
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </section>
    );
  }
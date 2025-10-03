function Contact() {
    return (
        <div className="contact">
            <h2 className="contact-title">Contact Me</h2>
            <form className="contact-form">
                <label className="contact-label" htmlFor="name">Name:</label>
                <input className="contact-input" type="text" id="name" name="name" required />
                <label className="contact-label" htmlFor="email">Email:</label>
                <input className="contact-input" type="email" id="email" name="email" required />
                <label className="contact-label" htmlFor="message">Message:</label>
                <textarea className="contact-textarea" id="message" name="message" required></textarea>
                <button className="contact-button" type="submit">Send</button>
            </form>
        </div>
    );
}
export default Contact;
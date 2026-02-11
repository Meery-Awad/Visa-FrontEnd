import "./Contact.scss";

export default function Contact() {
    const email = "hello@pearllifefuneralservices.com";

    return (
        <div className="contact-page">
            <div className="contact-card">
                <h1>Contact Us</h1>
                <p>If you have any issue or question, feel free to contact us directly by email.</p>

                <span className="email">{email}</span>

                <a
                    className="btn"
                    href={`mailto:${email}?subject=Support Request&body=Hello, I need help with...`}
                >
                    <i className="fas fa-envelope"></i>
                    Send Email
                </a>
            </div>
        </div>
    );
}

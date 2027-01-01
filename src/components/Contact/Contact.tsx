import { Container } from "./styles";
import phoneIcon from "../../assets/phone-icon.svg";
import { Form } from "../Form/Form";

export function Contact() {
  return (
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Have a question or an idea to share?</p>
        <p>Send me a message using the form below.</p>
      </header>
      <div className="contacts">
        <a href="tel:+447405821263">
          <div>
            <img src={phoneIcon} alt="Phone No" />
            <span className="phone">(+44) 7405821263</span>
          </div>
        </a>
      </div>
      <Form></Form>
    </Container>
  );
}

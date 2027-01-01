import { Container } from "./styles";
import { Form } from "../Form/Form";

export function Contact() {
  return (
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Have a question or an idea to share?</p>
        <p>Send me a message using the form below.</p>
      </header>
      <Form></Form>
    </Container>
  );
}

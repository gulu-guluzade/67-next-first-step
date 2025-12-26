import Container from "@/Components/Container";
import ContactUs from "@/Components/ContactUs";
import TitleOfSection from "@/Components/TitleOfSection";

const Contact = () => {
  return (
    <main>
      <section className="py-8 bg-gray-200 overflow-hidden">
        <Container>
          <div className="flex flex-col gap-y-8">
            <TitleOfSection title="contact us" />
            <ContactUs />
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Contact;

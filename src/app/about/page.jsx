import Container from "@/Components/Container";
import OurStory from "@/Components/OurStory";
import TitleOfSection from "@/Components/TitleOfSection";

const About = () => {
  return (
    <main>
      <section className="py-8 bg-gray-200 overflow-hidden">
        <Container>
          <div className="flex flex-col gap-y-8">
            <TitleOfSection title="about us" />
            <OurStory />
          </div>
        </Container>
      </section>
    </main>
  );
};

export default About;

import CardList from "@/Components/CardList";
import Container from "@/Components/Container";
import TitleOfSection from "@/Components/TitleOfSection";

const Catalog = () => {
  return (
    <main>
      <section className="py-8 bg-gray-200 overflow-hidden">
        <Container>
          <div className="flex flex-col gap-y-6">
            <TitleOfSection title="card list" />
            <CardList />
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Catalog;

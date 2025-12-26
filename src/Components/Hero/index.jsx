import Container from "../Container";

const Hero = () => {
  return (
    <section className="bg-gray-200">
      <Container>
        <div className="h-[calc(100vh-96px)] flex items-center justify-center">
          <h1 className="capitalize text-7xl text-slate-950 font-medium">section hero</h1>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

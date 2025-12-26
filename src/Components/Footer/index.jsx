import Container from "../Container"

const Footer = () => {
  return (
    <footer className="py-8 bg-slate-900">
      <Container>
        <div className="flex items-start justify-center">
          <p className="text-white text-lg font-medium">© 2025 Personal Project. Built while learning Next.js.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
import About from "./About"
import Projects from "./Projects"
import TechStack from "./TechStack"
import Contact from "./Contact"

const MainComponent = () => {
  return (
    <section className="mx-4 md:mx-10 lg:mx-32 my-12 px-4 md:px-8 py-8 bg-primary border border-border-color rounded-2xl shadow-xl shadow-black/5 transition-all">
      <About />
      <div className="h-px bg-border-color my-4"></div>
      <Projects />
      <div className="h-px bg-border-color my-4"></div>
      <TechStack />
      <div className="h-px bg-border-color my-4"></div>
      <Contact />
    </section>
  )
}

export default MainComponent
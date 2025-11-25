import Section from "./components/Section";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <main>
      <Section className="mt-4">
        <Hero />
      </Section>

      <Section id="projects" className="mt-20 md:mt-32">
        <Projects />
      </Section>


    </main>
  );
}

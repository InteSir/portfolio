
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Contact from "@/components/contact";
import IntroHome from "@/components/introHome";


export default function Home() {
  return <main className="flex flex-col items-center">
    <IntroHome/>
    <div className="h-[8rem]"></div>
    <About /> 
    <Projects />
    <Skills />
    <Experience />
    <Contact/>

  </main>;
}

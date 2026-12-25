import Background from "../components/about/Background";
import Skills from "../components/about/Skills";
import Orbit from "../components/about/Orbit";
import "../styles/about.css";

export default function About() {
  return (
    <div className="wrap about">
      <Background />
      <Skills />
      <Orbit />
    </div>
  );
}

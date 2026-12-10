import SectionBlock from "./SectionBlock";
import { Globe } from "lucide-react";
import AnimatedAvatar from "./AnimatedAvatar";
import Reveal from "./Reveal";

const AboutSection = () => (
  <SectionBlock id="about" title="About me">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
      <Reveal>
        <AnimatedAvatar />
      </Reveal>

      <Reveal delay={200} className="flex-1">
      <div>
        <p className="body-text max-w-2xl">
          I am a focused AI Developer with
          practical experience building LLM agents, RAG workflows, multi-agent
          simulations, machine learning pipelines, data analysis projects, and
          scalable backend APIs.
        </p>
        <p className="body-text max-w-2xl mt-6">
          I have hands-on experience with Python, Exploratory Data Analysis (EDA),
          Machine Learning, model evaluation, deep learning fundamentals, NLP/Transformers,
          Generative AI, and deploying applications using FastAPI and Streamlit.
        </p>
        <p className="body-text max-w-2xl mt-6 mb-8">
          I care about reliability, maintainability, and measurable impact,
          turning experimental ideas into end-to-end AI products that solve
          real-world business problems.
        </p>
        <a
          href="https://ayeshuukhan.github.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 px-6 py-3 border-2 border-foreground bg-card text-foreground text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-[6px_6px_0px_0px_hsl(var(--brand)/0.45)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-foreground hover:text-background"
        >
          <Globe className="w-4 h-4" />
          <span>View Showcase Profile</span>
        </a>
      </div>
      </Reveal>
    </div>
  </SectionBlock>
);

export default AboutSection;

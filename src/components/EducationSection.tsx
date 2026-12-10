import SectionBlock from "./SectionBlock";
import Reveal from "./Reveal";

const education = [
  {
    degree: "B.S. in Artificial Intelligence - AI-focused specialization/coursework",
    school: "Pak Austria Facchocschule, Institute of Science and Technology",
    year: "Graduated",
  },

  {
    degree: "AI Engineering",
    school: "International Business Machines",
    year: "Certification",
  },
  {
    degree: "Machine Learning",
    school: "University of Washington",
    year: "Certification",
  },
];

const EducationSection = () => (
  <SectionBlock id="education" title="Education & Certifications">
    <div className="space-y-10">
      {education.map((item, i) => (
        <Reveal key={`${item.degree}-${item.school}`} delay={i * 120}>
        <div
          className="border-l-2 border-foreground/10 pl-6 py-2 hover:border-brand hover:pl-8 transition-all duration-300"
        >
          <h3 className="text-lg md:text-xl font-bold text-foreground">
            {item.degree}
          </h3>
          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mt-2">
            <span className="text-foreground font-medium">{item.school}</span>
            <span className="hidden md:inline text-foreground/20">|</span>
            <span className="font-mono text-sm text-foreground/60">
              {item.year}
            </span>
          </div>
        </div>
        </Reveal>
      ))}
    </div>
  </SectionBlock>
);

export default EducationSection;

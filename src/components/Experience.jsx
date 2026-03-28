const Experience = () => {
  const experiences = [
    {
      period: "August 2022 - Present",
      duration: "",
      company: "Suretree Systems Ltd.",
      position: "Software Engineer",
      description: "I started by bringing UI/UX designs to life using HTML, CSS, Angular, React, and Next.js — turning static mockups into responsive, interactive user experiences. From there, I collaborated with backend engineers to build scalable systems, including an ApiCallScheduler microservice using the .NET framework. As I grew, I took on maintaining and improving existing applications — adding new features and expanding system capabilities to support evolving needs. I also worked closely with a team of engineers to develop an AI-powered questioning system, which contributed to a 22.5% increase in site traffic. Along the way, I’ve contributed to a variety of internal projects, working across different languages and technologies, and continuously adapting to new challenges."
    },
    {
      period: "May 2024 - July 2025",
      duration: "1 year",
      company: "Harmonics Technology  Ltd.",
      position: "Frontend Developer",
      description: "I played a key role in developing and scaling multiple applications that directly supported core business operations and long-term company goals. Collaborating closely with the Lead Backend Engineer, I helped design and implement geo-calculation logic that optimized performance and significantly improved system response times. I also took ownership of improving the development lifecycle by implementing CI/CD pipelines, reducing deployment time by 40% and enabling faster, more reliable releases across teams. A major highlight of my work was leading development efforts on a primary timesheet and project management platform — building and refining features that streamlined team workflows, improved project visibility, and supported day-to-day operational efficiency. Beyond individual contributions, I consistently worked across different systems and technologies, ensuring scalability, maintainability, and continuous improvement of the company’s internal tools and platforms."
    },
    {
      period: "May 2021 - August 2022",
      duration: "1 year and 3 months",
      company: "AMG Energy Services Ltd.",
      position: "Frontend Developer Intern",
      description: "I collaborated with a team of backend engineers to develop a product backlog entry system using PHP, enabling structured storage and management of product data. Working alongside frontend engineers, I contributed to building the company’s website — helping translate design concepts into a functional, user-friendly interface. These experiences strengthened my ability to work across teams, understand different parts of the development cycle, and contribute effectively to delivering complete, production-ready solutions."
    }
  ];

  return (
    <div className="py-8 space-y-8">
      <h2 className="text-text-primary font-bold text-3xl tracking-tight">Experience</h2>
      <div className="grid gap-6">
        {experiences.map((exp, index) => (
          <div key={index} className="relative group p-6 rounded-2xl bg-secondary border border-border-color hover:border-accent/40 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent hidden md:flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-accent/20">
                  {exp.company.charAt(0)}
                </div>
                <div>
                  <h3 className="font-medium md:font-bold text-lg md:text-xl text-text-primary group-hover:text-accent transition-colors">{exp.company}</h3>
                  <p className="text-text-secondary font-normal md:font-medium text-sm md:text-base tracking-wide">{exp.position}</p>
                </div>
              </div>
              <div className="hidden md:flex flex-col md:items-end">
                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20">
                  {exp.period}
                </span>
                {exp.duration && (
                  <span className="text-xs text-text-secondary mt-1 font-medium">{exp.duration}</span>
                )}
              </div>
            </div>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed pl-0 md:pl-16">
              {exp.description}
            </p>
            <div className="flex md:hidden justify-between items-center gap-2 mt-4">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20">
                {exp.period}
              </span>
              {exp.duration && (
                <span className="text-xs text-text-secondary mt-1 font-medium">{exp.duration}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience
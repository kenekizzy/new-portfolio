const Experience = () => {
  const experiences = [
    {
      period: "July 2024 - Present",
      duration: "",
      company: "Quantum Innovations Ltd.",
      position: "Full-stack Developer",
      description: "I lead the development of cutting-edge web applications, taking charge of both front-end and back-end responsibilities."
    },
    {
      period: "May 2023 - July 2024",
      duration: "6 Months",
      company: "Innovate Tech Startup",
      position: "Junior Web Developer",
      description: "I lead the development of cutting-edge web applications, taking charge of both front-end and back-end responsibilities."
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
import { useState } from 'react'
import chevronUp from '../assets/svg/chevron-up.svg'
import projectIcon from '../assets/svg/file-text.svg'
import nairaCompare from '../assets/image/nairacompare.png'
import betCompare from '../assets/image/betcompare.png'
import estateManagement from '../assets/image/estate-management.png'
import providersPortal from '../assets/image/providers-portal.png'
import resure from '../assets/image/resure.png'
import rentEasy from '../assets/image/rent-eazy.png'
import ajoLoop from '../assets/image/ajo-loop.png'
import careGiver from '../assets/image/care-giver.png'

const Projects = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'React', 'Node.js', 'Angular', 'Vue.JS', 'Next js', 'C# and .Net', 'Nest JS', 'Databases'];

    const projects = [
        {
            title: "NairaCompare",
            description: "NairaCompare is a comprehensive financial comparison platform designed to empower users with real-time insights into the Nigerian financial market. It bridges the gap between traditional banking and modern digital finance, providing a seamless experience for users to compare exchange rates, monitor market trends, and make informed financial decisions.",
            tags: ["React", "Angular", "C# and .Net", "Databases"],
            image: nairaCompare,
            reverse: false,
            link: "https://nairacompare.ng",
            inProgress: false
        },
        {
            title: "Providers Portal",
            description: "Providers Portal is a comprehensive platform for managing and tracking providers information and providing them with access to the NairaCompare Platform to update their information.",
            tags: ["Next js", "C# and .Net", "Databases"],
            image: providersPortal,
            reverse: true,
            link: "https://providers.nairacompare.ng/",
            inProgress: false
        },
        {
            title: "BetCompare",
            description: "BetCompare is a comprehensive betting odds comparison platform designed to empower users with real-time insights into the betting market. It bridges the gap between traditional betting and modern digital finance, providing a seamless experience for users to compare odds, monitor market trends, and make informed betting decisions.",
            tags: ["React", "C# and .Net", "Databases"],
            image: betCompare,
            reverse: false,
            link: "https://betcompare.ng",
            inProgress: false
        },
        {
            title: "Estate Management",
            description: "An estate management platform designed to streamline property management operations for landlords, property managers, and real estate investors.",
            tags: ["React", "Node.js", "Databases"],
            image: estateManagement,
            reverse: true,
            link: "",
            inProgress: true
        },
        {
            title: "Resure",
            description: "An admin dashboard set up to monitor the activities of users on the YoaInsurance platform.",
            tags: ["Vue.JS", "C# and .Net", "Databases"],
            image: resure,
            reverse: false,
            link: "https://resure.ng",
            inProgress: false
        },
        {
            title: "Rent Easy",
            description: "A rent management platform designed to streamline rent payment and management operations for landlords, property managers, and real estate investors.",
            tags: ["Next js", "Nest JS", "Databases"],
            image: rentEasy,
            reverse: true,
            link: "https://rent-eazy.netlify.app/",
            inProgress: true
        },
        {
            title: "AjoLoop",
            description: "AjoLoop is a modern, user-friendly platform designed to revolutionize the way individuals and groups save money. Built with a focus on security, transparency, and ease of use, AjoLoop transforms the traditional Nigerian 'Ajo' (or 'Adashe') system into a seamless digital experience.",
            tags: ["Next js", "Nest JS", "Databases"],
            image: ajoLoop,
            reverse: false,
            link: "",
            inProgress: true
        },
        {
            title: "CareGiver",
            description: "A platform for health workers to connect with patients and provide care.",
            tags: ["Next js", "Nest JS", "Databases"],
            image: careGiver,
            reverse: true,
            link: "",
            inProgress: true
        },
    ];

    const filteredProjects = filter === 'All' ? projects : projects.filter(project => project.tags.includes(filter));

    return (
        <section className="bg-primary transition-colors">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-2 md:px-4 py-2 md:py-4 flex justify-between items-center bg-primary hover:bg-secondary transition-colors group"
            >
                <div className="flex items-center gap-3">
                    {/* <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <img src={projectIcon} alt="" className="w-5 h-5 opacity-70 dark:invert" />
                    </div> */}
                    <h2 className="text-xl font-bold tracking-tight text-text-primary font-Gabarito">PROJECTS</h2>
                </div>
                <img src={chevronUp} alt="" className={`${!isOpen ? 'rotate-180' : ''} transition-transform duration-300 dark:invert opacity-50`} />
            </button>

            {/* Accordion Content */}
            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="bg-accent h-12 flex items-center overflow-hidden">
                    <div className="animate-slide flex whitespace-nowrap gap-16 text-white font-bold text-sm tracking-widest px-4">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="flex items-center gap-4">
                                <img src={projectIcon} alt="" className="w-4 h-4 invert brightness-0" />
                                SELECTED PROJECTS
                            </span>
                        ))}
                    </div>
                </div>

                <div className="py-4 md:py-8 px-0 md:px-8 space-y-12">
                    <h2 className='text-xl text-left md:text-center text-text-secondary max-w-4xl md:mx-auto leading-relaxed font-Gabarito'>
                        In this section, I take you on a journey through a selection of my most impactful projects.
                        Each project represents not just a technical accomplishment, but a story of innovation, collaboration, and problem-solving.
                    </h2>

                    <div className='space-y-6'>
                        <h2 className='font-bold text-2xl text-text-primary text-center font-Gabarito'>Filter Projects by Category</h2>
                        <div className='flex flex-wrap items-center gap-3 mt-4'>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`px-4 py-1.5 rounded-full font-medium transition-all ${filter === cat
                                            ? 'bg-accent text-white shadow-lg shadow-accent/20 scale-105'
                                            : 'bg-secondary text-text-secondary border border-border-color hover:border-accent/40'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className='grid gap-8'>
                        {filteredProjects.map((project, idx) => (
                            <div
                                key={idx}
                                className={`flex flex-col-reverse ${project.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center bg-secondary p-2 md:p-8 rounded-3xl border border-border-color hover:border-accent/30 transition-all group`}
                            >
                                <div className='w-full md:w-1/2 overflow-hidden rounded-2xl bg-primary/50 p-4 border border-border-color'>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-2xl"
                                    />
                                </div>
                                <div className='w-full md:w-1/2 flex flex-col gap-6 bg-primary p-8 rounded-2xl shadow-sm border border-border-color'>
                                    <div className="flex items-center justify-between gap-4 flex-wrap">
                                        <h3 className='font-bold text-3xl text-text-primary group-hover:text-accent transition-colors font-Gabarito font-Gabarito'>{project.title}</h3>
                                        {project.inProgress && (
                                            <span className='bg-amber-500/10 rounded-full px-4 py-1.5 text-sm font-bold text-amber-500 border border-amber-500/20 whitespace-nowrap shadow-sm'>
                                                🚀 Coming Soon
                                            </span>
                                        )}
                                    </div>
                                    <p className='text-lg text-text-secondary leading-relaxed font-Gabarito font-Gabarito'>{project.description}</p>
                                    <div className='flex flex-wrap gap-2'>
                                        {project.tags.map(tag => (
                                            <span key={tag} className='bg-secondary font rounded-lg px-3 py-1 text-sm font-bold text-accent border border-accent/10'>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {project.link && (
                                        <a
                                            href={project.link || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className='text-accent font-bold text-lg inline-flex w-fit items-center gap-2 hover:gap-4 transition-all no-underline mt-2'
                                        >
                                            View Project
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects
import { useState } from "react";
import Experience from "./Experience";
import chevronUp from "../assets/svg/chevron-up.svg";
import userIcon from "../assets/svg/user.svg";
import aboutIcon from "../assets/svg/about.svg";
import memojiIcon from "../assets/svg/memoji.svg"

const About = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="bg-primary transition-colors">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-2 md:px-4 py-2 md:py-4 flex justify-between items-center bg-primary hover:bg-secondary transition-colors group"
            >
                <div className="flex justify-between items-center gap-3">
                    <h2 className="text-xl font-bold tracking-tight text-text-primary font-Gabarito">ABOUT</h2>
                </div>
                <img
                    src={chevronUp}
                    alt=""
                    className={`${!isOpen ? 'rotate-180' : ''} transition-transform duration-300 dark:invert opacity-50`}
                />
            </button>

            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px] md:max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="bg-accent h-12 flex items-center overflow-hidden">
                    <div className="animate-slide flex whitespace-nowrap gap-16 text-white font-bold text-sm tracking-widest px-4">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="flex items-center gap-4">
                                <img src={userIcon} alt="" className="w-4 h-4 invert brightness-0" />
                                ABOUT ME
                            </span>
                        ))}
                    </div>
                </div>

                <div className="py-4 md:py-8 px-0 md:px-8 space-y-6 md:space-y-12">
                <div className="py-4 md:py-8 px-0 md:px-8 space-y-6 md:space-y-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-16">
                        <div className="w-full md:w-[400px] h-[250px] rounded-2xl bg-accent/500 overflow-hidden flex items-center justify-center border border-accent/10 group">
                            <img src={aboutIcon} alt="" className="w-48 group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1">
                            <p className="text-base md:text-xl font-normal text-text-secondary leading-relaxed font-Gabarito">
                            Hello, I'm <span className="text-text-primary font-bold">Kene Kizito</span>, a <span className="text-accent font-semibold underline decoration-accent/20">Full-Stack Developer</span> who genuinely enjoys turning ideas into things people can use and rely on.
                            <br /><br />
                            My journey into tech started with curiosity — figuring out how things work, breaking them, and learning how to rebuild them better. Over time, that curiosity evolved into a deep passion for building complete digital experiences, from intuitive front-ends to solid, dependable back-end systems.
                            <br /><br />
                            I’ve worked across tools like React, Next.js, NestJS, and .NET, but beyond the tech, what really drives me is solving real problems — especially in everyday contexts where simple, well-built solutions can make a big difference.
                            <br /><br />
                            These days, I’m focused on creating scalable, meaningful products and constantly growing — not just as a developer, but as someone building things that actually matter.
                            </p>
                        </div>
                    </div>

                    <Experience />

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-4">
                            <h2 className="text-text-primary font-bold text-3xl tracking-tight">Approach</h2>
                            <p className="text-lg text-text-secondary font-Gabarito font-Gabarito leading-relaxed">
                                I believe in crafting solutions that not only meet functional requirements but also provide an exceptional user experience.
                                Collaborative by nature, I enjoy working with cross-functional teams to turn ideas into reality.
                                I stay abreast of emerging technologies to ensure that the solutions I build are <span className="text-text-primary font-medium">forward-looking and scalable</span>.
                            </p>
                        </div>
                        <div className="w-full h-[250px] rounded-2xl bg-accent/5 flex items-center justify-center border border-accent/10">
                            <img src={memojiIcon} alt="" className="w-48 grayscale opacity-50 contrast-125" />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-text-primary font-bold text-3xl tracking-tight font-Gabarito font-Gabarito">Awards & Certifications</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1].map((_, i) => (
                                <a href="https://www.freecodecamp.org/certification/erda/javascript-algorithms-and-data-structures" key={i} className="p-6 rounded-2xl bg-secondary border border-border-color hover:border-accent/50 transition-colors group">
                                    <h3 className="text-text-primary font-bold text-lg leading-tight group-hover:text-accent transition-colors font-Gabarito">JavaScript Algorithms and Data Structures</h3>
                                    <p className="text-accent font-medium mt-2 font-Gabarito">2022</p>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
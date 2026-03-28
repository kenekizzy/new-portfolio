import React, { useState } from 'react'
import chevronUp from '../assets/svg/chevron-up.svg'
import mailIcon from '../assets/svg/mail.svg'
import memoji from '../assets/image/29 10.png'
import rocketIcon from '../assets/svg/rocket.svg'
import githubIcon from '../assets/svg/github.svg'

const Contact = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="bg-primary transition-colors">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-2 md:px-4 py-2 md:py-4 flex justify-between items-center bg-primary hover:bg-secondary transition-colors group"
            >
                <div className="flex items-center gap-3">
                    {/* <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <img src={mailIcon} alt="" className="w-5 h-5 opacity-70 dark:invert" />
                    </div> */}
                    <h2 className="text-xl font-bold tracking-tight text-text-primary font-Gabarito">CONTACT</h2>
                </div>
                <img src={chevronUp} alt="" className={`${!isOpen ? 'rotate-180' : ''} transition-transform duration-300 dark:invert opacity-50`} />
            </button>

            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px] md:max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="bg-accent h-12 flex items-center overflow-hidden">
                    <div className="animate-slide flex whitespace-nowrap gap-16 text-white font-bold text-sm tracking-widest px-4">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="flex items-center gap-4">
                                <img src={mailIcon} alt="" className="w-4 h-4 invert brightness-0" />
                                LET'S WORK TOGETHER
                            </span>
                        ))}
                    </div>
                </div>

                <div className="px-2 py-4 md:p-12 flex flex-col lg:flex-row gap-16 lg:gap-32">
                    <div className="flex-1 space-y-12">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight font-Gabarito">Let’s talk!</h2>
                                <img src={memoji} alt="Memoji" className="w-16 h-16 md:w-20 md:h-20 drop-shadow-lg" />
                            </div>
                            <p className="text-xl text-text-secondary max-w-md leading-relaxed font-Gabarito">
                                Fill out the form and you’ll get a response within the next 24 hours. I'm excited to hear about your project!
                            </p>
                        </div>

                        <form className="space-y-10">
                            <div className="flex gap-8 group">
                                <div className="hidden sm:flex flex-col items-center">
                                    <span className="w-10 h-10 rounded-full border-2 border-border-color group-focus-within:border-accent group-focus-within:text-accent flex items-center justify-center text-sm font-bold text-text-secondary transition-colors">1</span>
                                    <div className="w-0.5 flex-1 bg-border-color my-4 group-focus-within:bg-accent/30 transition-colors"></div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <label className="block text-xl font-bold text-text-primary font-Gabarito">What is your name?</label>
                                    <input
                                        type="text"
                                        placeholder="Enter name"
                                        className="w-full bg-secondary text-text-primary px-6 py-4 font-Gabarito rounded-xl border-2 border-border-color focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/50 text-lg"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-8 group">
                                <div className="hidden sm:flex flex-col items-center">
                                    <span className="w-10 h-10 rounded-full border-2 border-border-color group-focus-within:border-accent group-focus-within:text-accent flex items-center justify-center text-sm font-bold text-text-secondary transition-colors">2</span>
                                    <div className="w-0.5 flex-1 bg-border-color my-4 group-focus-within:bg-accent/30 transition-colors"></div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <label className="block text-xl font-bold text-text-primary font-Gabarito">What is your email address?</label>
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        className="w-full bg-secondary text-text-primary px-6 py-4 font-Gabarito rounded-xl border-2 border-border-color focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/50 text-lg"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-8 group">
                                <div className="hidden sm:flex flex-col items-center text-center">
                                    <span className="w-10 h-10 rounded-full border-2 border-border-color group-focus-within:border-accent group-focus-within:text-accent flex items-center justify-center text-sm font-bold text-text-secondary transition-colors">3</span>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <label className="block text-xl font-bold text-text-primary font-Gabarito">Describe the project you have in mind</label>
                                    <textarea
                                        placeholder="Enter description"
                                        rows="5"
                                        className="w-full bg-secondary text-text-primary px-6 py-4 font-Gabarito rounded-xl border-2 border-border-color focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/50 resize-none text-lg"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex justify-center md:justify-endpt-6">
                                <button
                                    type="submit"
                                    className="bg-accent text-white px-10 py-4 rounded-2xl font-bold text-lg font-Gabarito flex justify-center items-center gap-3 hover:opacity-90 shadow-xl shadow-accent/20 transition-all active:scale-95 sm: w-full"
                                >
                                    Send Message
                                    <img src={rocketIcon} alt="" className="w-6 h-6 invert brightness-0" />
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="lg:w-80 lg:pt-48 space-y-12">
                        <div className="space-y-3">
                            <h3 className="text-2xl font-bold text-text-primary font-Gabarito">Social</h3>
                            <p className="text-lg text-text-secondary font-Gabarito">Let's connect on digital spaces.</p>
                        </div>

                        <div className="grid gap-4">
                            <a href="https://github.com/kenekizzy?tab=repositories" className="flex items-center gap-4 p-4 rounded-2xl bg-secondary border border-border-color hover:border-accent/40 group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center border border-border-color group-hover:border-accent/20 transition-colors shadow-sm">
                                    <img src={githubIcon} alt="Github" className="w-7 h-7 dark:invert" />
                                </div>
                                <span className="text-lg font-bold text-text-primary font-Gabarito group-hover:text-accent transition-colors">Github</span>
                            </a>
                            <a href="https://www.linkedin.com/in/kene-kizito-93b557171/" className="flex items-center gap-4 p-4 rounded-2xl bg-secondary border border-border-color hover:border-accent/40 group transition-all">
                                <div className="w-12 h-12 bg-[#0077B5] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                </div>
                                <span className="text-lg font-bold text-text-primary font-Gabarito group-hover:text-accent transition-colors">LinkedIn</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
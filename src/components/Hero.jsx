import { useState } from 'react'
import heroImage from '../assets/image/hero-image.png'
import downloadIcon from '../assets/svg/file-text.svg'
import copyIcon from '../assets/svg/copy.svg'
import resume from '../assets/Kene_Nduka_Resume_.pdf'

const Hero = () => {
    const [copied, setCopied] = useState(false)

    const handleCopyEmail = async () => {
        await navigator.clipboard.writeText("ndukasquad@gmail.com")
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <section className="flex flex-col md:flex-row items-center justify-between px-5 md:px-20 py-6 md:py-12 bg-primary transition-colors">
            <div className="flex flex-col gap-8 w-full md:w-[500px]">
                <div className='flex flex-row gap-2 items-center'>
                    <div className='relative flex items-center justify-center w-5 h-5'>
                        <div className='absolute w-full h-full bg-accent opacity-20 rounded-full animate-ping'></div>
                        <div className='w-2.5 h-2.5 bg-accent rounded-full'></div>
                    </div>
                    <h3 className='text-sm font-medium text-accent uppercase tracking-wider font-Gabarito'>Available for work</h3>
                </div>
                <div className="space-y-12">
                    <h2 className="text-4xl md:text-6xl font-bold text-text-primary leading-tight font-Gabarito">
                        Hi there! I’m <span className="text-accent underline decoration-accent/30 decoration-8 underline-offset-8">Kene,</span>
                    </h2>
                    <p className="text-xl text-text-secondary max-w-lg leading-relaxed font-Gabarito">
                        A software engineer who blends clean code with thoughtful design — building fast, reliable, and beautifully crafted digital experiences.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row flex-wrap gap-4 mt-4">
                    <a href={resume} download="Kene_Nduka_Resume.pdf" className="bg-accent text-white  px-8 py-3 rounded-xl font-semibold font-Gabarito font-Gabarito flex justify-center items-center gap-3 hover:opacity-90 shadow-lg shadow-accent/20 transition-all active:scale-95">
                        <img src={downloadIcon} alt="" className="w-5 h-5 invert brightness-0" />
                        Download Resume
                    </a>
                    <button
                        onClick={handleCopyEmail}
                        className="bg-transparent text-text-primary border-2 border-border-color px-8 py-3 rounded-xl font-semibold font-Gabarito font-Gabarito flex justify-center items-center gap-3 hover:bg-secondary transition-all active:scale-95"
                    >
                        <img src={copyIcon} alt="" className="w-5 h-5 dark:invert" />
                        {copied ? "Copied!" : "Copy Email"}
                    </button>
                </div>
            </div>
            <div className='mt-12 md:mt-0 relative group'>
                <div className="absolute inset-0 bg-accent rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity animate-pulse"></div>
                <img src={heroImage} alt="hero" className="w-[300px] md:w-[450px] relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
            </div>
        </section>
    )
}

export default Hero
import { useState } from 'react'
import chevronUp from '../assets/svg/chevron-up.svg'
import projectIcon from '../assets/svg/file-text.svg'
import reactIcon from '../assets/svg/react2.svg'
import cssIcon from '../assets/svg/css.svg'
import htmlIcon from '../assets/svg/html.svg'
import jsIcon from '../assets/svg/javascript.svg'
import bitBucketIcon from '../assets/svg/bitbucket.svg'
import angularIcon from '../assets/svg/angular.svg'
import vueIcon from '../assets/svg/vue.svg'
import nodeIcon from '../assets/svg/node.svg'
import pythonIcon from '../assets/svg/python.svg'
import phpIcon from '../assets/svg/php.svg'
import slackIcon from '../assets/svg/slack.svg'
import jiraIcon from '../assets/svg/jira.svg'
import csharpIcon from '../assets/svg/c-sharp.svg'
import nextIcon from '../assets/svg/next.svg'
import nestjsIcon from '../assets/svg/nest-js-icon.svg'
import azureIcon from '../assets/svg/azure-icon.svg'

const TechStack = () => {
    const [isOpen, setIsOpen] = useState(false);

    const tech = {
        Frontend: [
            { name: 'React', icon: reactIcon },
            { name: 'JavaScript', icon: jsIcon },
            { name: 'HTML5', icon: htmlIcon },
            { name: 'CSS3', icon: cssIcon },
            { name: 'Vue.js', icon: vueIcon },
            { name: 'Angular', icon: angularIcon },
            { name: 'Next.js', icon: nextIcon }
        ],
        Backend: [
            { name: 'Node.js', icon: nodeIcon },
            { name: 'Python', icon: pythonIcon },
            { name: 'PHP', icon: phpIcon },
            { name: 'Nest.js', icon: nestjsIcon },
            { name: 'C# and .Net', icon: csharpIcon },
        ],
        Productivity: [
            { name: 'Azure', icon: azureIcon },
            { name: 'Slack', icon: slackIcon },
            { name: 'BitBucket', icon: bitBucketIcon },
            { name: 'Jira', icon: jiraIcon },
        ]
    };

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
                    <h2 className="text-xl font-bold tracking-tight font-Gabarito text-text-primary">TECHSTACK</h2>
                </div>
                <img src={chevronUp} alt="" className={`${!isOpen ? 'rotate-180' : ''} transition-transform duration-300 dark:invert opacity-50`} />
            </button>

            {/* Accordion Content */}
            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px] md:max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="bg-accent h-12 flex items-center overflow-hidden">
                    <div className="animate-slide flex whitespace-nowrap gap-16 text-white font-bold text-sm tracking-widest px-4">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="flex items-center gap-4">
                                <img src={projectIcon} alt="" className="w-4 h-4 invert brightness-0" />
                                TECH STACK
                            </span>
                        ))}
                    </div>
                </div>

                <div className="py-4 md:py-8 px-0 md:px-8 space-y-12">
                    <h2 className='text-xl text-left md:text-center text-text-secondary max-w-4xl md:mx-auto leading-relaxed font-Gabarito'>
                        As a Full-Stack Developer, I leverage a versatile array of skills and technologies to bring projects to life.
                        Here's a glimpse into my tech stack:
                    </h2>

                    <div className='grid gap-12'>
                        {Object.entries(tech).map(([category, items]) => (
                            <div key={category} className="space-y-6">
                                <h3 className="text-text-primary font-bold text-2xl flex items-center gap-3 font-Gabarito">
                                    <span className="w-1.5 h-6 bg-accent rounded-full"></span>
                                    {category}
                                </h3>
                                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                                    {items.map((item) => (
                                        <div key={item.name} className="flex items-center gap-4 p-4 rounded-xl bg-secondary border border-border-color hover:border-accent/40 transition-all group">
                                            <div className='w-14 h-14 bg-primary rounded-xl flex items-center justify-center border border-border-color group-hover:border-accent/20 transition-colors shadow-sm'>
                                                <img src={item.icon} alt={item.name} className="w-8 h-8 group-hover:scale-110 transition-transform" />
                                            </div>
                                            <span className="text-lg font-bold text-text-primary group-hover:text-accent transition-colors font-Gabarito">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TechStack
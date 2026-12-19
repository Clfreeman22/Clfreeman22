import { Download } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import EmployerEntry from '../components/EmployerEntry'
import { jobs } from '../data/employers'

function Resume() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex items-center justify-between">
                <h1 className="text-4xl font-bold text-primary">
                    Resume
                </h1>
                <a href="/doucments/Charles_Freeman_Resume.pdf"
                   download
                   className="flex items-center gap-2 rounded-md
                              bg-primary px-4 py-3 text-white
                              transition-colors hover:bg-primary-hover">
                    <Download size={20} />
                    Download PDF
                </a>
            </div>
            <article className="mt-8 rounded-md border border-border bg-surface p-6 sm:p-10">
                <section className='mb-8'>
                    <SectionHeading title = "Charles Freeman" />
                    <p>
                        Like a boss
                    </p>
                </section>
                <section className='mb-8'>
                    <SectionHeading title = {"Personal Bio"} />
                    <p>
                        Like a boss
                    </p>
                </section>
                <section className='mb-8'>
                    <SectionHeading title = "Professional Summary" />
                    <p>
                        Like a boss
                    </p>
                </section>
                <section className='mb-8'>
                    <SectionHeading title = "Education" />
                    <p>
                        Like a boss
                    </p>
                </section>
                <section className='mb-8'>
                    <SectionHeading title = "Experience" />
                        
                    {jobs.map(employer => (
                    <EmployerEntry
                    key={employer.id}
                    employer={employer}/>
                    ))}
                    
                </section>
                <section className='mb-8'>
                    <SectionHeading title = "Projects" />
                    <p>
                        Like a boss
                    </p>
                </section>
                <section className='mb-8'>
                    <SectionHeading title = "Skills" />
                    <p>
                        Like a boss
                    </p>
                </section>
                
            </article>
        </section>
    )
}

export default Resume
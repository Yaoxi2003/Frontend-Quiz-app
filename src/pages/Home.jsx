import data from '../data/data.json'
import { Link } from "react-router-dom";

export default function Home(props) {
    // Get data from json
    const quizData = data.quizzes

    const entryList = quizData.map(
        entry => (
        <Link key={entry.id} to={`/quiz/${entry.title}`} className= {`primary-btn ${props.prompt.whiteToGrey}`} >
          <div className='flex items-center gap-5'>
            <picture className={`rounded-lg p-2 ${entry.title==='HTML' ? 'bg-Orange' 
              : entry.title==='Accessibility' ? 'bg-Purple' 
              : entry.title==='CSS' ? 'bg-Green' 
              : entry.title==='JavaScript' ? 'bg-lightBlue' 
              : null }`}><img src={entry.icon} alt="logo" />
            </picture>
            <h2 className={`option ${props.prompt.titleToWhite}`}>{entry.title}</h2>
          </div>
        </Link>
      )
    )

    return (
        <section>
            {/* content */}
            <div className="max-w-mobileContent sm:max-w-tabletContent lg:max-w-maxContent mx-auto px-[24px]">
                <header className="py-6 flex justify-end lg:py-25">
                    {props.modeBtn}
                </header>
                {/* quiz entry*/}
                <div className="py-6 flex flex-col gap-[40px] sm:gap-[64px] lg:gap-[128px] lg:flex-row lg:justify-between">
                    <div className="lg:w-1/2">
                        <h2 className={`title mb-6 lg:mb-12 ${props.prompt.titleToWhite}`}>Welcome to the <span className={`subtitle ${props.prompt.titleToWhite}`}>Frontend Quiz!</span></h2>
                        <p className={`body ${props.prompt.bodyToBlue}`}>Pick a subject to get started.</p>
                    </div>
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        {entryList}
                    </div>
                </div>
            </div>
        </section>
    )
}


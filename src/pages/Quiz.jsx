import { Link, useParams } from "react-router-dom"
import data from '../data/data.json'
import { useState } from "react"

export default function Quiz(props) {
    const { subject } = useParams()
    
    // State
    const [numberQ, setNumberQ] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null) 
    const [isSubmitted, setIsSubmitted] = useState(false)     
    const [isError, setIsError] = useState(false)
    const [isCompleted, setIsCompleted] = useState(false)
    const [score, setScore] = useState(0)

    // Identify the question in questions array
    const findQuiz = data.quizzes.find(item => subject === item.title)
    const questions = findQuiz.questions
    const currentQuestion = questions[numberQ]

    // Logos
    const logo = (
        <div className='flex items-center gap-5'>
            <picture className={`rounded-lg p-2 ${subject==='HTML' ? 'bg-Orange' 
                : subject==='Accessibility' ? 'bg-Purple' 
                : subject==='CSS' ? 'bg-Green' 
                : subject==='JavaScript' ? 'bg-lightBlue' 
                : null }`}><img src={findQuiz.icon} alt="logo" />
            </picture>
            <h2 className={`quiz-type ${props.prompt.titleToWhite}`}>{findQuiz.title}</h2>
        </div>
    )

    // Progress bar (
    const progressWidth = ((numberQ + 1) / questions.length) * 100 + '%'
    const progressBar = (
        <div className="w-full bg-white rounded-full h-4 overflow-hidden lg:mt-25">
             <div 
               className="bg-darkPurple h-4 rounded-full transition-all duration-500 ease-out" 
               style={{width: progressWidth}} 
             ></div>
        </div>
    )

    // Alert
    const alert = (
        <div className="mt-4 flex justify-center w-full items-center gap-4">
            <img src='/images/icon-error.svg' alt="error icon"/>
            <p className={`text-t5sm lg:text-t6 ${props.prompt.alertColor}`}>Please select an answer</p>
        </div>
    )

    // ======== Handle functions ==========
    function handleSelect(answer) {
        if (!isSubmitted) {
            setSelectedAnswer(answer)
        }
    }

    function handleSubmit() {
        if (!selectedAnswer) {
            setIsError(true)
            return
        }
        if (selectedAnswer === currentQuestion.answer) {
            setScore(prev => prev + 1)
        }
        setIsSubmitted(true)
        setIsError(false)
    }

    function handleNext() {
        if (numberQ < questions.length - 1) {
            setNumberQ(prev => prev + 1)
            setSelectedAnswer(null) 
            setIsSubmitted(false)   
        } else {
            setIsCompleted(true)
        }
    }


    // Option entry 
    const str = ['A', 'B', 'C', 'D']
    const answerEntry = currentQuestion.options.map((item, index) => {
        const isSelected = selectedAnswer === item
        const isCorrect = item === currentQuestion.answer
    
        let borderColor = 'border-transparent' 
        let pad = 'bg-bg text-body'
        let icon = null

        if (!isSubmitted && isSelected) {
            borderColor = 'border-darkPurple'
            pad = 'bg-darkPurple text-white'
        }

        if (isSubmitted) {
            if (isCorrect) {
                if (isSelected) {
                    icon = '/images/icon-correct.svg'
                    pad = 'bg-darkGreen text-white'
                    borderColor = 'border-darkGreen'
                } else if (!isSelected) {
                    icon = '/images/icon-correct.svg'
                }
            } else if (isSelected) {
                borderColor = 'border-Red'      
                icon = '/images/icon-error.svg'
                pad = 'bg-Red text-white'
            }
        }

        return (
            <button 
                key={index} 
                onClick={() => handleSelect(item)}
                className={`group primary-btn entry-btn border-2 ${borderColor} flex justify-between w-full ${props.prompt.whiteToGrey} ${props.prompt.titleToWhite}`}>
                <div className='flex items-center gap-5 option'>
                    <p className={`text-body rounded-lg py-2 px-4 transition-colors duration-300 ${pad}`}>
                        {str[index]}
                    </p>
                    {item}
                </div>

                {/* toggle icons */}
                {icon && <img src={icon} alt="status icon" />}
            </button>
        )
    }) 

    // main Field
    const content = (
        <div className="lg:flex lg:justify-between lg:gap-[110px]">
            {/* question field */}
            <div className="flex flex-col gap-4 sm:gap-8 lg:w-[40%] mb-10 lg:mb-0">   
                <p className={`body ${props.prompt.bodyToBlue}`}>Question {numberQ + 1} of {questions.length}</p>
                <h3 className={`question ${props.prompt.titleToWhite}`}>{currentQuestion.question}</h3>
                {progressBar}
            </div>
            {/* answer field */}
            <div className="lg:w-[60%] flex flex-col gap-4">
                {answerEntry}
                
                {!isSubmitted ? (
                    <button onClick={handleSubmit} className="primary-btn submit-btn sm:mt-4">
                        Submit Answer
                    </button>
                ) : (
                    <button onClick={handleNext} className="primary-btn submit-btn sm:mt-4">
                        Next Question
                    </button>
                )}
                {isError && alert}
            </div>
        </div>
    )

    const showScore = (
        <div className="lg:flex lg:justify-between lg:gap-[110px]">
            <h2 className={`my-8 lg:my-0 title lg:w-[40%] ${props.prompt.titleToWhite}`}>Quiz completed <span className={`subtitle ${props.prompt.titleToWhite}`}>You scored...</span></h2>
            {/* Final scores result */}
            <div className="lg:w-[50%] flex flex-col gap-6">
                <div className={`rounded-xl p-[32px] sm:p-[48px] ${props.prompt.whiteToGrey} flex flex-col items-center gap-4 shadow-lg`}>
                    {logo}
                    <h1 className={`score ${props.prompt.titleToWhite}`}>{score}</h1>
                    <p className={`body ${props.prompt.bodyToBlue}`}>out of 10</p>
                </div>
                <Link to='/' className="primary-btn submit-btn">Play Again</Link>
            </div>
        </div>
    )

    return (
        <section>
            <div className="max-w-mobileContent sm:max-w-tabletContent lg:max-w-maxContent mx-auto px-[24px]">
                <header className="py-6 flex justify-between items-center gap-6 sm:py-12 lg:py-20">
                    {logo}
                    {props.modeBtn}
                </header>
                {isCompleted ? showScore : content}
            </div> 
        </section>
    )
}


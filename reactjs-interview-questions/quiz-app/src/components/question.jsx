import React from 'react'

const Question = ({ question, currentQustion, onAnswerClick = () => { } }) => {
    return (
        <div className='question'>
            <h2>{currentQustion + 1}. {question.question}</h2>
            <ul className='options'>
                {
                    question.answerOptions.map((option, index) => {
                        return <li key={option.text}>{
                            <button onClick={() => onAnswerClick(option.isCorrect)}>
                                {index + 1}. {option.text}
                            </button>
                        }</li>
                    })
                }
            </ul>
        </div>
    )
}

export default Question

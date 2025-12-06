import React from 'react'
import questions from '../constants/questions.json';
const Result = ({ userAnswers, questions, resetQuiz = () => { } }) => {

    const correctAns = userAnswers.filter((ans) => ans).length;
    // console.log("userAnswers", userAnswers)


    const correctAnswers = questions.map((q) => {
        return q.answerOptions.find((ans) => ans.isCorrect === true).text
    })
    // console.log(correctAnswers)



    return (
        <div className='results'>
            <h2>Results</h2>
            <p>You Answered {correctAns} out of {questions.length} questions</p>
            <button className='resetQuiz' type='button' onClick={() => resetQuiz()}>Reset Quiz</button>
            <ul>
                {
                    questions.map((question, index) => {
                        return <li key={index} data-correct={userAnswers[index]}> Q{index + 1}. {question.question}
                            <span style={{ color: "yellowgreen" }}> Corect Ans : - {correctAnswers[index]}</span>
                        </li>
                    })
                }
            </ul>
        </div>
    )
}

export default Result

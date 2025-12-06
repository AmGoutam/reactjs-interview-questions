import React, { useState } from 'react'
import Question from './components/question';
import questions from './constants/questions.json';
import Result from './components/result';

const App = () => {
  const [currentQustion, setCurrentQustion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);


  const handleNextQustion = (isCorrect) => {
    setCurrentQustion(currentQustion + 1);
    setUserAnswers([...userAnswers, isCorrect])
  }


  const resetQuiz = () => {
    setCurrentQustion(0)
    setUserAnswers([])
  }



  return (
    <div className='container'>
      <h1>World Quiz</h1>
      {/* Qustions Components */}
      {
        currentQustion < questions.length && (
          <Question question={questions[currentQustion]} onAnswerClick={handleNextQustion} currentQustion={currentQustion}/>
        )
      }
      {/* Results Components */}
      {
        currentQustion === questions.length && (<Result userAnswers={userAnswers} questions={questions} resetQuiz={resetQuiz} />)
      }
    </div>
  )
}

export default App

import { useState } from 'react';
import { data } from '../../assets/data'
import './Quiz.css'
import { useRef } from 'react';
const Quiz = () => {
    const [index, setIndex] = useState(0);
    const [question, setQuestion] = useState(data[index]);
    const [lock, setLock] = useState(false);
    const option1 = useRef(null);
    const option2 = useRef(null);
    const option3 = useRef(null);
    const option4 = useRef(null);
    const [score, setScore] = useState(0);
    const [result, setResult] = useState(false);
    const option_array = [option1, option2, option3, option4];
    // console.log(question);
    const nextButton = () => {
        if (lock === true) {
            if (index == data.length - 1) {
                setResult(true);
                return 0;
            }
            console.log(index);
            setIndex(index + 1)
            console.log(index);
            setQuestion(data[index + 1]);
            setLock(false);
            option_array.map((option) => {
                option.current.classList.remove("correct");
                option.current.classList.remove("wrong");
            })
        }
    }

    const checkAnswer = (e, ans) => {
        console.log(option1, option2, option3, option4)
        if (lock === false) {
            if (question.ans === ans) {
                e.target.classList.add("correct");
                setScore(score => score + 1)
            }
            else {
                e.target.classList.add("wrong")
                option_array[question.ans - 1].current.classList.add("correct")
            }
            setLock(true)
        }

    }
    const resetTest = () => {
        setIndex(0);
        setQuestion(data[0]);
        setLock(false);
        setScore(0);
        setResult(false);
    }
    // console.log(score);
    return (
        <>
            <div className="container">
                {result ? <><h2>Your score is - {score} out of {data.length} </h2><button onClick={resetTest}>Reset</button></> : <>
                    <h1>Quiz App</h1>
                    <hr />
                    <h2>{index + 1}. {question.question}</h2>
                    <ul>
                        <li ref={option1} onClick={(e) => { checkAnswer(e, 1) }}>{question.option1}</li>
                        <li ref={option2} onClick={(e) => { checkAnswer(e, 2) }}>{question.option2}</li>
                        <li ref={option3} onClick={(e) => { checkAnswer(e, 3) }}>{question.option3}</li>
                        <li ref={option4} onClick={(e) => { checkAnswer(e, 4) }}>{question.option4}</li>
                    </ul>
                    <button onClick={nextButton} disabled={!lock} className={lock ? "active" : "disabled1"}
                    >
                        Next
                    </button>

                    <div className="index">{index + 1} of {data.length} question</div>
                </>}
            </div>
        </>
    )
}
export default Quiz;
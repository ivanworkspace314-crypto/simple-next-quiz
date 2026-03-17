"use client";
import React, { useState } from "react";
import {ShuffledQuestions} from "./questions";

const page = () => {
  const [startHidden, setStartHidden] = useState(false);
  const [questionHidden, setQuestionHidden] = useState(true);
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [shuffledQuestion, setShuffledQuestion] = useState([]);
  const isQuizFinished =
    startHidden &&
    shuffledQuestion.length > 0 &&
    currentQuestionNumber === shuffledQuestion.length;
  const currentQuestion = shuffledQuestion[currentQuestionNumber];

  function startButtonHandler() {
    setShuffledQuestion(ShuffledQuestions());
    setCurrentQuestionNumber(0);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setStartHidden(true);
    setQuestionHidden(false);
  }

  function answerButtonHandler(option) {
    if (isAnswered) return;

    if (option.correct) {
      setCorrectAnswersCount((prevCorrectAnswers) => prevCorrectAnswers + 1);
    }

    setIsAnswered(true);

    //showing the next question button
  }

  function nextButtonHandler(){
    setIsAnswered(false);
    setCurrentQuestionNumber((prevQuestionNumber) => prevQuestionNumber + 1);
  }

  return (
    <div className="container">
      <div id="question-container" className={questionHidden || isQuizFinished ? "hide" : ""}>
        <div id="question">{currentQuestion?.question}</div>
        <div id="answer-buttons" className="btn-grid">
          {currentQuestion?.options.map((option) => (
            <button
              onClick={() => answerButtonHandler(option)}
              key={option.text}
              disabled={isAnswered}
              className={`btn${isAnswered ? (option.correct ? " btn-correct" : " btn-wrong") : ""}`}
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      <div className="controls">
        <button
          onClick={startButtonHandler}
          id="start-btn"
          className={`start-btn btn${startHidden ? " hide" : ""}`}
        >
          Start
        </button>
        <button onClick={nextButtonHandler}id="next-btn" className={`next-btn btn${isAnswered ? "" : " hide"}`}>
          Next
        </button>
      </div>
      
      <h1 className={`${isQuizFinished ? "finish-text" : " hide"}`}>
        You finished the quiz {correctAnswersCount}/{shuffledQuestion.length}
      </h1>
    </div>
  );
};

export default page;

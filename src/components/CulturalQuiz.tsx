import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/wayangData';

export function CulturalQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section id="quiz" className="py-16 sm:py-24 border-b border-[#E5DFD3]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-2">
            05. Cultural Knowledge Check
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            Test Your Wayang Suket & Pentingsari Insights
          </h2>
          <p className="mt-3 text-base text-[#44403C]">
            Review what you discovered about mendong grass preparation, Javanese folk puppetry, and
            our Cul.Ex expedition.
          </p>
        </div>

        <div className="rounded-xl bg-[#F3EFE6] border border-[#E2DBC9] p-6 sm:p-10">
          {isFinished ? (
            <div className="text-center py-4 space-y-5">
              <p className="text-xs font-mono uppercase tracking-widest text-[#78716C]">
                Exhibition Assessment Complete
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] tabular-nums">
                {score} / {QUIZ_QUESTIONS.length} Correct
              </h3>
              <p className="max-w-lg mx-auto text-sm sm:text-base text-[#44403C] leading-relaxed">
                {score === QUIZ_QUESTIONS.length
                  ? 'Outstanding work! You demonstrated complete mastery of Wayang Suket history, mendong craft science, and Pentingsari cultural heritage.'
                  : score >= 3
                    ? 'Great effort! You understand the core traditions behind grass puppetry and Pentingsari eco-cultural preservation.'
                    : 'Good start—revisit the history timeline and material craft guide above, then try again!'}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Knowledge Check</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs font-mono text-[#57534E] mb-3 tabular-nums">
                <span>
                  Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span>Score: {score}</span>
              </div>
              <div className="w-full h-1.5 bg-[#E2DBC9] rounded-full overflow-hidden mb-7">
                <div
                  className="h-full bg-[#14532D] transition-all duration-300"
                  style={{
                    width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1C1917] leading-snug mb-6">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'bg-[#FBF9F5] border-[#D6CEBE] text-[#1C1917] hover:bg-[#EAE3D5]';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      buttonStyle = 'bg-[#ECFDF5] border-[#14532D] text-[#14532D]';
                    } else if (isThisSelected) {
                      buttonStyle = 'bg-[#FEF2F2] border-[#991B1B] text-[#991B1B]';
                    } else {
                      buttonStyle = 'bg-[#FBF9F5]/60 border-[#E2DBC9] text-[#78716C]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full px-4 py-3.5 text-left rounded-lg border text-sm sm:text-base font-medium flex items-center justify-between gap-4 transition-colors ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono shrink-0">
                          <XCircle className="w-4 h-4" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="mt-6 pt-5 border-t border-[#D6CEBE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-[#292524] leading-relaxed max-w-xl">
                    <span className="font-semibold">
                      {isCorrect ? 'Correct answer: ' : 'Curatorial note: '}
                    </span>
                    {currentQuestion.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Results'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

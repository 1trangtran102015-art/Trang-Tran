import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, ArrowRight, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quangNamData';

export const QuizGame: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getRankInfo = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        title: 'Thổ địa Quảng Nam chính hiệu',
        summary: 'Xuất sắc! Bạn nắm vững cả lịch sử di sản lẫn bí quyết ẩm thực xứ Quảng.',
      };
    }
    if (finalScore >= 3) {
      return {
        title: 'Nhà thám hiểm Đất Quảng',
        summary: 'Rất tốt! Chỉ cần thêm một chuyến khám phá nữa là bạn sẽ thông thạo mọi ngóc ngách Quảng Nam.',
      };
    }
    return {
      title: 'Tân binh Phố Hội',
      summary: 'Khởi đầu thú vị! Hãy xem lại phần Khám phá 3D và Góc Ẩm thực rồi thử sức lại nhé.',
    };
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 max-w-4xl mx-auto">
      {!finished ? (
        <div className="space-y-6">
          {/* Progress & Score header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-600">
              <HelpCircle className="w-4 h-4 text-amber-700" />
              <span className="font-semibold text-stone-900 tabular-nums">
                Câu {currentIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.topic}</span>
            </div>

            <div className="text-xs sm:text-sm font-medium text-teal-800 tabular-nums">
              Điểm hiện tại: {score}/{QUIZ_QUESTIONS.length}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-600 transition-transform duration-300 origin-left"
              style={{
                transform: `scaleX(${(currentIndex + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length})`,
              }}
            />
          </div>

          {/* Question */}
          <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug text-balance">
            {currentQuestion.question}
          </h3>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isOptionCorrect = idx === currentQuestion.correctIndex;

              let buttonClasses =
                'border-stone-200 bg-[#FAF9F6] text-stone-800 hover:border-amber-600 hover:bg-amber-50/60';
              if (hasAnswered) {
                if (isOptionCorrect) {
                  buttonClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (isSelected) {
                  buttonClasses = 'border-rose-600 bg-rose-50 text-rose-950';
                } else {
                  buttonClasses = 'border-stone-200 bg-stone-50 text-stone-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 min-h-[52px] ${buttonClasses}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-white border border-stone-200 text-stone-700 shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-relaxed">
                      {option}
                    </span>
                  </div>

                  {hasAnswered && isOptionCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Đúng</span>
                    </span>
                  )}
                  {hasAnswered && isSelected && !isOptionCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-5 h-5" />
                      <span>Sai</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Button */}
          {hasAnswered && (
            <div className="pt-2 space-y-4">
              <div
                className={`p-4 rounded-xl border text-sm sm:text-base leading-relaxed ${
                  isCorrect
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/90 border-amber-200 text-stone-800'
                }`}
              >
                <div className="font-semibold mb-1">
                  {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi — cùng tìm hiểu nhé:'}
                </div>
                <p>{currentQuestion.explanation}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {currentIndex + 1 < QUIZ_QUESTIONS.length
                      ? 'Câu tiếp theo'
                      : 'Xem kết quả'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Completion Summary */
        <div className="text-center py-6 space-y-5 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-teal-800">
              Hoàn thành thử thách Thổ địa
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              {getRankInfo(score).title}
            </h3>
            <p className="font-mono text-lg font-semibold text-amber-700 tabular-nums">
              Điểm số: {score} / {QUIZ_QUESTIONS.length} câu đúng
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed pt-1">
              {getRankInfo(score).summary}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chơi lại từ đầu</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

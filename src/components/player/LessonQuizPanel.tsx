import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QuizQuestion, QuizResult } from '../../types/lms';

interface LessonQuizPanelProps {
  courseId: string;
  lessonId: string;
  questions: QuizQuestion[];
  previousResult?: QuizResult;
}

export const LessonQuizPanel: React.FC<LessonQuizPanelProps> = ({
  courseId,
  lessonId,
  questions,
  previousResult,
}) => {
  const { recordQuizResult } = useApp();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((q) => selected[q.id] !== undefined);
  const score = questions.reduce(
    (acc, q) => acc + (selected[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    recordQuizResult(courseId, lessonId, score, questions.length);
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HelpCircle size={19} color="var(--brand-primary)" aria-hidden="true" />
            Lesson Knowledge Check
          </h3>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Verify key takeaways from this lesson. Explanations appear immediately on submit.
          </p>
        </div>

        {previousResult && (
          <span className={`badge ${previousResult.passed ? 'badge-a11y' : 'badge-bestseller'}`}>
            Best Score: {previousResult.score}/{previousResult.total}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {questions.map((question, qIndex) => {
          const userChoice = selected[question.id];
          const isCorrect = userChoice === question.correctIndex;

          return (
            <fieldset
              key={question.id}
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '1.1rem',
                background: 'var(--bg-subtle)',
                margin: 0,
              }}
            >
              <legend style={{ fontWeight: 700, fontSize: '0.96rem', paddingInline: '0.4rem' }}>
                {qIndex + 1}. {question.prompt}
              </legend>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.6rem' }}>
                {question.options.map((opt, optIdx) => {
                  const checked = userChoice === optIdx;
                  const showRight = submitted && optIdx === question.correctIndex;
                  const showWrong = submitted && checked && optIdx !== question.correctIndex;

                  return (
                    <label
                      key={optIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        padding: '0.65rem 0.85rem',
                        borderRadius: '6px',
                        border: showRight
                          ? '2px solid #198754'
                          : showWrong
                            ? '2px solid #dc3545'
                            : checked
                              ? '2px solid var(--brand-primary)'
                              : '1px solid var(--border-subtle)',
                        background: 'var(--bg-elevated)',
                        cursor: submitted ? 'default' : 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        checked={checked}
                        disabled={submitted}
                        onChange={() =>
                          setSelected((prev) => ({
                            ...prev,
                            [question.id]: optIdx,
                          }))
                        }
                      />
                      <span style={{ fontSize: '0.92rem' }}>{opt}</span>
                    </label>
                  );
                })}
              </div>

              {submitted && (
                <div
                  role="status"
                  style={{
                    marginTop: '0.75rem',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    background: isCorrect ? 'var(--bg-success-soft)' : 'var(--bg-warning-soft)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    fontSize: '0.88rem',
                  }}
                >
                  {isCorrect ? (
                    <CheckCircle2 size={18} color="#198754" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={18} color="#b4690e" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <strong>{isCorrect ? 'Correct! ' : 'Review: '}</strong>
                    {question.explanation}
                  </div>
                </div>
              )}
            </fieldset>
          );
        })}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {!submitted ? (
            <button type="submit" className="btn btn-primary" disabled={!allAnswered}>
              Submit Answers
            </button>
          ) : (
            <>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                Result: {score} / {questions.length} correct
              </div>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                <RotateCcw size={15} aria-hidden="true" />
                Retake Quiz
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

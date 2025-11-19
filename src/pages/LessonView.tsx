import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  ChevronRight,
  Trophy,
} from 'lucide-react';
// Simple markdown renderer component
const MarkdownContent = ({ content }: { content: string }) => {
  return (
    <div
      className="prose prose-lg max-w-none"
      dangerouslySetInnerHTML={{
        __html: content
          .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
          .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mb-3 mt-6">$1</h2>')
          .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mb-2 mt-4">$1</h3>')
          .replace(/^\*\*(.+?)\*\*$/gm, '<strong>$1</strong>')
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/^- (.+)$/gm, '<li>$1</li>')
          .replace(/(<li>.*<\/li>)/s, '<ul class="list-disc pl-6 mb-4">$1</ul>')
          .replace(/\n\n/g, '<br/><br/>'),
      }}
    />
  );
};

export default function LessonView() {
  const { pathId, moduleId, lessonId } = useParams();
  const { user, learningPaths, completeLesson, addBadge } = useApp();
  const navigate = useNavigate();
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const path = learningPaths.find((p) => p.id === pathId);
  const module = path?.modules.find((m) => m.id === moduleId);
  const lesson = module?.lessons.find((l) => l.id === lessonId);

  const currentLessonIndex = module?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const nextLesson =
    currentLessonIndex >= 0 && currentLessonIndex < (module?.lessons.length ?? 0) - 1
      ? module?.lessons[currentLessonIndex + 1]
      : null;

  const isCompleted = user?.progress.completedLessons.includes(lessonId ?? '') ?? false;

  const handleCompleteLesson = () => {
    if (!isCompleted && lesson) {
      completeLesson(lesson.id, lesson.xpReward);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);

      // Check for badge achievements
      if (user && user.progress.completedLessons.length + 1 === 1) {
        addBadge({
          id: 'first-lesson',
          name: 'First Steps',
          description: 'Complete your first lesson',
          icon: '🎯',
          earnedAt: new Date(),
          rarity: 'common',
        });
      }
    }
  };

  const handleQuizSubmit = () => {
    if (!module?.quiz) return;

    const score =
      (Object.entries(quizAnswers).filter(
        ([qId, answer]) =>
          module.quiz!.questions.find((q) => q.id === qId)?.correctAnswer === answer
      ).length /
        module.quiz.questions.length) *
      100;

    setQuizSubmitted(true);

    if (score >= module.quiz.passingScore) {
      completeLesson(`quiz-${module.id}`, module.quiz.xpReward);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const getQuizScore = () => {
    if (!module?.quiz || !quizSubmitted) return 0;
    return (
      (Object.entries(quizAnswers).filter(
        ([qId, answer]) =>
          module.quiz!.questions.find((q) => q.id === qId)?.correctAnswer === answer
      ).length /
        module.quiz.questions.length) *
      100
    );
  };

  if (!path || !module || !lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lesson not found</h2>
        <Link to="/learn">
          <button className="btn-primary">Back to Learning Paths</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center animate-slide-in-up">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Awesome! 🎉</h3>
            <p className="text-gray-600">You earned +{lesson.xpReward} XP</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/learn"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Learning</span>
            </Link>
            {isCompleted && (
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-medium">Completed</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>{path.title}</span>
            <ChevronRight className="w-4 h-4" />
            <span>{module.title}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{lesson.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showQuiz ? (
          <>
            {/* Lesson Header */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{lesson.duration} minutes</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Award className="w-4 h-4 text-primary-600" />
                  <span className="text-sm text-primary-600">+{lesson.xpReward} XP</span>
                </div>
              </div>
            </div>

            {/* Lesson Content */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
              <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
                {lesson.content}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              {!isCompleted ? (
                <button onClick={handleCompleteLesson} className="btn-primary flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Mark as Complete</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Completed!</span>
                </div>
              )}

              {module.quiz && (
                <button
                  onClick={() => setShowQuiz(true)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Take Quiz</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {!module.quiz && nextLesson && (
                <Link
                  to={`/learn/${pathId}/${moduleId}/${nextLesson.id}`}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Quiz View */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Module Quiz</h2>

              {!quizSubmitted ? (
                <>
                  <div className="space-y-8 mb-8">
                    {module.quiz?.questions.map((question, qIndex) => (
                      <div key={question.id} className="border-b border-gray-200 pb-6">
                        <h3 className="font-semibold text-gray-900 mb-4">
                          {qIndex + 1}. {question.question}
                        </h3>
                        <div className="space-y-2">
                          {question.options.map((option, oIndex) => (
                            <label
                              key={oIndex}
                              className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                                quizAnswers[question.id] === oIndex
                                  ? 'border-primary-500 bg-primary-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <input
                                type="radio"
                                name={question.id}
                                value={oIndex}
                                checked={quizAnswers[question.id] === oIndex}
                                onChange={() =>
                                  setQuizAnswers({ ...quizAnswers, [question.id]: oIndex })
                                }
                                className="w-4 h-4 text-primary-600"
                              />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleQuizSubmit}
                    disabled={
                      Object.keys(quizAnswers).length !== module.quiz?.questions.length
                    }
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Quiz
                  </button>
                </>
              ) : (
                <>
                  {/* Quiz Results */}
                  <div className="text-center mb-8">
                    <div
                      className={`text-6xl font-bold mb-4 ${
                        getQuizScore() >= (module.quiz?.passingScore ?? 0)
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {Math.round(getQuizScore())}%
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {getQuizScore() >= (module.quiz?.passingScore ?? 0)
                        ? '🎉 Congratulations!'
                        : '📚 Keep Learning!'}
                    </h3>
                    <p className="text-gray-600">
                      {getQuizScore() >= (module.quiz?.passingScore ?? 0)
                        ? `You passed! You earned +${module.quiz?.xpReward} XP`
                        : `You need ${module.quiz?.passingScore}% to pass. Review the lessons and try again.`}
                    </p>
                  </div>

                  {/* Answer Review */}
                  <div className="space-y-6 mb-8">
                    {module.quiz?.questions.map((question, qIndex) => {
                      const userAnswer = quizAnswers[question.id];
                      const isCorrect = userAnswer === question.correctAnswer;

                      return (
                        <div
                          key={question.id}
                          className={`border-2 rounded-lg p-4 ${
                            isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                          }`}
                        >
                          <div className="flex items-start space-x-2 mb-2">
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                            ) : (
                              <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs mt-0.5">
                                ✕
                              </div>
                            )}
                            <h4 className="font-semibold text-gray-900">
                              {qIndex + 1}. {question.question}
                            </h4>
                          </div>
                          <p className="text-sm text-gray-700 ml-7 mb-2">
                            <strong>Correct Answer:</strong> {question.options[question.correctAnswer]}
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-gray-700 ml-7 mb-2">
                              <strong>Your Answer:</strong> {question.options[userAnswer]}
                            </p>
                          )}
                          <p className="text-sm text-gray-600 ml-7">{question.explanation}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={() => {
                        setShowQuiz(false);
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                      }}
                      className="btn-secondary"
                    >
                      Back to Lesson
                    </button>
                    {getQuizScore() < (module.quiz?.passingScore ?? 0) && (
                      <button
                        onClick={() => {
                          setQuizSubmitted(false);
                          setQuizAnswers({});
                        }}
                        className="btn-primary"
                      >
                        Retry Quiz
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

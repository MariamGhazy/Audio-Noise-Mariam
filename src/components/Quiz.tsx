// src/components/Quiz.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { ChevronRight, CheckCircle, Target, Lightbulb } from 'lucide-react';

import type { QuizQuestion, Topic } from './Content';

import { useAppSelector, useAppDispatch } from '../store/hooks';
import { markTopicCompleted } from '../store/topicsSlice';

import { readUsersFile } from '../file/userFile';
import { hydrateQuizScores, addAttempt } from '../store/quizScoresSlice';
import { selectUserName } from '../store/selectors/userStats';

interface QuizProps {
  currentTopic: Topic;
  setShowQuiz: (show: boolean) => void;
  handleNextTopic: () => void;
}

// Fisher–Yates shuffle (pure, non-mutating)
function shuffleArray<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Given a question with options and a correctAnswer index,
 * returns a new question whose options are shuffled and
 * the correctAnswer index remapped accordingly.
 */
function shuffleQuestionOptions(q: QuizQuestion): QuizQuestion {
  const indices = q.options.map((_, i) => i);
  const shuffledIdx = shuffleArray(indices); // permutation of option indices

  const newOptions = shuffledIdx.map((idx) => q.options[idx]);
  const newCorrectIndex = shuffledIdx.indexOf(q.correctAnswer);

  return {
    ...q,
    options: newOptions,
    correctAnswer: newCorrectIndex,
  };
}

export const Quiz: React.FC<QuizProps> = ({ currentTopic, setShowQuiz, handleNextTopic }) => {
  const dispatch = useAppDispatch();

  // quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());

  const userName = useAppSelector(selectUserName);

  // 🌟 Create a stable, per-session shuffled set of questions (and options)
  // This recomputes ONLY when the topic changes.
  const shuffledQuestions: QuizQuestion[] = useMemo(() => {
    // 1) shuffle options for each question
    const withShuffledOptions = currentTopic.questions.map(shuffleQuestionOptions);
    // 2) shuffle question order
    return shuffleArray(withShuffledOptions);
  }, [currentTopic.id]); // depend on topic id only, not on questions array reference

  const currentQuestion: QuizQuestion | undefined = shuffledQuestions[currentQuestionIndex];
  const currentOptions = currentQuestion ? currentQuestion.options : [];

  // hydrate quiz scores for this user
  useEffect(() => {
    const loadData = async () => {
      const users = await readUsersFile();
      const user = users.find((u: any) => u.userName === userName);
      if (user && user.quizscore) {
        try {
          dispatch(hydrateQuizScores(JSON.parse(user.quizscore)));
        } catch {
          // ignore parse errors silently
        }
      }
    };
    loadData();
  }, [dispatch, userName]);

  // reset local state when topic changes
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizScore(0);
    setAnsweredQuestions(new Set());
  }, [currentTopic.id]);

  const handleSubmitAnswer = () => {
    if (!currentQuestion || selectedAnswer === null) return;

    setShowExplanation(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setQuizScore((s) => s + 1);
    }
    setAnsweredQuestions((prev) => {
      const next = new Set(prev);
      next.add(currentQuestion.id);
      return next;
    });
  };

  const handleNextQuestion = () => {
    if (!currentQuestion) return;

    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // end of quiz
      dispatch(
        addAttempt({
          topicId: currentTopic.id,
          score: quizScore,
          total: shuffledQuestions.length,
        })
      );

      dispatch(markTopicCompleted({ id: currentTopic.id }));

      setShowQuiz(false);
      handleNextTopic();
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Target className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-xl font-bold">Quiz: {currentTopic.title}</h2>
            <p className="text-muted-foreground">
              Question {currentQuestionIndex + 1} of {shuffledQuestions.length}
            </p>
          </div>
        </div>
        <Badge variant="outline">
          Score: {quizScore}/{answeredQuestions.size}
        </Badge>
      </div>

      <div className="mb-6">
        <Progress
          value={((currentQuestionIndex + 1) / Math.max(1, shuffledQuestions.length)) * 100}
          className="h-2 mb-4"
        />

        <h3 className="text-lg font-semibold mb-4">{currentQuestion?.question}</h3>

        <div className="space-y-3">
          {currentOptions.map((option, index) => {
            const isCorrect = currentQuestion?.correctAnswer === index;
            const variant =
              selectedAnswer === index
                ? showExplanation
                  ? isCorrect
                    ? 'default'
                    : 'destructive'
                  : 'default'
                : 'outline';

            return (
              <Button
                key={index}
                variant={variant}
                className={`w-full justify-start text-left h-auto p-4 ${
                  showExplanation && isCorrect ? 'bg-green-500 text-white' : ''
                }`}
                onClick={() => !showExplanation && setSelectedAnswer(index)}
                disabled={showExplanation}
              >
                <span className="mr-3 font-semibold">{String.fromCharCode(65 + index)}.</span>
                {option}
                {showExplanation && isCorrect && (
                  <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <Card className="p-4 mb-6 bg-muted/50">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold mb-2">Explanation</h4>
              <p className="text-sm text-muted-foreground">{currentQuestion?.explanation}</p>
            </div>
          </div>
        </Card>
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setShowQuiz(false)}>
          Back to Content
        </Button>

        {!showExplanation ? (
          <Button onClick={handleSubmitAnswer} disabled={selectedAnswer === null}>
            Submit Answer
          </Button>
        ) : (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'Complete Quiz'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </Card>
  );
};

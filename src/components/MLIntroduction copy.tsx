// src/components/MLIntroduction.tsx
import React, { useMemo, useEffect, useState } from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import {
  Brain, ChevronRight, ChevronLeft, CheckCircle, Target, Lightbulb,
  BookOpen, ChevronsLeft, ChevronsRight,
} from 'lucide-react';

import type { QuizQuestion, TopicContent } from './Content';
import { topics as baseTopics } from './Content';

import { useAppSelector, useAppDispatch } from '../store/hooks';
import { orderTopics } from '../utils/orderTopics';
import { markTopicCompleted } from '../store/topicsSlice';

// 👇 NEW: per-topic score/history helpers
// import { addAttempt } from '../utils/quizScores';
import { readUsersFile } from '../file/userFile';
import { hydrateQuizScores, addAttempt } from '../store/quizScoresSlice';
import type { RootState } from '../store';
import { selectUserName } from '../store/selectors/userStats';
export const MLIntroduction: React.FC = () => {


  const dispatch = useAppDispatch();
  const order = useAppSelector((s) => s.topics.order);
  const topicProgress = useAppSelector((s) => s.topics.topicProgress);
  const orderedTopics = useMemo(() => orderTopics(baseTopics, order), [order]);


  // selection by id
  const [currentTopicId, setCurrentTopicId] = useState<string>(orderedTopics[0]?.id ?? '');
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);

  // quiz state
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());
  const userName = useAppSelector(selectUserName);


  useEffect(() => {
    // Read user file from localStorage
    const loadData = async () => {
      const users = await readUsersFile();
      const user = users.find(u => u.userName === userName); // Replace 'Ali' with dynamic username if needed

      if (user) {
        // Hydrate the quiz scores from the user's saved data in localStorage
        const quizScores = user.quizscore;
        dispatch(hydrateQuizScores(JSON.parse(quizScores)));
      }
    };

    loadData();
  }, [dispatch]);

  // keep valid on reorder
  useEffect(() => {
    if (!orderedTopics.length) return;
    if (!orderedTopics.some((t) => t.id === currentTopicId)) {
      setCurrentTopicId(orderedTopics[0].id);
      setCurrentChunkIndex(0);
      setShowQuiz(false);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }, [orderedTopics, currentTopicId]);

  const currentIndex = Math.max(0, orderedTopics.findIndex((t) => t.id === currentTopicId));
  const currentTopic = orderedTopics[currentIndex];
  const currentQuestion: QuizQuestion | undefined = currentTopic?.questions ? currentTopic?.questions[currentQuestionIndex] : undefined;
  const currentChunk: TopicContent | undefined = currentTopic?.content[currentChunkIndex];

  // global progress from redux
  const completedCount = orderedTopics.filter((t) => topicProgress[t.id]?.status === 'completed').length;
  const progress = orderedTopics.length ? (completedCount / orderedTopics.length) * 100 : 0;

  // Optional: read stats for current topic to show somewhere
  // const lastAttempt = currentTopic ? getLastAttempt(currentTopic.id) : null;
  // const bestAttempt = currentTopic ? getBestAttempt(currentTopic.id) : null;

  const handleNextTopic = () => {
    if (currentIndex < orderedTopics.length - 1) {
      const next = orderedTopics[currentIndex + 1];
      setCurrentTopicId(next.id);
      setCurrentChunkIndex(0);
      setShowQuiz(false);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setQuizScore(0);
      setAnsweredQuestions(new Set());
    }
  };

  const handlePrevTopic = () => {
    if (currentIndex > 0) {
      const prev = orderedTopics[currentIndex - 1];
      setCurrentTopicId(prev.id);
      setCurrentChunkIndex(0);
      setShowQuiz(false);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setQuizScore(0);
      setAnsweredQuestions(new Set());
    }
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizScore(0);
    setAnsweredQuestions(new Set());
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion) return;
    if (selectedAnswer !== null) {
      setShowExplanation(true);
      if (selectedAnswer === currentQuestion.correctAnswer) setQuizScore((s) => s + 1);
      setAnsweredQuestions((prev) => new Set(prev).add(currentQuestion.id));
    }
  };

  const handleNextQuestion = () => {
    if (!currentTopic) return;
    if (currentQuestionIndex < currentTopic.questions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // ✅ QUIZ COMPLETE FOR THIS TOPIC:
      // 1) Save *this topic’s* attempt in localStorage (kept with history)
      // addAttempt(currentTopic.id, quizScore, currentTopic.questions.length);
      dispatch(addAttempt({
        topicId: currentTopic.id,
        score: quizScore,
        total: currentTopic.questions.length
      }));

      // 2) Mark topic completed (progress 100) in Redux
      dispatch(markTopicCompleted({ id: currentTopic.id }));

      // 3) Close quiz
      setShowQuiz(false);
    }
  };

  const handleNextChunk = () => {
    if (!currentTopic) return;
    if (currentChunkIndex < currentTopic.content.length - 1) {
      setCurrentChunkIndex((i) => i + 1);
    } else {
      if (currentTopic.questions) {
        // If there is a quiz, start it
        setShowQuiz(true);
      }
    }
  };

  if (!currentTopic) return null;

  return (
    <div className="">
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 " style={{ width: '85vw' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Machine Learning Introduction</h1>
              <p className="text-muted-foreground">Master the fundamentals step by step</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {Math.round(progress)}% Complete
          </Badge>
        </div>
        <Progress value={progress} className="h-2 " style={{ margin: '16px 16px' }} />
        <div className="flex gap-2 overflow-x-auto pb-2">
          {orderedTopics.map((topic, index) => {
            const isCompleted = topicProgress[topic.id]?.status === 'completed';
            return (
              <Button
                key={topic.id}
                variant={index === currentIndex ? 'default' : 'outline'}
                size="sm"
                className={`flex-shrink-0 ${isCompleted ? 'border-green-500' : ''}`}
                onClick={() => {
                  setCurrentTopicId(topic.id);
                  setCurrentChunkIndex(0);
                  setShowQuiz(false);
                }}
              >
                <topic.icon className="w-4 h-4 mr-2" />
                {topic.title}
                {isCompleted && <CheckCircle className="w-4 h-4 ml-2 text-green-600" />}
              </Button>
            );
          })}
        </div>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
           </div>


      {!showQuiz ? (
        <Card className="p-6" style={{ width: '85vw' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <currentTopic.icon className="w-8 h-8 text-primary" />
              <div>
                <h2 className="text-xl font-bold">{currentTopic.title}</h2>
                <p className="text-muted-foreground">{currentTopic.description}</p>
              </div>
            </div>
            <Badge variant="outline" className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {currentTopic.duration}
            </Badge>
          </div>

          <div className="prose prose-sm max-w-none mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-muted-foreground">
                      Part {currentChunkIndex + 1} of {currentTopic.content.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <Progress
                  value={((currentChunkIndex + 1) / currentTopic.content.length) * 100}
                  className="h-2 mb-4"
                />
              </div>

              <div className="flex justify-between mb-4 items-center">
                <Button
                  onClick={() => setCurrentChunkIndex((i) => Math.max(0, i - 1))}
                  variant="outline"
                  style={{ border: 'none' }}
                  disabled={currentChunkIndex === 0}
                >
                  <ChevronsLeft className="w-4 h-4 mr-2" />
                </Button>

                <Card className="p-4 mb-6 bg-muted/50" style={{ height: '70vh', overflowY: 'auto', width: '100%' }}>
                  {currentChunk?.content ?? currentChunk?.visualization}
                </Card>

                <Button onClick={handleNextChunk} style={{ border: 'none' }} variant="outline">
                  <ChevronsRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handlePrevTopic} disabled={currentIndex === 0} className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" />
              Previous Topic
            </Button>

            {currentTopic.questions && (<Button onClick={handleStartQuiz} className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Take Quiz ({currentTopic.questions.length} questions)
            </Button>)}

            <Button onClick={handleNextTopic} className="flex items-center gap-2">
              {currentIndex < orderedTopics.length - 1 ? 'Next Topic' : 'Complete'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ) : (

        currentTopic.questions && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" />
              <div>
                <h2 className="text-xl font-bold">Quiz: {currentTopic.title}</h2>
                <p className="text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {currentTopic.questions.length}
                </p>
              </div>
            </div>
            <Badge variant="outline">
              Score: {quizScore}/{answeredQuestions.size}
            </Badge>
          </div>

          <div className="mb-6">
            <Progress
              value={((currentQuestionIndex + 1) / currentTopic.questions.length) * 100}
              className="h-2 mb-4"
            />

            <h3 className="text-lg font-semibold mb-4">{currentQuestion?.question}</h3>

            <div className="space-y-3">
              {currentQuestion?.options.map((option, index) => {
                const isCorrect = currentQuestion.correctAnswer === index;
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
                    className={`w-full justify-start text-left h-auto p-4 ${showExplanation && isCorrect ? 'bg-green-500 text-white' : ''
                      }`} onClick={() => !showExplanation && setSelectedAnswer(index)}
                    disabled={showExplanation}
                  >
                    <span className="mr-3 font-semibold">
                      {String.fromCharCode(65 + index)}.
                    </span>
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
                  <p className="text-sm text-muted-foreground">
                    {currentQuestion?.explanation}
                  </p>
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
                {currentQuestionIndex < currentTopic.questions.length - 1
                  ? 'Next Question'
                  : 'Complete Quiz'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </Card>)
      )}
    </div>
  );
};


// src/components/MLIntroduction.tsx
import React, { useMemo, useEffect, useRef } from "react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import {
  Brain,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Target,
  BookOpen,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import type { TopicContent } from "./Content";
import { useTopics } from "./Content";

import { useAppSelector, useAppDispatch } from "../store/hooks";
import { orderTopics } from "../utils/orderTopics";
import { readUsersFile } from "../file/userFile";
import { hydrateQuizScores, initializeQuizScores } from "../store/quizScoresSlice";
import { selectUserName } from "../store/selectors/userStats";
import {
  markTopicCompleted,
  setCurrentTopic,
  nextChunk,
  prevChunk,
  setShowQuiz,
  registerTopics,
} from "../store/topicsSlice";
import {
  selectOrder,
  selectTopicProgress,
  selectCurrentTopicId,
  selectCurrentChunkIndex,
  selectShowQuiz,
} from "../store/selectors/topics";

import { Quiz } from "./Quiz";

export const MLIntroduction: React.FC = () => {
  const dispatch = useAppDispatch();
  const order = useAppSelector(selectOrder);
  const topicProgress = useAppSelector(selectTopicProgress);
  const currentTopicId = useAppSelector(selectCurrentTopicId);
  const currentChunkIndex = useAppSelector(selectCurrentChunkIndex);
  const showQuiz = useAppSelector(selectShowQuiz);
  const baseTopics = useTopics();
  const orderedTopics = useMemo(() => orderTopics(baseTopics, order), [order]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const topics = useTopics();
  const topicIds = useMemo(() => topics.map(t => t.id), [topics]);



  useEffect(() => {
    if (!topicIds.length) return;
    dispatch(registerTopics(topicIds));       // from topicsSlice (as shown earlier)
    dispatch(initializeQuizScores(topicIds)); // 👈 initialize quiz scores safely
    if (!currentTopicId) dispatch(setCurrentTopic(topicIds[0]));
  }, [dispatch, topicIds, currentTopicId]);
  // Ensure we have a current topic on first mount or after re-order


  useEffect(() => {
    if (!orderedTopics.length) return;
    // If no selection or current id not in ordered list, select the first
    if (!currentTopicId || !orderedTopics.some(t => t.id === currentTopicId)) {
      dispatch(setCurrentTopic(orderedTopics[0].id));
    }
  }, [orderedTopics, currentTopicId, dispatch]);

  // Scroll chunk card to top on chunk change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentChunkIndex]);

  // Hydrate quiz scores from user file
  const userName = useAppSelector(selectUserName);
  useEffect(() => {
    const loadData = async () => {
      const users = await readUsersFile();
      const user = users.find((u) => u.userName === userName);
      if (user) {
        const quizScores = user.quizscore;
        dispatch(hydrateQuizScores(JSON.parse(quizScores)));
      }
    };
    loadData();
  }, [dispatch, userName]);

  const currentIndex = Math.max(
    0,
    orderedTopics.findIndex((t) => t.id === currentTopicId)
  );
  const currentTopic = orderedTopics[currentIndex];
  const currentChunk: TopicContent | undefined = currentTopic?.content[currentChunkIndex];

  // Global progress from redux
  const completedCount = orderedTopics.filter(
    (t) => topicProgress[t.id]?.status === "completed"
  ).length;
  const progress = orderedTopics.length
    ? (completedCount / orderedTopics.length) * 100
    : 0;

  const handleNextTopic = () => {
    if (currentIndex < orderedTopics.length - 1) {
      const next = orderedTopics[currentIndex + 1];
      dispatch(setCurrentTopic(next.id));
    }
  };

  const handlePrevTopic = () => {
    if (currentIndex > 0) {
      const prev = orderedTopics[currentIndex - 1];
      dispatch(setCurrentTopic(prev.id));
    }
  };

  const handleStartQuiz = () => {
    dispatch(setShowQuiz(true));
  };

  const handleNextChunk = () => {
    if (!currentTopic) return;
    if (currentChunkIndex < currentTopic.content.length - 1) {
      dispatch(nextChunk());
    } else {
      if (currentTopic.questions) {
        dispatch(setShowQuiz(true));
      } else {
        dispatch(markTopicCompleted({ id: currentTopic.id }));
        handleNextTopic();
      }
    }
  };

  if (!currentTopic) return null;

  return (
    <div className="" style={{ width: "85vw" }}>
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 ">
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
        <Progress value={progress} className="h-2 " style={{ margin: "16px 16px" }} />
        <div className="flex gap-2 overflow-x-auto pb-2">
          {orderedTopics.map((topic, index) => {
            const isCompleted = topicProgress[topic.id]?.status === "completed";
            const isActive = index === currentIndex;
            return (
              <Button
                key={topic.id}
                variant={isActive ? "default" : "outline"}
                size="sm"
                className={`flex-shrink-0 ${isCompleted ? "border-green-500" : ""}`}
                onClick={() => dispatch(setCurrentTopic(topic.id))}
              >
                <topic.icon className="w-4 h-4 mr-2" />
                {topic.title}
                {isCompleted && <CheckCircle className="w-4 h-4 ml-2 text-green-600" />}
              </Button>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"></div>

      {!showQuiz ? (
        <Card className="p-6">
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
                <Progress value={((currentChunkIndex + 1) / currentTopic.content.length) * 100} className="h-2 mb-4" />
              </div>

              <div className="flex justify-between mb-4 items-center">
                <Button
                  onClick={() => dispatch(prevChunk())}
                  variant="outline"
                  style={{ border: "none" }}
                  disabled={currentChunkIndex === 0}
                >
                  <ChevronsLeft className="w-4 h-4 mr-2" />
                </Button>

                <Card
                  className="p-4 mb-6 bg-muted/50"
                  style={{ height: "70vh", overflowY: "auto", width: "100%", display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}
                  ref={scrollRef}
                >
                  {currentChunk?.content ?? currentChunk?.visualization}
                </Card>

                <Button onClick={handleNextChunk} style={{ border: "none" }} variant="outline">
                  <ChevronsRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevTopic}
              disabled={currentIndex === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Topic
            </Button>

            {currentTopic.questions && (
              <Button onClick={handleStartQuiz} className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Take Quiz ({currentTopic.questions.length} questions)
              </Button>
            )}

            <Button
              onClick={handleNextTopic}
              className="flex items-center gap-2"
              disabled={currentIndex === orderedTopics.length - 1}
            >
              {currentIndex < orderedTopics.length - 1 ? "Next Topic" : "Complete"}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ) : (
        currentTopic.questions && (
          <Quiz currentTopic={currentTopic} setShowQuiz={(v) => dispatch(setShowQuiz(v))} handleNextTopic={handleNextTopic} />
        )
      )}
    </div>
  );
};




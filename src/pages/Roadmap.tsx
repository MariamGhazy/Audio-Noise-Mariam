// src/pages/roadmap.tsx (or your parent page/component)
import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setOrder } from "../store/topicsSlice";
import { orderTopics } from "../utils/orderTopics";

import { ReactFlowRoadmap } from "../components/ReactFlowRoadmap";
import {  useTopics} from "../components/Content";

import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Map} from "lucide-react";
import { Button } from "../components/ui/button";

export default function Roadmap() {
  const dispatch = useAppDispatch();
  const order = useAppSelector((s) => s.topics.order);
  const topicProgress = useAppSelector((s) => s.topics.topicProgress);
  const baseTopics = useTopics();

  const orderedTopics = React.useMemo(() => orderTopics(baseTopics, order), [order]);

  const overall = React.useMemo(() => {
    const filled = orderedTopics.map((t) => topicProgress[t.id]?.progress ?? 0);
    const avg = filled.length ? Math.round(filled.reduce((a, b) => a + b, 0) / filled.length) : 0;
    const completed = orderedTopics.filter((t) => topicProgress[t.id]?.status === "completed").length;
    return { avg, completed };
  }, [orderedTopics, topicProgress]);

  const onSelectTopic = (topic: (typeof baseTopics)[number]) => {
    document.getElementById(topic.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const handleResetOrder = () => {
    dispatch(setOrder([])); // Reset to default order
  };

  return (
    <div className="" style={{ width: '85.6vw' }}>
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 ">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Map className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text">Machine Learning Roadmap</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your personalized learning journey through Machine Learning. Navigate modules and track progress in real-time.
          </p>
        </div>
      </Card>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
     </div>

      {/* Interactive Learning Path (drag here to reorder; persisted via Redux) */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Interactive Learning Path</h2>
          {/* <Badge variant="outline" className="animate-pulse">Drag to reorder</Badge> */}
          <Button size="sm" onClick={handleResetOrder}>Reset Default Order</Button>
        </div>
        <ReactFlowRoadmap
          topics={orderedTopics}
          topicProgress={topicProgress}
          onSelectTopic={onSelectTopic}
          onReorder={(ids) => dispatch(setOrder(ids))}  // ← persist new order
        />
      </Card>

      {/* Optionally render the ordered content below, same as before */}
      {/* ... */}
    </div>
  );
}

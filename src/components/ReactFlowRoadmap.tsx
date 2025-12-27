import React, { useCallback, useMemo, useState } from "react";
import {
  ReactFlow, addEdge, Connection, useEdgesState, useNodesState,
  Controls, Background, BackgroundVariant, MiniMap, Node, Edge, OnNodesChange, OnEdgesChange
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Button } from "../components/ui/button";
import { Brain, Target, CheckCircle, Lock, Play } from "lucide-react";
import type { BaseTopic as Topic } from "@/components/Content";

interface NodeData {
  label: string;
  description: string;
  status: "completed" | "current" | "available" | "locked";
  progress?: number;
  difficulty: string;
  duration: string;
  xp: number;
  icon?: React.ComponentType<{ className?: string }>;
}
export type TopicProgressMap = Record<string, Partial<Pick<NodeData, "status" | "progress">>>;

const CustomNode = ({ data }: { data: NodeData }) => {
  const StatusIcon = data.status === "completed" ? CheckCircle
                   : data.status === "current" ? Play
                   : data.status === "locked" ? Lock
                   : Target;
  const nodeStyle =
    data.status === "completed" ? "bg-green-50 border-green-200 shadow-green-100" :
    data.status === "current"   ? "bg-primary/10 border-primary/30 shadow-primary/20 ring-2 ring-primary/20" :
    data.status === "locked"    ? "bg-gray-50 border-gray-200 opacity-60" :
                                  "bg-background border-border hover:shadow-lg";
  const Icon = data.icon ?? Brain;

  return (
    <Card className={`p-4 w-64 transition-all duration-200 ${nodeStyle}`}>
      <div className="flex items-start gap-3">
        <div className="mt-1"><Icon className="w-6 h-6 text-primary" /></div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-sm truncate">{data.label}</h4>
            <Badge variant="secondary" className="text-xs">{data.difficulty}</Badge>
          </div>
          <p className="text-xs text-muted-foreground mb-2">{data.description}</p>
          {data.progress !== undefined && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs"><span>Progress</span><span>{data.progress}%</span></div>
              <Progress value={data.progress} className="h-1.5" />
            </div>
          )}
          <div className="flex items-center justify-end mt-2 text-xs text-muted-foreground">
            <span>⏱️ {data.duration}</span>
            {/* <span>⭐ {data.xp} XP</span> */}
          </div>
        </div>
      </div>
    </Card>
  );
};
const nodeTypes = { custom: CustomNode } as const;

export interface ReactFlowRoadmapProps {
  topics: Topic[]; // ordered coming in
  onSelectTopic?: (topic: Topic) => void;
  topicProgress?: TopicProgressMap;
  onReorder?: (newOrderIds: string[]) => void; // 🔥 new: emit when user drags nodes to reorder
}

function inferDifficulty(t: Topic) {
  const k = t.title.toLowerCase();
  if (/(intro|introduction|basics|fundamental)/.test(k)) return "Beginner";
  if (/(advanced|neural|boost|svm)/.test(k)) return "Advanced";
  return "Intermediate";
}
function inferXP(t: Topic) {
  const blocks = t.content?.length ?? 1;
  return Math.min(700, 120 + blocks * 60);
}
function deriveGraph(topics: Topic[], topicProgress?: TopicProgressMap) {
  const xStart = 100, yStart = 100, xGap = 300, yGap = 180;
  const nodes: Node[] = topics.map((t, idx) => {
    const row = Math.floor(idx / 3), col = idx % 3;
    const p = topicProgress?.[t.id] ?? {};
    return {
      id: t.id,
      type: "custom",
      position: { x: xStart + col * xGap, y: yStart + row * yGap },
      data: {
        label: t.title,
        description: t.description,
        status: (p.status as NodeData["status"]) ?? (idx === 0 ? "current" : "available"),
        progress: p.progress ?? (idx === 0 ? 0 : undefined),
        difficulty: inferDifficulty(t),
        duration: t.duration ?? "—",
        xp: inferXP(t),
        icon: t.icon,
      },
    } satisfies Node;
  });
  const edges: Edge[] = topics.slice(1).map((t, idx) => ({
    id: `e-${topics[idx].id}-${t.id}`,
    source: topics[idx].id,
    target: t.id,
    type: "smoothstep",
    style: { stroke: idx === 0 ? "#f97316" : "#6b7280", strokeWidth: idx === 0 ? 3 : 2 },
    animated: idx === 0,
  }));
  return { nodes, edges };
}

// Helper: compute linear order by (y asc, then x asc)
function sortNodesAsOrder(nodes: Node[]): string[] {
  const copy = [...nodes];
  copy.sort((a, b) => {
    const dy = (a.position?.y ?? 0) - (b.position?.y ?? 0);
    if (Math.abs(dy) > 20) return dy; // 20px tolerance between rows
    return (a.position?.x ?? 0) - (b.position?.x ?? 0);
  });
  return copy.map(n => n.id);
}

export const ReactFlowRoadmap: React.FC<ReactFlowRoadmapProps> = ({
  topics,
  onSelectTopic,
  topicProgress,
  onReorder
}) => {
  const { nodes: initNodes, edges: initEdges } = useMemo(
    () => deriveGraph(topics, topicProgress),
    [topics, topicProgress]
  );
  const [nodes, setNodes, onNodesChange] = useNodesState(initNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Re-sync when parent order/progress changes
  React.useEffect(() => {
    const { nodes, edges } = deriveGraph(topics, topicProgress);
    setNodes(nodes);
    setEdges(edges);
  }, [topics, topicProgress, setNodes, setEdges]);

  const onConnect = useCallback((p: Connection) => setEdges((eds) => addEdge(p, eds)), [setEdges]);

  // Click to open
  const onNodeClick = useCallback((_, node: Node) => {
    setSelectedId(node.id);
    const t = topics.find((x) => x.id === node.id);
    if (t && onSelectTopic) onSelectTopic(t);
  }, [topics, onSelectTopic]);

  // 🔥 Drag to reorder: when drag stops, recompute order by node positions
  const onNodeDragStop = useCallback((_: React.MouseEvent, _node: Node) => {
    const newOrder = sortNodesAsOrder(nodes);
    const oldOrder = topics.map(t => t.id);
    const changed = newOrder.length === oldOrder.length && newOrder.some((id, i) => id !== oldOrder[i]);
    if (changed && onReorder) {
      onReorder(newOrder);
    }
  }, [nodes, topics, onReorder]);

  const selectedTopic = selectedId ? topics.find((t) => t.id === selectedId) : undefined;

  return (
    <div className="w-full h-[600px] bg-background rounded-lg border shadow-lg relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange as OnNodesChange}
        onEdgesChange={onEdgesChange as OnEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onNodeDragStop={onNodeDragStop}   // 👈 important
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[20, 20]}
        className="bg-gradient-to-br from-background to-primary/5"
      >
        <Controls className="bg-background border border-border rounded-lg shadow-lg" />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} className="opacity-30" />
        <MiniMap className="bg-background border border-border rounded-lg shadow-lg" nodeColor="#f97316" maskColor="rgba(255,255,255,0.8)" />
      </ReactFlow>

      {selectedTopic && (
        <Card className="absolute bottom-4 right-4 p-4 w-80 shadow-xl z-10">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">{selectedTopic.title}</h3>
            <Button variant="ghost" size="sm" onClick={() => setSelectedId(null)}>×</Button>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{selectedTopic.description}</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Duration:</span><span>{selectedTopic.duration ?? "—"}</span></div>
            <div className="flex justify-between"><span>Blocks:</span><span>{selectedTopic.content?.length ?? 0}</span></div>
            <Button className="w-full mt-3" size="sm" onClick={() => onSelectTopic?.(selectedTopic)}>Open Module</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
;

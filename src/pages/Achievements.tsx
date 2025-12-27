import React, { useEffect, useState } from 'react';
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Trophy, Award, Star, Target } from "lucide-react";
import { useAppSelector } from "../store/hooks";
import { selectFirstStepsProgress, selectQuizMasterProgress, selectConsistencyProgress, selectSharpshooterProgress } from "../store/selectors/achievementsStats";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

// Selectors for module progress and quiz scores
import { selectModuleProgress, selectModuleQuizScores } from "../store/selectors/achievementsStats";

// Achievement data structure
const initialModules = [
  { id: 'ml-for-diabetes', title: 'ML for Diabetes' },
  { id: 'ml-intro', title: 'Machine Learning Introduction' },
  { id: 'supervised-learning', title: 'Supervised Learning' },
  { id: 'logistic-regression', title: 'Logistic Regression' },
  { id: 'decision-tree', title: 'Decision Tree' },
  { id: 'random-forest', title: 'Random Forest' },
  { id: 'support-vector-machine', title: 'Support Vector Machine' },
  { id: 'gradient-boosting', title: 'Gradient Boosting' },
  { id: 'knn', title: 'K-Nearest Neighbors' },
  { id: 'naive', title: 'Naive Bayes' },
];
const initialAchievements = [{ id: 1, title: "First Steps", description: "Completed your first module", icon: Trophy, progress: 0, badge: "Locked", }, { id: 2, title: "Quiz Master", description: "Scored 80%+ in 5 quizzes", icon: Award, progress: 0, badge: "Locked", }, { id: 3, title: "Consistency", description: "Logged in 7 days in a row", icon: Star, progress: 0, badge: "Locked", }, { id: 4, title: "Sharpshooter", description: "Completed 3 modules without retries", icon: Target, progress: 0, badge: "Locked", },];

const Achievements = () => {
  const firstStepsProgress = useAppSelector(selectFirstStepsProgress); const quizMasterProgress = useAppSelector(selectQuizMasterProgress); const consistencyProgress = useAppSelector(selectConsistencyProgress); const sharpshooterProgress = useAppSelector(selectSharpshooterProgress);
  const updatedAchievements = initialAchievements.map((achievement) => { switch (achievement.id) { case 1: achievement.progress = firstStepsProgress; achievement.badge = firstStepsProgress === 100 ? "Unlocked" : "Locked"; break; case 2: achievement.progress = quizMasterProgress; achievement.badge = quizMasterProgress === 100 ? "Completed" : "In Progress"; break; case 3: achievement.progress = consistencyProgress; achievement.badge = consistencyProgress === 100 ? "Unlocked" : "Locked"; break; case 4: achievement.progress = sharpshooterProgress; achievement.badge = sharpshooterProgress === 100 ? "Unlocked" : "Locked"; break; default: break; } return achievement; });
  const [moduleProgressData, setModuleProgressData] = useState<any[]>([]);
  const [moduleQuizScores, setModuleQuizScores] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<boolean>(false);

  useEffect(() => {
    const anyProgress = updatedAchievements.some(ach => ach.progress > 0);
    if (anyProgress) {
      setActiveTab(true);
    }
  }, []);


  // Fetching data from the Redux store
  const progressData = useAppSelector(selectModuleProgress);
  const quizScoresData = useAppSelector(selectModuleQuizScores);

  // Generate a random color function
  const generateRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  useEffect(() => {
    // Set module progress data (Module vs Progress chart)
    setModuleProgressData(progressData.map((data: any) => ({
      module: initialModules.find((m) => m.id === data.moduleId)?.title || data.moduleId,
      progress: data.progress,
      color: generateRandomColor() // Generate a random color for each module
    })));

    // Set module quiz score data (Module vs Quiz Score Percent chart)
    setModuleQuizScores(quizScoresData.map((data: any) => ({
      module: initialModules.find((m) => m.id === data.moduleId)?.title || data.moduleId,
      scorePercent: data.scorePercent,
    })));
  }, [progressData, quizScoresData]);

  return (
    <div className="" style={{ width: '85vw' }}>
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 " >
        <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-primary" />
            Machine Learning Achievements
          </h1>
          </div>
          <p className="text-muted-foreground">
            Track your milestones and progress across each module.
          </p>
        </div>
      </Card>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
     </div>
      <div className="grid gap-4 md:grid-cols-2"> {updatedAchievements.map((ach) => (<Card key={ach.id} className="p-5 space-y-4"> <div className="flex items-center gap-3"> <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"> <ach.icon className="w-6 h-6 text-primary" /> </div> <div> <h2 className="font-semibold">{ach.title}</h2> <p className="text-sm text-muted-foreground">{ach.description}</p> </div> <Badge variant={ach.progress === 100 ? "default" : "secondary"} className="ml-auto" > {ach.badge} </Badge> </div> <Progress value={ach.progress} className="h-2" /> </Card>))} </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
     </div>
      {/* Module vs Progress Donut Chart */}

     {activeTab && ( <Card className="p-5">
        <h2 className="font-semibold mb-4">Module vs Progress</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie
                data={moduleProgressData}
                dataKey="progress"
                nameKey="module"
                cx="50%"
                cy="50%"
                innerRadius="60%"   // Creates the donut hole
                outerRadius="80%"   // Controls the outer size of the donut
                startAngle={90}
                endAngle={-270}
              >
                {moduleProgressData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.progress === 100 ? entry.color : "#D3D3D3"}  // Assign random color for completed, gray for incomplete
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>)}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
     </div>
      {/* Module vs Quiz Score Percent Chart */}
      {activeTab && (
      <Card className="p-5">
        <h2 className="font-semibold mb-4">Module vs Quiz Score Percent</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={moduleQuizScores}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="module" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="scorePercent" fill="#F47434" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>)}

    </div>
  );
};

export default Achievements;

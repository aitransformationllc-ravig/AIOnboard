import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import ProgressBar from "@/components/ui/progress-bar";
import type { AiAgent } from "@shared/schema";

interface TrainingProgressProps {
  agents: AiAgent[];
}

export default function TrainingProgress({ agents }: TrainingProgressProps) {
  const trainingAgents = agents.filter(agent => agent.status === 'training');

  const getProgressColor = (progress: number) => {
    if (progress >= 90) return 'green';
    if (progress >= 70) return 'blue';
    if (progress >= 40) return 'yellow';
    return 'red';
  };

  const getIconColor = (progress: number) => {
    if (progress >= 90) return 'bg-success-green/10 text-success-green';
    if (progress >= 70) return 'bg-ibm-blue/10 text-ibm-blue';
    return 'bg-warning-yellow/10 text-warning-yellow';
  };

  return (
    <Card className="lg:col-span-2 border border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold carbon-gray-80">Active Training Sessions</h3>
          <Button variant="link" className="ibm-blue text-sm font-medium p-0">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trainingAgents.length === 0 ? (
            <div className="text-center py-8">
              <p className="carbon-gray-50">No active training sessions</p>
            </div>
          ) : (
            trainingAgents.map((agent) => (
              <div key={agent.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getIconColor(agent.trainingProgress)}`}>
                    <Bot size={16} />
                  </div>
                  <div>
                    <p className="font-medium carbon-gray-80">{agent.name}</p>
                    <p className="text-sm carbon-gray-50">
                      Module: {agent.currentModule || 'Not assigned'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium carbon-gray-80">
                      {Math.round(agent.trainingProgress)}% Complete
                    </p>
                    <p className="text-xs carbon-gray-50">
                      Est. {agent.estimatedTimeRemaining || 0}h remaining
                    </p>
                  </div>
                  <ProgressBar 
                    progress={agent.trainingProgress} 
                    color={getProgressColor(agent.trainingProgress)}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

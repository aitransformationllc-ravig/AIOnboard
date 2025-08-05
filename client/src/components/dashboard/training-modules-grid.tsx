import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserCheck, Shield, Brain, TrendingUp } from "lucide-react";
import type { TrainingModule } from "@shared/schema";

interface TrainingModulesGridProps {
  modules: TrainingModule[];
}

const moduleIcons = {
  'customer-service': UserCheck,
  'data-privacy': Shield,
  'ai-ethics': Brain,
  'performance': TrendingUp
};

const difficultyColors = {
  'beginner': 'bg-success-green/10 text-success-green',
  'intermediate': 'bg-warning-yellow/10 text-warning-yellow',
  'advanced': 'bg-error-red/10 text-error-red'
};

export default function TrainingModulesGrid({ modules }: TrainingModulesGridProps) {
  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold carbon-gray-80">Training Modules</h3>
          <Button variant="link" className="ibm-blue text-sm font-medium p-0">
            Manage Modules
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((module) => {
            const IconComponent = moduleIcons[module.category as keyof typeof moduleIcons] || Brain;
            
            return (
              <div
                key={module.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-ibm-blue/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="text-ibm-blue" size={16} />
                  </div>
                  <h4 className="font-medium carbon-gray-80">{module.title}</h4>
                </div>
                <p className="text-sm carbon-gray-50 mb-3">{module.description}</p>
                <div className="flex items-center justify-between">
                  <Badge 
                    className={`text-xs px-2 py-1 ${difficultyColors[module.difficulty as keyof typeof difficultyColors]}`}
                  >
                    {module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
                  </Badge>
                  <span className="text-xs carbon-gray-50">{module.duration}h</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

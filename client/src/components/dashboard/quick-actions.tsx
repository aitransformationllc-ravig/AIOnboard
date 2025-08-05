import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Book, FlaskConical, Download } from "lucide-react";

interface QuickActionsProps {
  onCreateAgent: () => void;
  onCreateModule: () => void;
  onRunSimulation: () => void;
  onExportReport: () => void;
}

export default function QuickActions({
  onCreateAgent,
  onCreateModule,
  onRunSimulation,
  onExportReport
}: QuickActionsProps) {
  const actions = [
    {
      title: "Create New Agent",
      description: "Start onboarding process",
      icon: Plus,
      iconColor: "bg-ibm-blue/10 text-ibm-blue",
      onClick: onCreateAgent
    },
    {
      title: "New Training Module",
      description: "Create custom content",
      icon: Book,
      iconColor: "bg-success-green/10 text-success-green",
      onClick: onCreateModule
    },
    {
      title: "Run Simulation",
      description: "Test agent scenarios",
      icon: FlaskConical,
      iconColor: "bg-warning-yellow/10 text-warning-yellow",
      onClick: onRunSimulation
    },
    {
      title: "Export Report",
      description: "Generate analytics",
      icon: Download,
      iconColor: "bg-purple-100 text-purple-600",
      onClick: onExportReport
    }
  ];

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-4">
        <h3 className="text-lg font-semibold carbon-gray-80">Quick Actions</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          
          return (
            <Button
              key={index}
              variant="outline"
              className="w-full justify-start p-4 h-auto border border-gray-200 hover:bg-gray-50"
              onClick={action.onClick}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.iconColor}`}>
                  <Icon size={16} />
                </div>
                <div className="text-left">
                  <p className="font-medium carbon-gray-80">{action.title}</p>
                  <p className="text-sm carbon-gray-50">{action.description}</p>
                </div>
              </div>
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}

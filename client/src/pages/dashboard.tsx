import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import StatsCards from "@/components/dashboard/stats-cards";
import TrainingProgress from "@/components/dashboard/training-progress";
import QuickActions from "@/components/dashboard/quick-actions";
import TrainingModulesGrid from "@/components/dashboard/training-modules-grid";
import RecentActivity from "@/components/dashboard/recent-activity";
import AtRiskAgents from "@/components/dashboard/at-risk-agents";
import type { DashboardStats, AiAgent, TrainingModule, Activity, AtRiskAgent } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard/stats']
  });

  const { data: agents = [], isLoading: agentsLoading } = useQuery<AiAgent[]>({
    queryKey: ['/api/agents']
  });

  const { data: modules = [], isLoading: modulesLoading } = useQuery<TrainingModule[]>({
    queryKey: ['/api/training-modules']
  });

  const { data: activities = [], isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ['/api/activities'],
  });

  const { data: atRiskAgents = [], isLoading: atRiskLoading } = useQuery<AtRiskAgent[]>({
    queryKey: ['/api/at-risk-agents']
  });

  const handleCreateAgent = () => {
    toast({
      title: "Create New Agent",
      description: "Agent creation form would open here",
    });
  };

  const handleCreateModule = () => {
    toast({
      title: "Create Training Module",
      description: "Module creation form would open here",
    });
  };

  const handleRunSimulation = () => {
    toast({
      title: "Run Simulation",
      description: "Simulation selection would open here",
    });
  };

  const handleExportReport = () => {
    toast({
      title: "Export Report",
      description: "Report generation started",
    });
  };

  const handleStartSimulation = () => {
    toast({
      title: "Starting Simulation",
      description: "Custom simulation builder would open here",
    });
  };

  const handleBrowseScenarios = () => {
    toast({
      title: "Browse Scenarios",
      description: "Scenario library would open here",
    });
  };

  if (statsLoading || agentsLoading || modulesLoading || activitiesLoading || atRiskLoading) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <Header 
            title="AI Agent Training Dashboard" 
            subtitle="Monitor and manage your AI agent onboarding pipeline"
            onCreateNew={handleCreateAgent}
          />
          <main className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <Header 
            title="AI Agent Training Dashboard" 
            subtitle="Monitor and manage your AI agent onboarding pipeline"
            onCreateNew={handleCreateAgent}
          />
          <main className="p-6">
            <div className="text-center py-12">
              <p className="carbon-gray-50">Failed to load dashboard data</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-carbon-gray-10">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Header 
          title="AI Agent Training Dashboard" 
          subtitle="Monitor and manage your AI agent onboarding pipeline"
          onCreateNew={handleCreateAgent}
        />
        
        <main className="p-6 overflow-y-auto h-full">
          <StatsCards stats={stats} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <TrainingProgress agents={agents} />
            <QuickActions
              onCreateAgent={handleCreateAgent}
              onCreateModule={handleCreateModule}
              onRunSimulation={handleRunSimulation}
              onExportReport={handleExportReport}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <TrainingModulesGrid modules={modules} />
            <RecentActivity activities={activities} />
            <AtRiskAgents atRiskAgents={atRiskAgents} />
          </div>

          {/* Simulation CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Ready to Test Your Agents?</h3>
                <p className="text-blue-100 mb-4">
                  Run comprehensive simulations to validate training effectiveness and deployment readiness
                </p>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                    <span>Real-world scenarios</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                    <span>Performance analytics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                    <span>Compliance validation</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button 
                  variant="secondary"
                  onClick={handleBrowseScenarios}
                  className="bg-white text-blue-600 hover:bg-gray-50"
                >
                  Browse Scenarios
                </Button>
                <Button 
                  onClick={handleStartSimulation}
                  className="bg-blue-700 hover:bg-blue-800 text-white"
                >
                  <Play size={16} className="mr-2" />
                  Start Simulation
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

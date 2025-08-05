import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import ProgressBar from "@/components/ui/progress-bar";
import type { AiAgent } from "@shared/schema";

export default function AiAgents() {
  const { data: agents = [], isLoading } = useQuery<AiAgent[]>({
    queryKey: ['/api/agents']
  });

  const handleCreateAgent = () => {
    console.log("Create new agent");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success-green text-white';
      case 'training': return 'bg-warning-yellow text-black';
      case 'onboarding': return 'bg-ibm-blue text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-success-green text-white';
      case 'non-compliant': return 'bg-error-red text-white';
      default: return 'bg-warning-yellow text-black';
    }
  };

  return (
    <div className="flex min-h-screen bg-carbon-gray-10">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Header 
          title="AI Agents" 
          subtitle="Monitor and manage your AI agent fleet"
          onCreateNew={handleCreateAgent}
          createButtonText="New Agent"
        />
        
        <main className="p-6 overflow-y-auto h-full">
          {isLoading ? (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 animate-pulse">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-gray-100">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 carbon-gray-80 font-medium">Agent</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Type</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Status</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Training Progress</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Compliance</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Last Activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agents.map((agent) => (
                        <tr key={agent.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4">
                            <div>
                              <p className="font-medium carbon-gray-80">{agent.name}</p>
                              <p className="text-sm carbon-gray-50">{agent.currentModule || 'No active module'}</p>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className="text-sm carbon-gray-70 capitalize">
                              {agent.type.replace('-', ' ')}
                            </span>
                          </td>
                          <td className="py-4">
                            <Badge className={`text-xs px-2 py-1 ${getStatusColor(agent.status)}`}>
                              {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center space-x-2">
                              <ProgressBar progress={agent.trainingProgress} className="w-20 h-2" />
                              <span className="text-sm carbon-gray-70">{Math.round(agent.trainingProgress)}%</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <Badge className={`text-xs px-2 py-1 ${getComplianceColor(agent.complianceStatus)}`}>
                              {agent.complianceStatus.charAt(0).toUpperCase() + agent.complianceStatus.slice(1)}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <span className="text-sm carbon-gray-50">
                              {new Date(agent.lastActivity).toLocaleDateString()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

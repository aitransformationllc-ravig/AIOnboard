import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ShieldCheck, AlertTriangle, Clock } from "lucide-react";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import type { AiAgent } from "@shared/schema";

export default function Compliance() {
  const { data: agents = [], isLoading } = useQuery<AiAgent[]>({
    queryKey: ['/api/agents']
  });

  const complianceStats = {
    compliant: agents.filter(a => a.complianceStatus === 'compliant').length,
    pending: agents.filter(a => a.complianceStatus === 'pending').length,
    nonCompliant: agents.filter(a => a.complianceStatus === 'non-compliant').length
  };

  const complianceRate = agents.length > 0 
    ? Math.round((complianceStats.compliant / agents.length) * 100) 
    : 0;

  return (
    <div className="flex min-h-screen bg-carbon-gray-10">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Header 
          title="Compliance" 
          subtitle="Monitor and ensure AI agent compliance standards"
        />
        
        <main className="p-6 overflow-y-auto h-full">
          {/* Compliance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="carbon-gray-50 text-sm font-medium">Overall Rate</p>
                    <p className="text-3xl font-semibold carbon-gray-80 mt-2">{complianceRate}%</p>
                  </div>
                  <div className="w-12 h-12 bg-success-green/10 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="text-success-green" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="carbon-gray-50 text-sm font-medium">Compliant</p>
                    <p className="text-3xl font-semibold carbon-gray-80 mt-2">{complianceStats.compliant}</p>
                  </div>
                  <div className="w-12 h-12 bg-success-green/10 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="text-success-green" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="carbon-gray-50 text-sm font-medium">Pending</p>
                    <p className="text-3xl font-semibold carbon-gray-80 mt-2">{complianceStats.pending}</p>
                  </div>
                  <div className="w-12 h-12 bg-warning-yellow/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-warning-yellow" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="carbon-gray-50 text-sm font-medium">Issues</p>
                    <p className="text-3xl font-semibold carbon-gray-80 mt-2">{complianceStats.nonCompliant}</p>
                  </div>
                  <div className="w-12 h-12 bg-error-red/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="text-error-red" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Agent Compliance List */}
          <Card className="border border-gray-200">
            <CardHeader>
              <h3 className="text-lg font-semibold carbon-gray-80">Agent Compliance Status</h3>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="animate-pulse">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-gray-100">
                      <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 carbon-gray-80 font-medium">Agent</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Type</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Compliance Status</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Last Check</th>
                        <th className="text-left py-3 carbon-gray-80 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agents.map((agent) => (
                        <tr key={agent.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4">
                            <p className="font-medium carbon-gray-80">{agent.name}</p>
                          </td>
                          <td className="py-4">
                            <span className="text-sm carbon-gray-70 capitalize">
                              {agent.type.replace('-', ' ')}
                            </span>
                          </td>
                          <td className="py-4">
                            <Badge className={`text-xs px-2 py-1 ${
                              agent.complianceStatus === 'compliant' 
                                ? 'bg-success-green text-white'
                                : agent.complianceStatus === 'non-compliant'
                                ? 'bg-error-red text-white'
                                : 'bg-warning-yellow text-black'
                            }`}>
                              {agent.complianceStatus.charAt(0).toUpperCase() + agent.complianceStatus.slice(1)}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <span className="text-sm carbon-gray-50">
                              {new Date(agent.lastActivity).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="py-4">
                            <button className="text-sm ibm-blue hover:underline">
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

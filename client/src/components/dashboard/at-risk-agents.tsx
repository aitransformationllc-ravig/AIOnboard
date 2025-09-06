import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock, Target, ShieldX } from "lucide-react";
import type { AtRiskAgent } from "@shared/schema";

interface AtRiskAgentsProps {
  atRiskAgents: AtRiskAgent[];
}

const riskReasonIcons = {
  'failed_training': AlertTriangle,
  'low_score': Target,
  'compliance_failure': ShieldX
};

const riskReasonColors = {
  'failed_training': 'bg-error-red/10 text-error-red',
  'low_score': 'bg-warning-yellow/10 text-warning-yellow',
  'compliance_failure': 'bg-purple-100 text-purple-600'
};

const riskReasonLabels = {
  'failed_training': 'Failed Training',
  'low_score': 'Low Score',
  'compliance_failure': 'Compliance Failure'
};

export default function AtRiskAgents({ atRiskAgents }: AtRiskAgentsProps) {
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold carbon-gray-80">AT-RISK Agents</h3>
          <Badge variant="destructive" className="bg-error-red/10 text-error-red border-error-red/20">
            {atRiskAgents.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {atRiskAgents.length === 0 ? (
            <div className="text-center py-8">
              <p className="carbon-gray-50">No agents at risk</p>
            </div>
          ) : (
            atRiskAgents.slice(0, 5).map((agent) => {
              const IconComponent = riskReasonIcons[agent.riskReason];
              const iconColorClass = riskReasonColors[agent.riskReason];
              const reasonLabel = riskReasonLabels[agent.riskReason];
              
              return (
                <div key={agent.id} className="border border-gray-100 rounded-lg p-3 space-y-2" data-testid={`at-risk-agent-${agent.id}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${iconColorClass}`}>
                        <IconComponent size={14} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium carbon-gray-80" data-testid={`text-agent-name-${agent.id}`}>
                          {agent.name}
                        </p>
                        <p className="text-xs carbon-gray-50 capitalize">
                          {agent.type.replace('-', ' ')}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {reasonLabel}
                    </Badge>
                  </div>
                  
                  <div className="ml-11 space-y-1">
                    <p className="text-xs carbon-gray-70" data-testid={`text-failure-details-${agent.id}`}>
                      {agent.failureDetails}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs carbon-gray-50">
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>Last attempt: {formatTimeAgo(agent.lastAttemptDate)}</span>
                      </div>
                      {agent.score && (
                        <span className="font-medium" data-testid={`text-score-${agent.id}`}>
                          Score: {agent.score}%
                        </span>
                      )}
                    </div>
                    
                    {agent.modulesFailed && agent.modulesFailed.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {agent.modulesFailed.slice(0, 2).map((module, idx) => (
                          <Badge 
                            key={idx} 
                            variant="outline" 
                            className="text-xs bg-gray-50"
                            data-testid={`badge-failed-module-${agent.id}-${idx}`}
                          >
                            {module}
                          </Badge>
                        ))}
                        {agent.modulesFailed.length > 2 && (
                          <Badge variant="outline" className="text-xs bg-gray-50">
                            +{agent.modulesFailed.length - 2} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {atRiskAgents.length > 0 && (
          <div className="flex space-x-2 mt-6 pt-4 border-t border-gray-100">
            <Button 
              variant="outline" 
              size="sm"
              className="flex-1 text-sm"
              data-testid="button-view-all-at-risk"
            >
              View All At-Risk
            </Button>
            <Button 
              size="sm" 
              className="flex-1 bg-ibm-blue hover:bg-ibm-blue/90 text-sm"
              data-testid="button-remediate-agents"
            >
              Remediate
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
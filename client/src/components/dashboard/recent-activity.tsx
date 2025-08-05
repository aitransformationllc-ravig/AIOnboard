import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Plus, FlaskConical, Award, AlertTriangle } from "lucide-react";
import type { Activity } from "@shared/schema";

interface RecentActivityProps {
  activities: Activity[];
}

const activityIcons = {
  'completion': Check,
  'agent-created': Plus,
  'simulation': FlaskConical,
  'certification': Award,
  'compliance-issue': AlertTriangle
};

const activityIconColors = {
  'green': 'bg-success-green/10 text-success-green',
  'blue': 'bg-ibm-blue/10 text-ibm-blue',
  'yellow': 'bg-warning-yellow/10 text-warning-yellow',
  'purple': 'bg-purple-100 text-purple-600',
  'red': 'bg-error-red/10 text-error-red'
};

export default function RecentActivity({ activities }: RecentActivityProps) {
  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-4">
        <h3 className="text-lg font-semibold carbon-gray-80">Recent Activity</h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <div className="text-center py-8">
              <p className="carbon-gray-50">No recent activity</p>
            </div>
          ) : (
            activities.slice(0, 5).map((activity) => {
              const IconComponent = activityIcons[activity.type as keyof typeof activityIcons] || Check;
              const iconColorClass = activityIconColors[activity.iconColor as keyof typeof activityIconColors];
              
              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${iconColorClass}`}>
                    <IconComponent size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm carbon-gray-80">{activity.description}</p>
                    <p className="text-xs carbon-gray-50 mt-1">
                      {formatTimeAgo(activity.timestamp)}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {activities.length > 0 && (
          <Button 
            variant="link" 
            className="w-full mt-6 text-center ibm-blue text-sm font-medium py-2 border-t border-gray-100"
          >
            View All Activity
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

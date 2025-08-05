import { Card, CardContent } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Check, Bot, GraduationCap, ShieldCheck, Clock } from "lucide-react";
import type { DashboardStats } from "@shared/schema";

interface StatsCardsProps {
  stats: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Active Agents",
      value: stats.activeAgents.toString(),
      icon: Bot,
      iconColor: "bg-success-green/10 text-success-green",
      trend: { direction: "up", value: "+12% from last week", color: "success-green" }
    },
    {
      title: "In Training",
      value: stats.inTraining.toString(),
      icon: GraduationCap,
      iconColor: "bg-warning-yellow/10 text-warning-yellow",
      trend: { direction: "up", value: "+3 this week", color: "success-green" }
    },
    {
      title: "Compliance Rate",
      value: `${stats.complianceRate}%`,
      icon: ShieldCheck,
      iconColor: "bg-success-green/10 text-success-green",
      trend: { direction: "check", value: "Target: 95%", color: "success-green" }
    },
    {
      title: "Avg. Training Time",
      value: `${stats.avgTrainingTime}h`,
      icon: Clock,
      iconColor: "bg-ibm-blue/10 text-ibm-blue",
      trend: { direction: "down", value: "-0.3h improved", color: "success-green" }
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const TrendIcon = card.trend.direction === "up" ? ArrowUp : 
                         card.trend.direction === "down" ? ArrowDown : Check;
        
        return (
          <Card key={index} className="border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="carbon-gray-50 text-sm font-medium">{card.title}</p>
                  <p className="text-3xl font-semibold carbon-gray-80 mt-2">{card.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.iconColor}`}>
                  <Icon size={24} />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <TrendIcon size={14} className={`mr-1 ${card.trend.color}`} />
                <span className={`text-sm font-medium ${card.trend.color}`}>
                  {card.trend.value}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

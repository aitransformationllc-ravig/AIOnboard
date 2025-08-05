import { Link, useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, BarChart3, GraduationCap, FlaskConical, Users, ShieldCheck, Settings } from "lucide-react";

const navigationItems = [
  { 
    href: "/", 
    label: "Dashboard", 
    icon: BarChart3 
  },
  { 
    href: "/training-modules", 
    label: "Training Modules", 
    icon: GraduationCap 
  },
  { 
    href: "/simulations", 
    label: "Simulations", 
    icon: FlaskConical 
  },
  { 
    href: "/ai-agents", 
    label: "AI Agents", 
    icon: Users,
    badge: "24"
  },
  { 
    href: "/compliance", 
    label: "Compliance", 
    icon: ShieldCheck 
  },
  { 
    href: "/analytics", 
    label: "Analytics", 
    icon: BarChart3 
  },
  { 
    href: "/settings", 
    label: "Settings", 
    icon: Settings 
  }
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-ibm-blue rounded-lg flex items-center justify-center">
            <Bot className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-semibold carbon-gray-80">AI Training Hub</h1>
            <p className="text-sm carbon-gray-50">Enterprise Edition</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-ibm-blue text-white' 
                    : 'carbon-gray-70 hover:bg-gray-50'
                }`}>
                  <Icon size={16} />
                  <span className="font-medium flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge className="bg-primary text-primary-foreground text-xs px-2 py-1">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-success-green rounded-full flex items-center justify-center">
              <Users className="text-white" size={16} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium carbon-gray-80">Sarah Chen</p>
              <p className="text-xs carbon-gray-50">Platform Admin</p>
            </div>
          </div>
          <Button variant="link" className="text-xs p-0 h-auto ibm-blue">
            Switch Account
          </Button>
        </div>
      </div>
    </div>
  );
}

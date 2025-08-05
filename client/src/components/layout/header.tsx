import { Search, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  title: string;
  subtitle: string;
  onCreateNew?: () => void;
  createButtonText?: string;
}

export default function Header({ 
  title, 
  subtitle, 
  onCreateNew, 
  createButtonText = "New Agent" 
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold carbon-gray-80">{title}</h2>
          <p className="carbon-gray-50 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search agents, modules..."
              className="pl-10 w-80"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 carbon-gray-50" size={16} />
          </div>
          <div className="relative">
            <Button variant="ghost" size="icon" className="carbon-gray-50 hover:carbon-gray-80">
              <Bell size={20} />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 bg-error-red text-white text-xs flex items-center justify-center">
                3
              </Badge>
            </Button>
          </div>
          {onCreateNew && (
            <Button onClick={onCreateNew} className="bg-ibm-blue hover:bg-blue-700 text-white">
              <Plus size={16} className="mr-2" />
              {createButtonText}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

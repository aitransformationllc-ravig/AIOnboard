import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import type { TrainingModule } from "@shared/schema";

export default function TrainingModules() {
  const { data: modules = [], isLoading } = useQuery<TrainingModule[]>({
    queryKey: ['/api/training-modules']
  });

  const handleCreateModule = () => {
    console.log("Create new training module");
  };

  return (
    <div className="flex min-h-screen bg-carbon-gray-10">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Header 
          title="Training Modules" 
          subtitle="Manage and create interactive training content for AI agents"
          onCreateNew={handleCreateModule}
          createButtonText="New Module"
        />
        
        <main className="p-6 overflow-y-auto h-full">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-16 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => (
                <div key={module.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold carbon-gray-80 mb-2">{module.title}</h3>
                  <p className="carbon-gray-50 text-sm mb-4">{module.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full carbon-gray-70">
                      {module.difficulty}
                    </span>
                    <span className="text-xs carbon-gray-50">{module.duration}h</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

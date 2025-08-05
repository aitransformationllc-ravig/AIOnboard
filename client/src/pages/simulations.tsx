import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import type { Simulation } from "@shared/schema";

export default function Simulations() {
  const { data: simulations = [], isLoading } = useQuery<Simulation[]>({
    queryKey: ['/api/simulations']
  });

  const handleCreateSimulation = () => {
    console.log("Create new simulation");
  };

  return (
    <div className="flex min-h-screen bg-carbon-gray-10">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Header 
          title="Simulations" 
          subtitle="Test and validate AI agents in realistic scenarios"
          onCreateNew={handleCreateSimulation}
          createButtonText="New Simulation"
        />
        
        <main className="p-6 overflow-y-auto h-full">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-16 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : simulations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {simulations.map((simulation) => (
                <div key={simulation.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold carbon-gray-80 mb-2">{simulation.title}</h3>
                  <p className="carbon-gray-50 text-sm mb-4">{simulation.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full carbon-gray-70">
                      {simulation.difficulty}
                    </span>
                    <span className="text-xs carbon-gray-50">{simulation.estimatedDuration}h</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="carbon-gray-50">No simulations available. Create your first simulation to get started.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

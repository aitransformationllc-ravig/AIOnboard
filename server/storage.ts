import { 
  type AiAgent, type InsertAiAgent,
  type TrainingModule, type InsertTrainingModule,
  type TrainingProgress, type InsertTrainingProgress,
  type Simulation, type InsertSimulation,
  type SimulationResult, type InsertSimulationResult,
  type Certification, type InsertCertification,
  type Activity, type InsertActivity,
  type DashboardStats,
  type AtRiskAgent
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // AI Agents
  getAgents(): Promise<AiAgent[]>;
  getAgent(id: string): Promise<AiAgent | undefined>;
  createAgent(agent: InsertAiAgent): Promise<AiAgent>;
  updateAgent(id: string, agent: Partial<AiAgent>): Promise<AiAgent | undefined>;
  deleteAgent(id: string): Promise<boolean>;

  // Training Modules
  getTrainingModules(): Promise<TrainingModule[]>;
  getTrainingModule(id: string): Promise<TrainingModule | undefined>;
  createTrainingModule(module: InsertTrainingModule): Promise<TrainingModule>;
  updateTrainingModule(id: string, module: Partial<TrainingModule>): Promise<TrainingModule | undefined>;

  // Training Progress
  getTrainingProgress(agentId?: string): Promise<TrainingProgress[]>;
  createTrainingProgress(progress: InsertTrainingProgress): Promise<TrainingProgress>;
  updateTrainingProgress(id: string, progress: Partial<TrainingProgress>): Promise<TrainingProgress | undefined>;

  // Simulations
  getSimulations(): Promise<Simulation[]>;
  getSimulation(id: string): Promise<Simulation | undefined>;
  createSimulation(simulation: InsertSimulation): Promise<Simulation>;

  // Simulation Results
  getSimulationResults(agentId?: string): Promise<SimulationResult[]>;
  createSimulationResult(result: InsertSimulationResult): Promise<SimulationResult>;

  // Certifications
  getCertifications(agentId?: string): Promise<Certification[]>;
  createCertification(certification: InsertCertification): Promise<Certification>;

  // Activities
  getActivities(limit?: number): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;

  // Dashboard Stats
  getDashboardStats(): Promise<DashboardStats>;

  // At-Risk Agents
  getAtRiskAgents(): Promise<AtRiskAgent[]>;
}

export class MemStorage implements IStorage {
  private agents: Map<string, AiAgent> = new Map();
  private trainingModules: Map<string, TrainingModule> = new Map();
  private trainingProgress: Map<string, TrainingProgress> = new Map();
  private simulations: Map<string, Simulation> = new Map();
  private simulationResults: Map<string, SimulationResult> = new Map();
  private certifications: Map<string, Certification> = new Map();
  private activities: Map<string, Activity> = new Map();
  private atRiskAgents: Map<string, AtRiskAgent> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed training modules
    const modules: Omit<TrainingModule, 'id' | 'createdAt'>[] = [
      {
        title: "Customer Service",
        description: "Interactive customer interaction protocols and best practices",
        difficulty: "beginner",
        duration: 2.5,
        category: "customer-service",
        icon: "fas fa-user-tie",
        content: {},
        isActive: true
      },
      {
        title: "Data Privacy",
        description: "GDPR compliance and data protection standards",
        difficulty: "intermediate",
        duration: 1.8,
        category: "data-privacy",
        icon: "fas fa-shield-alt",
        content: {},
        isActive: true
      },
      {
        title: "AI Ethics",
        description: "Ethical AI decision making and bias prevention",
        difficulty: "advanced",
        duration: 3.2,
        category: "ai-ethics",
        icon: "fas fa-brain",
        content: {},
        isActive: true
      },
      {
        title: "Performance Metrics",
        description: "KPI tracking and performance optimization",
        difficulty: "beginner",
        duration: 1.5,
        category: "performance",
        icon: "fas fa-chart-line",
        content: {},
        isActive: true
      }
    ];

    modules.forEach(module => {
      const id = randomUUID();
      this.trainingModules.set(id, {
        ...module,
        content: module.content || {},
        icon: module.icon || "fas fa-book",
        isActive: module.isActive !== undefined ? module.isActive : true,
        id,
        createdAt: new Date()
      });
    });

    // Seed AI agents
    const agents: Omit<AiAgent, 'id' | 'createdAt' | 'lastActivity'>[] = [
      {
        name: "Customer Service Agent #1",
        type: "customer-service",
        status: "training",
        complianceStatus: "compliant",
        trainingProgress: 75,
        currentModule: "Customer Interaction Protocols",
        estimatedTimeRemaining: 1.2
      },
      {
        name: "Data Analysis Agent #3",
        type: "data-analysis",
        status: "training",
        complianceStatus: "compliant",
        trainingProgress: 92,
        currentModule: "Data Privacy & Security",
        estimatedTimeRemaining: 0.3
      },
      {
        name: "Marketing Assistant #2",
        type: "marketing",
        status: "training",
        complianceStatus: "pending",
        trainingProgress: 43,
        currentModule: "Brand Guidelines & Ethics",
        estimatedTimeRemaining: 2.1
      }
    ];

    agents.forEach(agent => {
      const id = randomUUID();
      const now = new Date();
      this.agents.set(id, {
        ...agent,
        status: agent.status || "training",
        complianceStatus: agent.complianceStatus || "pending",
        trainingProgress: agent.trainingProgress || 0,
        currentModule: agent.currentModule || null,
        estimatedTimeRemaining: agent.estimatedTimeRemaining || null,
        id,
        createdAt: now,
        lastActivity: now
      });
    });

    // Seed activities
    const activities: Omit<Activity, 'id' | 'timestamp'>[] = [
      {
        type: "completion",
        description: "Customer Service Agent #1 completed Customer Interaction Protocols training",
        agentId: Array.from(this.agents.keys())[0],
        icon: "fas fa-check",
        iconColor: "green"
      },
      {
        type: "agent-created",
        description: "New Data Analysis Agent #4 started onboarding process",
        agentId: Array.from(this.agents.keys())[1],
        icon: "fas fa-plus",
        iconColor: "blue"
      },
      {
        type: "simulation",
        description: 'Simulation "Customer Complaint Handling" completed with 95% success rate',
        agentId: Array.from(this.agents.keys())[0],
        icon: "fas fa-flask",
        iconColor: "yellow"
      },
      {
        type: "certification",
        description: 'Marketing Assistant #2 earned "Brand Guidelines Specialist" certification',
        agentId: Array.from(this.agents.keys())[2],
        icon: "fas fa-certificate",
        iconColor: "purple"
      },
      {
        type: "compliance-issue",
        description: "Compliance check failed for Financial Assistant #3 - requires attention",
        agentId: null,
        icon: "fas fa-exclamation-triangle",
        iconColor: "red"
      }
    ];

    activities.forEach((activity, index) => {
      const id = randomUUID();
      const timestamp = new Date();
      timestamp.setMinutes(timestamp.getMinutes() - (index * 30)); // Space out activities
      this.activities.set(id, {
        ...activity,
        id,
        timestamp
      });
    });

    // Seed at-risk agents
    const atRiskAgents: AtRiskAgent[] = [
      {
        id: randomUUID(),
        name: "Support Bot #7",
        type: "customer-service",
        riskReason: "failed_training",
        failureDetails: "Failed Customer Service module with score 45%. Unable to handle complex complaints appropriately.",
        lastAttemptDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        score: 45,
        modulesFailed: ["Customer Service", "Conflict Resolution"]
      },
      {
        id: randomUUID(),
        name: "Analytics Agent #12",
        type: "data-analysis",
        riskReason: "low_score",
        failureDetails: "Passed training but scored below minimum threshold (65%). Requires additional training before deployment.",
        lastAttemptDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        score: 65,
        modulesFailed: ["Advanced Analytics", "Data Visualization"]
      },
      {
        id: randomUUID(),
        name: "Content Agent #4",
        type: "marketing",
        riskReason: "compliance_failure",
        failureDetails: "Failed compliance check due to generating content that violates brand guidelines and ethical standards.",
        lastAttemptDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        modulesFailed: ["Brand Guidelines", "Content Ethics", "Compliance Standards"]
      }
    ];

    atRiskAgents.forEach(agent => {
      this.atRiskAgents.set(agent.id, agent);
    });
  }

  // AI Agents
  async getAgents(): Promise<AiAgent[]> {
    return Array.from(this.agents.values()).sort((a, b) => 
      b.lastActivity.getTime() - a.lastActivity.getTime()
    );
  }

  async getAgent(id: string): Promise<AiAgent | undefined> {
    return this.agents.get(id);
  }

  async createAgent(insertAgent: InsertAiAgent): Promise<AiAgent> {
    const id = randomUUID();
    const now = new Date();
    const agent: AiAgent = {
      ...insertAgent,
      status: insertAgent.status || "onboarding",
      complianceStatus: insertAgent.complianceStatus || "pending",
      trainingProgress: insertAgent.trainingProgress || 0,
      currentModule: insertAgent.currentModule || null,
      estimatedTimeRemaining: insertAgent.estimatedTimeRemaining || null,
      id,
      createdAt: now,
      lastActivity: now
    };
    this.agents.set(id, agent);

    // Create activity
    await this.createActivity({
      type: "agent-created",
      description: `New ${agent.type} agent "${agent.name}" started onboarding process`,
      agentId: id,
      icon: "fas fa-plus",
      iconColor: "blue"
    });

    return agent;
  }

  async updateAgent(id: string, updateData: Partial<AiAgent>): Promise<AiAgent | undefined> {
    const agent = this.agents.get(id);
    if (!agent) return undefined;

    const updatedAgent = { ...agent, ...updateData, lastActivity: new Date() };
    this.agents.set(id, updatedAgent);
    return updatedAgent;
  }

  async deleteAgent(id: string): Promise<boolean> {
    return this.agents.delete(id);
  }

  // Training Modules
  async getTrainingModules(): Promise<TrainingModule[]> {
    return Array.from(this.trainingModules.values()).filter(m => m.isActive);
  }

  async getTrainingModule(id: string): Promise<TrainingModule | undefined> {
    return this.trainingModules.get(id);
  }

  async createTrainingModule(insertModule: InsertTrainingModule): Promise<TrainingModule> {
    const id = randomUUID();
    const module: TrainingModule = {
      ...insertModule,
      content: insertModule.content || {},
      icon: insertModule.icon || "fas fa-book",
      isActive: insertModule.isActive !== undefined ? insertModule.isActive : true,
      id,
      createdAt: new Date()
    };
    this.trainingModules.set(id, module);
    return module;
  }

  async updateTrainingModule(id: string, updateData: Partial<TrainingModule>): Promise<TrainingModule | undefined> {
    const module = this.trainingModules.get(id);
    if (!module) return undefined;

    const updatedModule = { ...module, ...updateData };
    this.trainingModules.set(id, updatedModule);
    return updatedModule;
  }

  // Training Progress
  async getTrainingProgress(agentId?: string): Promise<TrainingProgress[]> {
    const progress = Array.from(this.trainingProgress.values());
    return agentId ? progress.filter(p => p.agentId === agentId) : progress;
  }

  async createTrainingProgress(insertProgress: InsertTrainingProgress): Promise<TrainingProgress> {
    const id = randomUUID();
    const progress: TrainingProgress = {
      progress: 0,
      status: "not-started",
      startedAt: null,
      completedAt: null,
      score: null,
      ...insertProgress,
      id
    };
    this.trainingProgress.set(id, progress);
    return progress;
  }

  async updateTrainingProgress(id: string, updateData: Partial<TrainingProgress>): Promise<TrainingProgress | undefined> {
    const progress = this.trainingProgress.get(id);
    if (!progress) return undefined;

    const updatedProgress = { ...progress, ...updateData };
    this.trainingProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  // Simulations
  async getSimulations(): Promise<Simulation[]> {
    return Array.from(this.simulations.values()).filter(s => s.isActive);
  }

  async getSimulation(id: string): Promise<Simulation | undefined> {
    return this.simulations.get(id);
  }

  async createSimulation(insertSimulation: InsertSimulation): Promise<Simulation> {
    const id = randomUUID();
    const simulation: Simulation = {
      isActive: true,
      successCriteria: {},
      ...insertSimulation,
      id,
      createdAt: new Date()
    };
    this.simulations.set(id, simulation);
    return simulation;
  }

  // Simulation Results
  async getSimulationResults(agentId?: string): Promise<SimulationResult[]> {
    const results = Array.from(this.simulationResults.values());
    return agentId ? results.filter(r => r.agentId === agentId) : results;
  }

  async createSimulationResult(insertResult: InsertSimulationResult): Promise<SimulationResult> {
    const id = randomUUID();
    const result: SimulationResult = {
      results: {},
      completedAt: null,
      ...insertResult,
      id,
      startedAt: new Date()
    };
    this.simulationResults.set(id, result);
    return result;
  }

  // Certifications
  async getCertifications(agentId?: string): Promise<Certification[]> {
    const certs = Array.from(this.certifications.values());
    return agentId ? certs.filter(c => c.agentId === agentId) : certs;
  }

  async createCertification(insertCertification: InsertCertification): Promise<Certification> {
    const id = randomUUID();
    const certification: Certification = {
      badgeIcon: "fas fa-certificate",
      expiresAt: null,
      ...insertCertification,
      id,
      earnedAt: new Date()
    };
    this.certifications.set(id, certification);

    // Create activity
    await this.createActivity({
      type: "certification",
      description: `Agent earned "${certification.title}" certification`,
      agentId: certification.agentId,
      icon: "fas fa-certificate",
      iconColor: "purple"
    });

    return certification;
  }

  // Activities
  async getActivities(limit = 50): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      icon: "fas fa-info",
      iconColor: "blue",
      agentId: null,
      ...insertActivity,
      id,
      timestamp: new Date()
    };
    this.activities.set(id, activity);
    return activity;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    const agents = Array.from(this.agents.values());
    const activeAgents = agents.filter(a => a.status === 'active').length;
    const inTraining = agents.filter(a => a.status === 'training').length;
    
    const compliantAgents = agents.filter(a => a.complianceStatus === 'compliant').length;
    const complianceRate = agents.length > 0 ? (compliantAgents / agents.length) * 100 : 0;
    
    const avgTrainingTime = agents.length > 0 
      ? agents.reduce((sum, agent) => sum + (agent.estimatedTimeRemaining || 0), 0) / agents.length
      : 0;

    const atRiskCount = this.atRiskAgents.size;

    return {
      activeAgents,
      inTraining,
      complianceRate: Math.round(complianceRate * 10) / 10,
      avgTrainingTime: Math.round(avgTrainingTime * 10) / 10,
      atRiskCount
    };
  }

  // At-Risk Agents
  async getAtRiskAgents(): Promise<AtRiskAgent[]> {
    return Array.from(this.atRiskAgents.values()).sort((a, b) => 
      b.lastAttemptDate.getTime() - a.lastAttemptDate.getTime()
    );
  }
}

export const storage = new MemStorage();

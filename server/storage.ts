import { 
  users, 
  type User, 
  type InsertUser, 
  inventoryItems, 
  type InventoryItem, 
  type InsertInventoryItem, 
  type UpdateInventoryItem,
  type DashboardMetrics
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need
export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Inventory methods
  getInventoryItems(): Promise<InventoryItem[]>;
  getInventoryItem(id: number): Promise<InventoryItem | undefined>;
  createInventoryItem(item: InsertInventoryItem): Promise<InventoryItem>;
  updateInventoryItem(id: number, item: UpdateInventoryItem): Promise<InventoryItem | undefined>;
  deleteInventoryItem(id: number): Promise<boolean>;
  
  // Dashboard metrics
  getDashboardMetrics(): Promise<DashboardMetrics>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private inventory: Map<number, InventoryItem>;
  
  currentId: number;
  currentInventoryId: number;

  constructor() {
    this.users = new Map();
    this.inventory = new Map();
    this.currentId = 1;
    this.currentInventoryId = 1;
    
    // Initial sample inventory data
    this.setupSampleInventory();
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Inventory methods
  async getInventoryItems(): Promise<InventoryItem[]> {
    return Array.from(this.inventory.values());
  }
  
  async getInventoryItem(id: number): Promise<InventoryItem | undefined> {
    return this.inventory.get(id);
  }
  
  async createInventoryItem(item: InsertInventoryItem): Promise<InventoryItem> {
    const id = this.currentInventoryId++;
    const now = new Date();
    
    // Determine stock level based on quantity
    let stockLevel = "OK";
    const quantity = item.quantity ?? 0;
    
    if (quantity === 0) {
      stockLevel = "OUT";
    } else if (quantity <= 20) {
      stockLevel = "LOW";
    }
    
    const newItem: InventoryItem = { 
      ...item, 
      id,
      quantity,
      stockLevel,
      lastUpdated: now 
    };
    
    this.inventory.set(id, newItem);
    return newItem;
  }
  
  async updateInventoryItem(id: number, item: UpdateInventoryItem): Promise<InventoryItem | undefined> {
    const existingItem = this.inventory.get(id);
    
    if (!existingItem) {
      return undefined;
    }
    
    // Determine stock level based on quantity if it was updated
    let stockLevel = existingItem.stockLevel;
    if (item.quantity !== undefined) {
      if (item.quantity === 0) {
        stockLevel = "OUT";
      } else if (item.quantity <= 20) {
        stockLevel = "LOW";
      } else {
        stockLevel = "OK";
      }
    }
    
    const updatedItem: InventoryItem = { 
      ...existingItem, 
      ...item,
      stockLevel,
      lastUpdated: new Date() 
    };
    
    this.inventory.set(id, updatedItem);
    return updatedItem;
  }
  
  async deleteInventoryItem(id: number): Promise<boolean> {
    return this.inventory.delete(id);
  }
  
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const items = Array.from(this.inventory.values());
    
    const totalInventory = items.length;
    
    // Count low stock items
    const lowStockItems = items.filter(item => 
      item.stockLevel === "LOW" || item.stockLevel === "OUT"
    ).length;
    
    // Mock data for demo purposes
    return {
      totalInventory,
      weeklySales: 5240,
      pendingOrders: 12,
      lowStockItems
    };
  }
  
  private setupSampleInventory() {
    const sampleItems: InsertInventoryItem[] = [
      { name: "Fresh Tomatoes", category: "Produce", quantity: 45, unit: "kg", stockLevel: "OK" },
      { name: "Chicken Breast", category: "Meat", quantity: 18, unit: "kg", stockLevel: "LOW" },
      { name: "Olive Oil Extra Virgin", category: "Oils", quantity: 5, unit: "liters", stockLevel: "LOW" },
      { name: "Parmesan Cheese", category: "Dairy", quantity: 0, unit: "kg", stockLevel: "OUT" },
      { name: "Basmati Rice", category: "Grains", quantity: 25, unit: "kg", stockLevel: "OK" }
    ];
    
    sampleItems.forEach(item => {
      this.createInventoryItem(item);
    });
  }
}

export const storage = new MemStorage();

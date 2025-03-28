import { apiRequest } from "./queryClient";
import { DashboardMetrics, InventoryItem, InsertInventoryItem, UpdateInventoryItem } from "@shared/schema";

// Fetch dashboard metrics
export async function fetchDashboardMetrics() {
  const response = await fetch("/api/dashboard/metrics", {
    credentials: "include",
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch dashboard metrics: ${response.status}`);
  }
  
  return response.json() as Promise<DashboardMetrics>;
}

// Fetch all inventory items
export async function fetchInventoryItems() {
  const response = await fetch("/api/inventory", {
    credentials: "include",
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch inventory items: ${response.status}`);
  }
  
  return response.json() as Promise<InventoryItem[]>;
}

// Fetch a single inventory item
export async function fetchInventoryItem(id: number) {
  const response = await fetch(`/api/inventory/${id}`, {
    credentials: "include",
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch inventory item: ${response.status}`);
  }
  
  return response.json() as Promise<InventoryItem>;
}

// Create a new inventory item
export async function createInventoryItem(item: InsertInventoryItem) {
  return apiRequest("POST", "/api/inventory", item)
    .then(res => res.json() as Promise<InventoryItem>);
}

// Update an inventory item
export async function updateInventoryItem(id: number, item: UpdateInventoryItem) {
  return apiRequest("PATCH", `/api/inventory/${id}`, item)
    .then(res => res.json() as Promise<InventoryItem>);
}

// Delete an inventory item
export async function deleteInventoryItem(id: number) {
  return apiRequest("DELETE", `/api/inventory/${id}`);
}

// Get inventory data by category for chart
export async function fetchInventoryByCategory() {
  const items = await fetchInventoryItems();
  
  // Group items by category and count them
  const categories: Record<string, number> = {};
  
  items.forEach(item => {
    if (categories[item.category]) {
      categories[item.category]++;
    } else {
      categories[item.category] = 1;
    }
  });
  
  return {
    labels: Object.keys(categories),
    data: Object.values(categories)
  };
}

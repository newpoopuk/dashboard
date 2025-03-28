import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import DashboardPage from "@/pages/DashboardPage";
import InventoryPage from "@/pages/InventoryPage";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={DashboardPage} />
      <Route path="/inventory" component={InventoryPage} />
      {/* Placeholder routes for other sections */}
      <Route path="/orders">
        <div className="p-8 text-center">Orders page - Coming soon</div>
      </Route>
      <Route path="/menu">
        <div className="p-8 text-center">Menu items page - Coming soon</div>
      </Route>
      <Route path="/suppliers">
        <div className="p-8 text-center">Suppliers page - Coming soon</div>
      </Route>
      <Route path="/reports">
        <div className="p-8 text-center">Reports page - Coming soon</div>
      </Route>
      <Route path="/settings">
        <div className="p-8 text-center">Settings page - Coming soon</div>
      </Route>
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;

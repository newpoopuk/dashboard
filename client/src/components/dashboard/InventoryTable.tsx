import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, SearchIcon, PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { fetchInventoryItems, deleteInventoryItem } from '@/lib/api';
import { InventoryItem } from '@shared/schema';
import AddInventoryForm from '../inventory/AddInventoryForm';
import EditInventoryForm from '../inventory/EditInventoryForm';
import { useToast } from '@/hooks/use-toast';

const InventoryTable: React.FC = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<InventoryItem | null>(null);
  
  // Fetch inventory items
  const { data: items = [], isLoading, isError } = useQuery({
    queryKey: ['/api/inventory'],
    queryFn: fetchInventoryItems
  });
  
  // Delete mutation
  const deleteItemMutation = useMutation({
    mutationFn: deleteInventoryItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/inventory'] });
      toast({
        title: "Item deleted",
        description: "The inventory item has been removed successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to delete item: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: "destructive",
      });
    }
  });
  
  // Handle edit item
  const handleEdit = (item: InventoryItem) => {
    setCurrentItem(item);
    setEditDialogOpen(true);
  };
  
  // Handle delete item
  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      deleteItemMutation.mutate(id);
    }
  };
  
  // Filter items based on search query
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );
  
  // Get stock level badge color
  const getStockLevelBadge = (level: string) => {
    switch (level) {
      case 'OK':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{level}</Badge>;
      case 'LOW':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{level}</Badge>;
      case 'OUT':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{level}</Badge>;
      default:
        return <Badge>{level}</Badge>;
    }
  };
  
  if (isLoading) {
    return <div className="flex justify-center p-8">Loading inventory data...</div>;
  }
  
  if (isError) {
    return <div className="flex justify-center p-8 text-red-500">Error loading inventory data.</div>;
  }
  
  return (
    <div className="bg-card rounded-lg p-5 shadow-sm border border-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-5 gap-4">
        <h3 className="text-lg font-semibold m-0">Inventory Items</h3>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Button onClick={() => setAddDialogOpen(true)}>
            <PlusCircle className="mr-1 h-4 w-4" /> Add Item
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No inventory items found
                </TableCell>
              </TableRow>
            ) : (
              filteredItems.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.unit}</TableCell>
                  <TableCell>{getStockLevelBadge(item.stockLevel)}</TableCell>
                  <TableCell>
                    {format(new Date(item.lastUpdated), 'yyyy-MM-dd')}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(item.id)}
                        disabled={deleteItemMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
        <div>Showing {filteredItems.length} of {items.length} items</div>
      </div>
      
      {/* Add Item Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogTitle>Add Inventory Item</DialogTitle>
          <AddInventoryForm onSuccess={() => setAddDialogOpen(false)} />
        </DialogContent>
      </Dialog>
      
      {/* Edit Item Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogTitle>Edit Inventory Item</DialogTitle>
          {currentItem && (
            <EditInventoryForm item={currentItem} onSuccess={() => setEditDialogOpen(false)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InventoryTable;

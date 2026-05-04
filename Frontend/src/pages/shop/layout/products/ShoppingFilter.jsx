import { useState, useMemo } from "react";
import { productCategories, productBrands } from "@/utils/formControls";
import { debounce } from "@/utils/debounce";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Filter, X, Search } from "lucide-react";

const ShoppingFilter = ({ filters, handleFilter, onClose }) => {
  const [categorySearch, setCategorySearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [showMoreCategories, setShowMoreCategories] = useState(false);
  const [showMoreBrands, setShowMoreBrands] = useState(false);

  // Debounced search handlers
  const debouncedCategorySearch = useMemo(
    () => debounce((value) => setCategorySearch(value), 300),
    []
  );
  
  const debouncedBrandSearch = useMemo(
    () => debounce((value) => setBrandSearch(value), 300),
    []
  );

  // Get selected categories and brands to prioritize them
  const selectedCategories = filters?.category || [];
  const selectedBrands = filters?.brand || [];

  // Prepare categories with priority logic
  const processedCategories = useMemo(() => {
    // Use the same data source as Product Add page
    const allCategories = productCategories;
    
    // Separate selected and unselected
    const selected = allCategories.filter(cat => selectedCategories.includes(cat.value));
    const unselected = allCategories.filter(cat => !selectedCategories.includes(cat.value));
    
    // Combine: selected first, then unselected
    const prioritized = [...selected, ...unselected];
    
    // Apply search filter
    const filtered = categorySearch 
      ? prioritized.filter(cat => 
          cat.label.toLowerCase().includes(categorySearch.toLowerCase())
        )
      : prioritized;
    
    return filtered;
  }, [selectedCategories, categorySearch]);

  // Prepare brands with priority logic
  const processedBrands = useMemo(() => {
    // Use the same data source as Product Add page
    const allBrands = productBrands;
    
    // Separate selected and unselected
    const selected = allBrands.filter(brand => selectedBrands.includes(brand.value));
    const unselected = allBrands.filter(brand => !selectedBrands.includes(brand.value));
    
    // Combine: selected first, then unselected
    const prioritized = [...selected, ...unselected];
    
    // Apply search filter
    const filtered = brandSearch 
      ? prioritized.filter(brand => 
          brand.label.toLowerCase().includes(brandSearch.toLowerCase())
        )
      : prioritized;
    
    return filtered;
  }, [selectedBrands, brandSearch]);

  // Determine what to show initially
  const categoriesToShow = showMoreCategories 
    ? processedCategories 
    : processedCategories.slice(0, 5);
    
  const brandsToShow = showMoreBrands 
    ? processedBrands 
    : processedBrands.slice(0, 5);

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg border">
      <div className="flex items-center justify-between p-2 border-b">
        <h2 className="text-lg font-extrabold">Filters</h2>
        {onClose && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="p-1"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      <div className="p-4 space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Category Filter */}
        <div>
          <h3 className="text-base font-bold mb-3">Category</h3>
          
          {/* Category Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search categories..."
              onChange={(e) => debouncedCategorySearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Options */}
          <div className="space-y-2">
            {categoriesToShow.length > 0 ? (
              categoriesToShow.map((option) => (
                <Label
                  key={option.value}
                  className="flex font-medium items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
                >
                  <Checkbox
                    checked={filters.category?.includes(option.value)}
                    onCheckedChange={() => handleFilter("category", option.value)}
                  />
                  {option.label}
                </Label>
              ))
            ) : (
              <div className="text-sm text-gray-500 py-2">No categories found</div>
            )}
          </div>

          {/* Show More/Less Button */}
          {processedCategories.length > 5 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMoreCategories(!showMoreCategories)}
              className="mt-2 text-blue-600 hover:text-blue-700"
            >
              {showMoreCategories ? "Show Less" : `Show More (${processedCategories.length - 5} more)`}
            </Button>
          )}
        </div>

        <hr className="border-slate-200" />

        {/* Brand Filter */}
        <div>
          <h3 className="text-base font-bold mb-3">Brand</h3>
          
          {/* Brand Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search brands..."
              onChange={(e) => debouncedBrandSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Brand Options */}
          <div className="space-y-2">
            {brandsToShow.length > 0 ? (
              brandsToShow.map((option) => (
                <Label
                  key={option.value}
                  className="flex font-medium items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
                >
                  <Checkbox
                    checked={filters.brand?.includes(option.value)}
                    onCheckedChange={() => handleFilter("brand", option.value)}
                  />
                  {option.label}
                </Label>
              ))
            ) : (
              <div className="text-sm text-gray-500 py-2">No brands found</div>
            )}
          </div>

          {/* Show More/Less Button */}
          {processedBrands.length > 5 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMoreBrands(!showMoreBrands)}
              className="mt-2 text-blue-600 hover:text-blue-700"
            >
              {showMoreBrands ? "Show Less" : `Show More (${processedBrands.length - 5} more)`}
            </Button>
          )}
        </div>

        {/* Clear Filters Button */}
        <div className="pt-4 border-t">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Clear all filters by calling handleFilter with empty arrays
              if (handleFilter) {
                // Clear category filters
                if (filters.category && filters.category.length > 0) {
                  filters.category.forEach(cat => {
                    handleFilter("category", cat);
                  });
                }
                // Clear brand filters
                if (filters.brand && filters.brand.length > 0) {
                  filters.brand.forEach(brand => {
                    handleFilter("brand", brand);
                  });
                }
              }
            }}
            className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
          >
            Clear All Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingFilter;

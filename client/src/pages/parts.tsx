import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Package,
  Search,
  Filter,
  MapPin,
  CheckCircle,
  AlertCircle,
  XCircle,
  ShoppingCart,
  Truck,
  Zap,
  Battery,
  Settings,
  Lightbulb
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Part, PartCategory, StockStatus } from "@shared/schema";

const categories: { value: PartCategory | "all"; label: string; icon: React.ComponentType<any> }[] = [
  { value: "all", label: "All Categories", icon: Package },
  { value: "battery", label: "Battery", icon: Battery },
  { value: "motor", label: "Motor", icon: Settings },
  { value: "controller", label: "Controller", icon: Settings },
  { value: "charger", label: "Charger", icon: Zap },
  { value: "tires", label: "Tires", icon: Settings },
  { value: "brakes", label: "Brakes", icon: Settings },
  { value: "lights", label: "Lights", icon: Lightbulb },
  { value: "accessories", label: "Accessories", icon: Package },
];

const evBrands = [
  "All Brands",
  "Ola Electric",
  "Ather Energy",
  "Tata Motors",
  "Mahindra Electric",
  "Hero Electric",
  "Bajaj Auto",
  "TVS Motor"
];

export default function Parts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<PartCategory | "all">("all");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState("price-low");

  const { data: parts = [], isLoading } = useQuery<Part[]>({
    queryKey: ["/api/parts"],
  });

  const filteredParts = parts
    .filter((part) => {
      const matchesSearch =
        part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (part.description && part.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory =
        selectedCategory === "all" || part.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "All Brands" ||
        (part.evBrandsCompatible && part.evBrandsCompatible.includes(selectedBrand));
      return matchesSearch && matchesCategory && matchesBrand;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  const getStockIcon = (status: StockStatus) => {
    switch (status) {
      case "in_stock":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "low_stock":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "out_of_stock":
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStockBadge = (status: StockStatus) => {
    switch (status) {
      case "in_stock":
        return (
          <Badge variant="secondary" className="gap-1 bg-green-500/10 text-green-600 dark:text-green-400">
            <CheckCircle className="h-3 w-3" />
            In Stock
          </Badge>
        );
      case "low_stock":
        return (
          <Badge variant="secondary" className="gap-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">
            <AlertCircle className="h-3 w-3" />
            Low Stock
          </Badge>
        );
      case "out_of_stock":
        return (
          <Badge variant="secondary" className="gap-1 bg-red-500/10 text-red-600 dark:text-red-400">
            <XCircle className="h-3 w-3" />
            Out of Stock
          </Badge>
        );
    }
  };

  const getCategoryIcon = (category: PartCategory) => {
    const cat = categories.find((c) => c.value === category);
    if (cat) {
      const Icon = cat.icon;
      return <Icon className="h-5 w-5" />;
    }
    return <Package className="h-5 w-5" />;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold" data-testid="text-page-title">
          Parts Store
        </h1>
        <p className="mt-1 text-muted-foreground">
          Real-time parts availability across verified workshops
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search parts by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-parts"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Select
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value as PartCategory | "all")}
          >
            <SelectTrigger className="w-[160px]" data-testid="select-category">
              <Package className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger className="w-[160px]" data-testid="select-brand">
              <Zap className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Brand" />
            </SelectTrigger>
            <SelectContent>
              {evBrands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[140px]" data-testid="select-sort">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-12 w-12 rounded bg-muted" />
                <div className="mt-2 h-5 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : filteredParts.length === 0 ? (
        <Card className="py-12 text-center">
          <CardContent>
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 font-display text-lg font-semibold">No parts found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredParts.map((part) => (
            <Card key={part.id} className="hover-elevate transition-all" data-testid={`card-part-${part.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                    {getCategoryIcon(part.category)}
                  </div>
                  {getStockBadge(part.stockStatus)}
                </div>
                <CardTitle className="mt-2 text-lg">{part.name}</CardTitle>
                {part.description && (
                  <CardDescription className="line-clamp-2">
                    {part.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-bold text-primary">
                    ₹{part.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {part.quantity} in stock
                  </span>
                </div>

                {part.evBrandsCompatible && part.evBrandsCompatible.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {part.evBrandsCompatible.slice(0, 2).map((brand) => (
                      <Badge key={brand} variant="outline" className="text-xs">
                        {brand}
                      </Badge>
                    ))}
                    {part.evBrandsCompatible.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{part.evBrandsCompatible.length - 2} more
                      </Badge>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    className="flex-1 gap-2"
                    disabled={part.stockStatus === "out_of_stock"}
                    data-testid={`button-order-${part.id}`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {part.stockStatus === "out_of_stock" ? "Notify Me" : "Order Now"}
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Truck className="h-3 w-3" />
                  Delivery in 2-5 business days
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-lg bg-primary/5 p-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl font-semibold">
              Can't find the part you need?
            </h3>
            <p className="mt-2 text-muted-foreground">
              Submit a parts request and we'll source it from our network of suppliers
            </p>
          </div>
          <Button size="lg" className="gap-2" data-testid="button-request-part">
            <Package className="h-5 w-5" />
            Request a Part
          </Button>
        </div>
      </div>
    </div>
  );
}

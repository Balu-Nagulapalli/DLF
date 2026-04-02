import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  SlidersHorizontal, 
  Heart, 
  Star,
  X
} from 'lucide-react';
import { toast } from 'sonner';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  weight: string;
  rating: number;
  category: string;
  badge?: string;
  description: string;
}

export function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const allProducts: Product[] = [
    {
      id: 1,
      name: 'Mango Pickle',
      price: 249,
      image: 'https://images.unsplash.com/photo-1617854307432-13950e24ba07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW5nbyUyMHBpY2tsZXxlbnwxfHx8fDE3NzUwOTk3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.8,
      category: 'Pickles',
      badge: 'Bestseller',
      description: 'Traditional raw mango pickle with authentic spices'
    },
    {
      id: 2,
      name: 'Lemon Pickle',
      price: 199,
      image: 'https://images.unsplash.com/photo-1667576594161-dfdec3ddca0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZW1vbiUyMHBpY2tsZXxlbnwxfHx8fDE3NzUwOTk3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.7,
      category: 'Pickles',
      badge: 'New',
      description: 'Tangy lemon pickle made with fresh lemons'
    },
    {
      id: 3,
      name: 'Mixed Pickle',
      price: 229,
      image: 'https://images.unsplash.com/photo-1613271596363-4fb96ef16eac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwaWNrbGVzJTIwamFyJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzc1MDk5NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.9,
      category: 'Pickles',
      badge: 'Popular',
      description: 'Assorted vegetables in traditional pickle style'
    },
    {
      id: 4,
      name: 'Garlic Pickle',
      price: 269,
      image: 'https://images.unsplash.com/photo-1693940748460-c2af653cf8a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJsaWMlMjBwaWNrbGUlMjBpbmRpYW58ZW58MXx8fHwxNzc1MDcxMTQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.6,
      category: 'Pickles',
      description: 'Spicy garlic pickle with rich flavors'
    },
    {
      id: 5,
      name: 'Chili Pickle',
      price: 219,
      image: 'https://images.unsplash.com/photo-1615860767493-6d04ffeed55e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsaSUyMHBpY2tsZSUyMGluZGlhbnxlbnwxfHx8fDE3NzUwOTk4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.5,
      category: 'Pickles',
      description: 'Fiery red chili pickle for spice lovers'
    },
    {
      id: 6,
      name: 'Ginger Pickle',
      price: 239,
      image: 'https://images.unsplash.com/photo-1626484306044-e52bda19dab9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaW5nZXIlMjBwaWNrbGUlMjBpbmRpYW58ZW58MXx8fHwxNzc1MDk5ODk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.4,
      category: 'Pickles',
      description: 'Fresh ginger pickle with aromatic spices'
    },
    {
      id: 7,
      name: 'Traditional Murukku',
      price: 179,
      image: 'https://images.unsplash.com/photo-1669056544004-96abfb7a5008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXJ1a2t1JTIwaW5kaWFuJTIwc25hY2t8ZW58MXx8fHwxNzc1MDk5ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '250g',
      rating: 4.8,
      category: 'Snacks',
      badge: 'Popular',
      description: 'Crispy spiral snacks made with rice flour'
    },
    {
      id: 8,
      name: 'Mixture Namkeen',
      price: 159,
      image: 'https://images.unsplash.com/photo-1594190492385-514b581f23e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXh0dXJlJTIwbmFta2VlbiUyMGluZGlhbnxlbnwxfHx8fDE3NzUwOTk4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '250g',
      rating: 4.7,
      category: 'Snacks',
      badge: 'Bestseller',
      description: 'Crunchy mix of nuts, lentils and spices'
    },
    {
      id: 9,
      name: 'Banana Chips',
      price: 129,
      image: 'https://images.unsplash.com/photo-1762884601729-0eeeafbdfb8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5hbmElMjBjaGlwcyUyMGluZGlhbiUyMHNuYWNrfGVufDF8fHx8MTc3NTA5OTg5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '200g',
      rating: 4.6,
      category: 'Snacks',
      description: 'Thinly sliced and perfectly fried banana chips'
    },
    {
      id: 10,
      name: 'Spicy Snacks Mix',
      price: 169,
      image: 'https://images.unsplash.com/photo-1771694584010-e7e1b97a4986?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzbmFja3MlMjB0cmFkaXRpb25hbCUyMGZvb2R8ZW58MXx8fHwxNzc1MDk5NzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '250g',
      rating: 4.5,
      category: 'Snacks',
      description: 'Perfect blend of savory and spicy snacks'
    },
    {
      id: 11,
      name: 'Curry Powder',
      price: 149,
      image: 'https://images.unsplash.com/photo-1588594907301-823478af8be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJyeSUyMHBvd2RlciUyMHNwaWNlc3xlbnwxfHx8fDE3NzUwOTk4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '200g',
      rating: 4.9,
      category: 'Powders',
      badge: 'Bestseller',
      description: 'Aromatic blend of traditional curry spices'
    },
    {
      id: 12,
      name: 'Sambar Powder',
      price: 139,
      image: 'https://images.unsplash.com/photo-1603122060985-65dd53451c9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1iYXIlMjBwb3dkZXIlMjBpbmRpYW58ZW58MXx8fHwxNzc1MDk5ODkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '200g',
      rating: 4.8,
      category: 'Powders',
      badge: 'Popular',
      description: 'Authentic South Indian sambar spice mix'
    },
    {
      id: 13,
      name: 'Rasam Powder',
      price: 129,
      image: 'https://images.unsplash.com/photo-1594813593052-9e550ccfafa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBwb3dkZXIlMjBqYXJzfGVufDF8fHx8MTc3NTA5OTcyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '200g',
      rating: 4.7,
      category: 'Powders',
      description: 'Tangy and spicy rasam powder blend'
    },
    {
      id: 14,
      name: 'Garam Masala',
      price: 159,
      image: 'https://images.unsplash.com/photo-1594813593052-9e550ccfafa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBwb3dkZXIlMjBqYXJzfGVufDF8fHx8MTc3NTA5OTcyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '150g',
      rating: 4.8,
      category: 'Powders',
      description: 'Premium whole spices ground to perfection'
    },
    {
      id: 15,
      name: 'Chili Powder',
      price: 119,
      image: 'https://images.unsplash.com/photo-1588594907301-823478af8be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJyeSUyMHBvd2RlciUyMHNwaWNlc3xlbnwxfHx8fDE3NzUwOTk4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '200g',
      rating: 4.6,
      category: 'Powders',
      description: 'Pure red chili powder for authentic heat'
    },
  ];

  const categories = ['All', 'Pickles', 'Snacks', 'Powders'];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name: A to Z' },
  ];

  // Filter products
  let filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const handleAddToCart = (product: Product) => {
    toast.success(`${product.name} added to cart!`, {
      description: `₹${product.price} • ${product.weight}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-muted via-background to-muted py-12 lg:py-16 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Products
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover our range of authentic homemade pickles, snacks, and powders
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="sticky top-16 lg:top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer min-w-[180px]"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {/* Mobile Filter Toggle */}
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-5 h-5 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-3 text-sm text-muted-foreground">
            Showing {filteredProducts.length} of {allProducts.length} products
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-40 space-y-6">
                <Card className="border-2">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
                      Categories
                      <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
                    </h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors ${
                            selectedCategory === category
                              ? 'bg-primary text-primary-foreground font-medium'
                              : 'hover:bg-muted text-foreground'
                          }`}
                        >
                          {category}
                          {category !== 'All' && (
                            <span className="float-right text-sm opacity-70">
                              ({allProducts.filter(p => p.category === category).length})
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Price Range Info */}
                <Card className="border-2 bg-muted/30">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">Price Range</h3>
                    <p className="text-2xl font-bold text-primary">₹119 - ₹269</p>
                    <p className="text-sm text-muted-foreground mt-1">Across all products</p>
                  </CardContent>
                </Card>
              </div>
            </aside>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-50" onClick={() => setShowFilters(false)}>
                <div 
                  className="bg-white h-full w-4/5 max-w-sm p-6 overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Filters</h2>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => setShowFilters(false)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg mb-3">Categories</h3>
                      <div className="space-y-2">
                        {categories.map((category) => (
                          <button
                            key={category}
                            onClick={() => {
                              setSelectedCategory(category);
                              setShowFilters(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors ${
                              selectedCategory === category
                                ? 'bg-primary text-primary-foreground font-medium'
                                : 'hover:bg-muted text-foreground'
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <Card className="border-2">
                  <CardContent className="p-12 text-center">
                    <div className="text-muted-foreground mb-4">
                      <Search className="w-16 h-16 mx-auto mb-4 opacity-20" />
                      <h3 className="text-xl font-bold mb-2">No products found</h3>
                      <p>Try adjusting your search or filters</p>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                    >
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <Card 
                      key={product.id} 
                      className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary cursor-pointer"
                    >
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {product.badge && (
                            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground font-bold">
                              {product.badge}
                            </Badge>
                          )}
                          <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-accent"
                          >
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-5 space-y-3">
                          <div>
                            <h3 className="font-bold text-lg text-foreground mb-1">
                              {product.name}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {product.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-accent text-accent" />
                            <span className="text-sm font-medium text-foreground">
                              {product.rating}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              (50+ reviews)
                            </span>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-border">
                            <div>
                              <div className="text-2xl font-bold text-primary">
                                ₹{product.price}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {product.weight}
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              className="bg-primary hover:bg-primary/90"
                              onClick={() => handleAddToCart(product)}
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

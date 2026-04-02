import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  ShoppingBag, 
  Heart, 
  Shield, 
  Truck, 
  Star,
  ArrowRight,
  Leaf,
  Clock,
  Award
} from 'lucide-react';

export function HomePage() {
  const categories = [
    {
      name: 'Pickles',
      image: 'https://images.unsplash.com/photo-1613271596363-4fb96ef16eac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwaWNrbGVzJTIwamFyJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzc1MDk5NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Traditional homemade pickles',
    },
    {
      name: 'Snacks',
      image: 'https://images.unsplash.com/photo-1771694584010-e7e1b97a4986?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzbmFja3MlMjB0cmFkaXRpb25hbCUyMGZvb2R8ZW58MXx8fHwxNzc1MDk5NzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Crispy & delicious treats',
    },
    {
      name: 'Powders',
      image: 'https://images.unsplash.com/photo-1594813593052-9e550ccfafa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBwb3dkZXIlMjBqYXJzfGVufDF8fHx8MTc3NTA5OTcyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Authentic spice blends',
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Mango Pickle',
      price: 249,
      image: 'https://images.unsplash.com/photo-1617854307432-13950e24ba07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW5nbyUyMHBpY2tsZXxlbnwxfHx8fDE3NzUwOTk3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.8,
      badge: 'Bestseller',
    },
    {
      id: 2,
      name: 'Lemon Pickle',
      price: 199,
      image: 'https://images.unsplash.com/photo-1667576594161-dfdec3ddca0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZW1vbiUyMHBpY2tsZXxlbnwxfHx8fDE3NzUwOTk3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.7,
      badge: 'New',
    },
    {
      id: 3,
      name: 'Mixed Pickle',
      price: 229,
      image: 'https://images.unsplash.com/photo-1613271596363-4fb96ef16eac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwaWNrbGVzJTIwamFyJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzc1MDk5NzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '500g',
      rating: 4.9,
      badge: 'Popular',
    },
    {
      id: 4,
      name: 'Traditional Snacks Mix',
      price: 179,
      image: 'https://images.unsplash.com/photo-1771694584010-e7e1b97a4986?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzbmFja3MlMjB0cmFkaXRpb25hbCUyMGZvb2R8ZW58MXx8fHwxNzc1MDk5NzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      weight: '250g',
      rating: 4.6,
    },
  ];

  const whyChooseUs = [
    {
      icon: <Leaf className="w-8 h-8 text-accent" />,
      title: '100% Natural',
      description: 'No preservatives or artificial ingredients',
    },
    {
      icon: <Heart className="w-8 h-8 text-accent" />,
      title: 'Homemade Quality',
      description: 'Prepared with traditional family recipes',
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: 'Hygienic Process',
      description: 'Prepared in certified kitchen facilities',
    },
    {
      icon: <Truck className="w-8 h-8 text-accent" />,
      title: 'Fast Delivery',
      description: 'Fresh products delivered to your doorstep',
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'The mango pickle tastes exactly like my grandmother used to make! Absolutely authentic and delicious.',
      avatar: 'https://images.unsplash.com/photo-1768729340146-263a6a349b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGNvb2tpbmclMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzUwOTk3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Best quality pickles I have ordered online. The packaging is excellent and delivery was quick.',
      avatar: 'https://images.unsplash.com/photo-1765735049473-7cb6466e5b3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZGlhbiUyMGtpdGNoZW58ZW58MXx8fHwxNzc1MDk5NzMwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Lakshmi Iyer',
      location: 'Chennai',
      rating: 5,
      comment: 'Finally found authentic homemade pickles! The taste brings back childhood memories. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1768729340146-263a6a349b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGNvb2tpbmclMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzUwOTk3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-muted via-background to-muted py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <Badge className="bg-accent text-accent-foreground px-4 py-1 text-sm inline-flex items-center gap-2">
                <Award className="w-4 h-4" />
                Premium Homemade Quality
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Traditional Flavors,
                <span className="text-primary block mt-2">Made With Love</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Experience authentic homemade pickles, snacks, and powders crafted with time-honored recipes and the finest ingredients.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-base px-8" asChild>
                  <a href="/products">
                    Shop Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8" asChild>
                  <a href="#about">Learn More</a>
                </Button>
              </div>
              <div className="flex items-center gap-8 justify-center lg:justify-start pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.9</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    Rating
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1764337581293-445f9ddda56e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lbWFkZSUyMHRyYWRpdGlvbmFsJTIwaW5kaWFuJTIwZm9vZHxlbnwxfHx8fDE3NzUwOTk3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Traditional Indian Food"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">Fresh Daily</div>
                    <div className="text-xs text-muted-foreground">Made to Order</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-20" id="products">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Categories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our collection of authentic homemade products
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {categories.map((category) => (
              <Card key={category.name} className="group overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-xl cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end">
                      <div className="p-6 text-white w-full">
                        <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                        <p className="text-sm text-white/90">{category.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-card">
                    <Button className="w-full bg-primary hover:bg-primary/90 group-hover:bg-accent group-hover:text-accent-foreground transition-colors" asChild>
                      <a href="/products">
                        Explore {category.name}
                        <ShoppingBag className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our most loved products, handpicked for you
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary cursor-pointer">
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
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-bold text-lg text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.weight}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="text-sm font-medium text-foreground">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">(50+ reviews)</span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button size="lg" variant="outline" className="px-8" asChild>
              <a href="/products">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-20" id="about">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Quality, authenticity, and care in every product we create
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center border-2 hover:border-primary hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-xl text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Real reviews from real customers who love our products
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white text-foreground">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-bold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-20 bg-muted/30" id="contact">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-2 border-primary">
            <CardContent className="p-8 lg:p-12">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                  Stay Updated with Our Latest Offers
                </h2>
                <p className="text-muted-foreground text-lg">
                  Subscribe to our newsletter and get exclusive deals, recipes, and updates delivered to your inbox
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Subscribe
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}

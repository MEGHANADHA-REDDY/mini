import React, { useState, useEffect } from 'react';
import { Plus, Star, ShoppingBag, ArrowRight, LogOut, Sparkles, User, Eye, Search } from 'lucide-react';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import AddProductForm from './AddProductForm';

const ProductList = ({ onProductClick }) => {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedAI, setExpandedAI] = useState({});

  useEffect(() => {
    fetchProducts();
    // Poll for AI feedback updates
    const interval = setInterval(fetchProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    setLoading(true); // Don't show full loader on poll, but good for initial
    setError(null);
    try {
      const data = await productAPI.getAllProducts();
      setProducts(data.products || []);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductAdded = () => {
    setShowAddForm(false);
    fetchProducts();
  };

  const toggleAI = (productId) => {
    setExpandedAI(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${i < Math.round(rating)
            ? 'fill-cyan-400 text-cyan-400 drop-shadow-[0_0_2px_rgba(34,211,238,0.8)]'
            : 'text-slate-600'
          }`}
      />
    ));
  };

  const getUserInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading && products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-6 animate-pulse shadow-lg">
              <div className="h-64 bg-slate-800/50 rounded-2xl mb-4"></div>
              <div className="h-6 bg-slate-800/50 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-slate-800/50 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header with User Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-100 mb-2 tracking-tight">
            Product <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Reviews</span>
          </h1>
          <p className="text-lg text-slate-400">Discover and review the future of tech.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-5 py-3 rounded-full shadow-lg shadow-black/20 border border-white/10 group hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-indigo-500/20 group-hover:ring-indigo-500/50 transition-all">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                getUserInitials(user?.name || 'U')
              )}
            </div>
            <span className="font-medium text-slate-200">{user?.name}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md text-slate-300 px-5 py-3 rounded-full font-medium hover:bg-slate-800/80 hover:text-white transition-all duration-300 active:scale-95 shadow-lg shadow-black/20 border border-white/10 hover:border-red-500/30 group"
          >
            <LogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
            Logout
          </button>
        </div>
      </div>

      {/* Add Product Button */}
      <div className="mb-12">
        <button
          onClick={() => setShowAddForm(true)}
          className="group relative flex items-center justify-center gap-3 bg-slate-900/40 backdrop-blur-md text-white px-8 py-5 rounded-2xl font-bold text-lg overflow-hidden transition-all duration-300 transform hover:scale-[1.02] active:scale-95 border border-white/10 hover:border-indigo-500/50 shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute -inset-full group-hover:inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
          <Plus className="w-6 h-6 text-indigo-400 group-hover:text-white transition-colors" />
          <span className="relative z-10">Add New Product</span>
        </button>
      </div>

      {/* Add Product Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900/90 border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none rounded-3xl"></div>
            <AddProductForm
              onSuccess={handleProductAdded}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-8 p-5 bg-red-900/20 border border-red-500/30 rounded-2xl text-red-200 shadow-lg backdrop-blur-sm">
          {error}
          <button
            onClick={fetchProducts}
            className="mt-3 text-sm text-red-400 hover:text-red-300 font-semibold underline decoration-red-500/50 hover:decoration-red-300"
          >
            Try again
          </button>
        </div>
      )}

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-16 text-center shadow-xl">
          <ShoppingBag className="w-24 h-24 text-slate-700 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-slate-200 mb-3">No products yet</h3>
          <p className="text-lg text-slate-500 mb-8">Get started by adding your first product!</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg shadow-indigo-500/25"
          >
            <Plus className="w-6 h-6" />
            Add Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product._id}
              className="group relative bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:border-indigo-500/30"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Product Image */}
              <div className="relative h-72 bg-gradient-to-b from-slate-800/50 to-slate-900/50 overflow-hidden">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag className="w-20 h-20 text-slate-700" />
                  </div>
                )}

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>

                {/* Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onProductClick(product);
                    }}
                    className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-6 py-3 rounded-full font-semibold shadow-xl hover:bg-white/20 active:scale-95"
                  >
                    <Eye className="w-5 h-5" />
                    <span className="tracking-wide">Quick View</span>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-bold text-slate-200 mb-3 line-clamp-2 group-hover:text-indigo-400 transition-colors">
                  {product.name}
                </h3>

                {/* AI Feedback - Collapsible Badge */}
                {product.aiFeedback && (
                  <div className="mb-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleAI(product._id);
                      }}
                      className="w-full flex items-center justify-between p-2.5 bg-indigo-500/5 rounded-xl border border-indigo-500/10 hover:border-indigo-500/30 hover:bg-indigo-500/10 transition-all duration-300 group/ai"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                          <Sparkles className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">AI Insight</span>
                      </div>
                      <ArrowRight className={`w-3.5 h-3.5 text-indigo-400/70 transition-transform duration-300 ${expandedAI[product._id] ? 'rotate-90' : ''}`} />
                    </button>
                    {expandedAI[product._id] && (
                      <div className="mt-2 p-3 bg-slate-800/50 rounded-xl border border-indigo-500/10 text-xs text-slate-300 leading-relaxed animate-fadeIn">
                        {product.aiFeedback}
                      </div>
                    )}
                  </div>
                )}

                <p className="text-slate-500 text-sm mb-5 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {renderStars(product.averageRating || 0)}
                  </div>
                  <span className="text-sm font-bold text-slate-300 ml-1">
                    {product.averageRating || '0.0'}
                  </span>
                  <span className="text-xs text-slate-600 font-medium">
                    ({product.totalReviews || 0} reviews)
                  </span>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Price</span>
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">
                      ${product.price?.toFixed(2) || '0.00'}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/20 group-hover:text-indigo-400 text-slate-500 transition-all duration-300">
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;

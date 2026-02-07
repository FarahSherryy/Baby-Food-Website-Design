import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { LogOut, Eye, CheckCircle, Truck, Package } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface OrderWithItems {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  total_price: number;
  status: string;
  created_at: string;
  order_items: Array<{
    id: number;
    product_id: number;
    quantity: number;
    price_at_purchase: number;
  }>;
}

export function AdminDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<OrderWithItems | null>(null);

  useEffect(() => {
    checkAuth();
    fetchOrders();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);

      // Fetch all orders
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (ordersError) throw ordersError;

      // Fetch all order items
      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select('*');

      if (itemsError) throw itemsError;

      // Combine orders with items
      const ordersWithItems = (ordersData || []).map((order) => ({
        ...order,
        order_items: (itemsData || []).filter(
          (item) => item.order_id === order.id
        ),
      }));

      setOrders(ordersWithItems);
      setError(null);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;

      // Update local state
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );

      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update order status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'paid':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Package className="size-4" />;
      case 'paid':
        return <CheckCircle className="size-4" />;
      case 'shipped':
        return <Truck className="size-4" />;
      case 'delivered':
        return <CheckCircle className="size-4" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center h-screen">
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src="/images/teeny logo.png"
              alt="Teeny Logo"
              className="h-10 w-auto"
            />
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-red-300 text-red-600 hover:bg-red-50"
          >
            <LogOut className="size-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Orders List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  Orders ({orders.length})
                </h2>
              </div>

              {orders.length === 0 ? (
                <div className="p-6 text-center text-gray-600">
                  <p>No orders yet</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-6 hover:bg-gray-50 cursor-pointer transition"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-gray-900">
                            Order #{order.id}
                          </p>
                          <p className="text-sm text-gray-600">
                            {order.customer_name}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">
                            ${order.total_price.toFixed(2)}
                          </p>
                          <div
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(
                              order.status
                            )}`}
                          >
                            {getStatusIcon(order.status)}
                            {order.status.charAt(0).toUpperCase() +
                              order.status.slice(1)}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(order.created_at).toLocaleDateString()} at{' '}
                        {new Date(order.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Order Details */}
          <div>
            {selectedOrder ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Order Details
                </h3>

                {/* Customer Info */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Customer Name</p>
                  <p className="font-semibold text-gray-900">
                    {selectedOrder.customer_name}
                  </p>

                  <p className="text-sm text-gray-600 mt-4 mb-2">Email</p>
                  <p className="font-semibold text-gray-900 break-all">
                    {selectedOrder.customer_email}
                  </p>

                  <p className="text-sm text-gray-600 mt-4 mb-2">Phone</p>
                  <p className="font-semibold text-gray-900">
                    {selectedOrder.customer_phone}
                  </p>

                  <p className="text-sm text-gray-600 mt-4 mb-2">Address</p>
                  <p className="font-semibold text-gray-900 text-sm">
                    {selectedOrder.customer_address}
                  </p>
                </div>

                {/* Order Items */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-900 mb-3">
                    Items ({selectedOrder.order_items.length})
                  </p>
                  <div className="space-y-2">
                    {selectedOrder.order_items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm text-gray-600"
                      >
                        <span>
                          Product #{item.product_id} x {item.quantity}
                        </span>
                        <span>
                          ${(item.price_at_purchase * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-gray-900">
                      ${selectedOrder.total_price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Status Update */}
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-3">
                    Update Status
                  </p>
                  <div className="space-y-2">
                    {['pending', 'paid', 'shipped', 'delivered'].map(
                      (status) => (
                        <Button
                          key={status}
                          onClick={() =>
                            handleStatusChange(selectedOrder.id, status)
                          }
                          variant={
                            selectedOrder.status === status
                              ? 'default'
                              : 'outline'
                          }
                          className={`w-full ${
                            selectedOrder.status === status
                              ? 'bg-orange-500 hover:bg-orange-600'
                              : ''
                          }`}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Button>
                      )
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center text-gray-600">
                <Eye className="size-8 mx-auto mb-2 opacity-50" />
                <p>Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
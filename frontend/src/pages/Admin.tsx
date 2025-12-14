import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { FiPlus, FiPackage, FiDollarSign, FiAlertCircle } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';
import { useSweets, useCreateSweet } from '../hooks/useSweets';
import { CreateSweetData, Sweet, UpdateSweetData } from '../types';
import { AdminSweetTable, SweetFormModal, Button, PageLoader } from '../components';

export const Admin = () => {
  const { isAdmin } = useAuthStore();
  const [page, setPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const { data, isLoading } = useSweets({ page, limit: 50 });
  const createMutation = useCreateSweet();

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleCreateSweet = async (sweetData: CreateSweetData | UpdateSweetData) => {
    await createMutation.mutateAsync(sweetData as CreateSweetData);
    setShowCreateModal(false);
  };

  if (isLoading) {
    return <PageLoader />;
  }

  const sweets: Sweet[] = data?.sweets || [];
  const totalSweets = data?.pagination.total || 0;
  const outOfStockCount = sweets.filter((s: Sweet) => s.quantity === 0).length;
  const lowStockCount = sweets.filter((s: Sweet) => s.quantity > 0 && s.quantity < 10).length;
  const totalValue = sweets.reduce((acc: number, s: Sweet) => acc + s.price * s.quantity, 0);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">
            Admin <span className="text-gradient">Panel</span>
          </h1>
          <p className="text-gray-600">Manage your sweet inventory</p>
        </div>

        <Button
          onClick={() => setShowCreateModal(true)}
          leftIcon={<FiPlus className="w-5 h-5" />}
          className="mt-4 md:mt-0"
        >
          Add New Sweet
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <FiPackage className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Sweets</p>
              <p className="text-2xl font-bold text-gray-800">{totalSweets}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <FiDollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Inventory Value</p>
              <p className="text-2xl font-bold text-gray-800">${totalValue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <FiAlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Low Stock</p>
              <p className="text-2xl font-bold text-gray-800">{lowStockCount}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <FiAlertCircle className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Out of Stock</p>
              <p className="text-2xl font-bold text-gray-800">{outOfStockCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sweets Table */}
      <AdminSweetTable sweets={sweets} />

      {/* Create Modal */}
      <SweetFormModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateSweet}
        isLoading={createMutation.isPending}
      />
    </div>
  );
};

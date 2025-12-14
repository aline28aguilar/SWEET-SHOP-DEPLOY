import { useState } from 'react';
import { FiEdit2, FiTrash2, FiPackage } from 'react-icons/fi';
import { Sweet, CreateSweetData, UpdateSweetData } from '../../types';
import { CategoryBadge, Button } from '../ui';
import { useDeleteSweet, useUpdateSweet, useRestockSweet } from '../../hooks/useSweets';
import { SweetFormModal } from './SweetFormModal';
import { RestockModal } from './RestockModal';

interface AdminSweetTableProps {
  sweets: Sweet[];
}

export const AdminSweetTable = ({ sweets }: AdminSweetTableProps) => {
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [restockingSweet, setRestockingSweet] = useState<Sweet | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const deleteMutation = useDeleteSweet();
  const updateMutation = useUpdateSweet();
  const restockMutation = useRestockSweet();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      setDeletingId(id);
      try {
        await deleteMutation.mutateAsync(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleUpdate = async (data: CreateSweetData | UpdateSweetData) => {
    if (editingSweet) {
      await updateMutation.mutateAsync({ id: editingSweet.id, data });
      setEditingSweet(null);
    }
  };

  const handleRestock = async (quantity: number) => {
    if (restockingSweet) {
      await restockMutation.mutateAsync({ id: restockingSweet.id, quantity });
      setRestockingSweet(null);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Sweet
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Category
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Price
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Stock
                </th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sweets.map((sweet) => (
                <tr key={sweet.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-800">{sweet.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <CategoryBadge category={sweet.category} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-purple-600">
                      ₹{sweet.price.toFixed(0)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-medium ${
                        sweet.quantity === 0
                          ? 'text-red-500'
                          : sweet.quantity < 10
                          ? 'text-yellow-600'
                          : 'text-green-600'
                      }`}
                    >
                      {sweet.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => setRestockingSweet(sweet)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Restock"
                      >
                        <FiPackage className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingSweet(sweet)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sweet.id)}
                        disabled={deletingId === sweet.id}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sweets.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl block mb-2">🍬</span>
            <p className="text-gray-500">No sweets found. Add your first sweet!</p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <SweetFormModal
        isOpen={!!editingSweet}
        onClose={() => setEditingSweet(null)}
        onSubmit={handleUpdate}
        sweet={editingSweet}
        isLoading={updateMutation.isPending}
      />

      {/* Restock Modal */}
      <RestockModal
        isOpen={!!restockingSweet}
        onClose={() => setRestockingSweet(null)}
        onSubmit={handleRestock}
        sweet={restockingSweet}
        isLoading={restockMutation.isPending}
      />
    </>
  );
};

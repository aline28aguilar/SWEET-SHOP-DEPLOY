import { useState } from 'react';
import { Sweet } from '../../types';
import { Modal, Button, Input } from '../ui';

interface RestockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (quantity: number) => void;
  sweet: Sweet | null;
  isLoading?: boolean;
}

export const RestockModal = ({
  isOpen,
  onClose,
  onSubmit,
  sweet,
  isLoading = false,
}: RestockModalProps) => {
  const [quantity, setQuantity] = useState(10);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0) {
      setError('Quantity must be greater than 0');
      return;
    }
    onSubmit(quantity);
    setQuantity(10);
    setError('');
  };

  const handleClose = () => {
    setQuantity(10);
    setError('');
    onClose();
  };

  if (!sweet) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Restock Sweet" size="sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="text-center py-4">
          <span className="text-4xl mb-2 block">📦</span>
          <h4 className="font-semibold text-gray-800">{sweet.name}</h4>
          <p className="text-sm text-gray-500">Current stock: {sweet.quantity}</p>
        </div>

        <Input
          type="number"
          label="Quantity to Add"
          value={quantity}
          onChange={(e) => {
            setQuantity(parseInt(e.target.value) || 0);
            setError('');
          }}
          error={error}
          min={1}
          placeholder="Enter quantity"
        />

        <div className="bg-purple-50 rounded-lg p-3 text-sm text-purple-700">
          <strong>New stock:</strong> {sweet.quantity + quantity} items
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="success" isLoading={isLoading}>
            Restock
          </Button>
        </div>
      </form>
    </Modal>
  );
};

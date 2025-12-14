import { useState, useEffect } from 'react';
import { Category, Sweet, CreateSweetData, UpdateSweetData } from '../../types';
import { Modal, Button, Input, Select } from '../ui';

interface SweetFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSweetData | UpdateSweetData) => void;
  sweet?: Sweet | null;
  isLoading?: boolean;
}

const categoryOptions = [
  { value: 'CHOCOLATE', label: '🍫 Chocolate' },
  { value: 'CANDY', label: '🍬 Candy' },
  { value: 'CAKE', label: '🎂 Cake' },
  { value: 'COOKIE', label: '🍪 Cookie' },
  { value: 'ICE_CREAM', label: '🍦 Ice Cream' },
  { value: 'PASTRY', label: '🥐 Pastry' },
  { value: 'OTHER', label: '🍭 Other' },
];

export const SweetFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  sweet,
  isLoading = false,
}: SweetFormModalProps) => {
  const [formData, setFormData] = useState<CreateSweetData>({
    name: '',
    category: 'CHOCOLATE',
    price: 0,
    quantity: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEditMode = !!sweet;

  useEffect(() => {
    if (sweet) {
      setFormData({
        name: sweet.name,
        category: sweet.category,
        price: sweet.price,
        quantity: sweet.quantity,
      });
    } else {
      setFormData({
        name: '',
        category: 'CHOCOLATE',
        price: 0,
        quantity: 0,
      });
    }
    setErrors({});
  }, [sweet, isOpen]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (formData.quantity < 0) {
      newErrors.quantity = 'Quantity cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof CreateSweetData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Sweet' : 'Add New Sweet'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={errors.name}
          placeholder="Enter sweet name"
        />

        <Select
          label="Category"
          options={categoryOptions}
          value={formData.category}
          onChange={(e) => handleChange('category', e.target.value as Category)}
        />

        <Input
          type="number"
          label="Price ($)"
          value={formData.price}
          onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
          error={errors.price}
          min={0}
          step={0.01}
          placeholder="0.00"
        />

        <Input
          type="number"
          label="Quantity"
          value={formData.quantity}
          onChange={(e) => handleChange('quantity', parseInt(e.target.value) || 0)}
          error={errors.quantity}
          min={0}
          placeholder="0"
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {isEditMode ? 'Save Changes' : 'Create Sweet'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

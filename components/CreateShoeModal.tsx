import React, { useState, FormEvent, useEffect, ChangeEvent } from 'react';
import { Shoe, ShoeCategory, shoeCategories } from '../types';
import Modal from './Modal';
import Button from './Button';

interface CreateShoeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddShoe: (shoe: Omit<Shoe, 'id'>) => void;
}

const CreateShoeModal: React.FC<CreateShoeModalProps> = ({ isOpen, onClose, onAddShoe }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ShoeCategory>('Sneakers');
  const [available, setAvailable] = useState(true);
  const [sizes, setSizes] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState('');

  const resetForm = () => {
    setName('');
    setPrice('');
    setCategory('Sneakers');
    setAvailable(true);
    setSizes('');
    setImage(null);
    setImagePreview(null);
    setError('');
  };

  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const priceNum = parseFloat(price);
    if (!name || isNaN(priceNum) || priceNum <= 0) {
      setError('Please fill in a valid name and price.');
      return;
    }

    if (!image) {
        setError('Please upload an image for the shoe.');
        return;
    }

    const sizesArray = sizes.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (sizesArray.length === 0) {
        setError('Please enter at least one valid, comma-separated size.');
        return;
    }

    const imageBase64 = await fileToBase64(image);

    onAddShoe({
      name,
      price: priceNum,
      category,
      available,
      sizes: sizesArray,
      image: imageBase64,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Shoe">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Shoe Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            step="0.01"
            min="0"
          />
        </div>
        <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Shoe Image</label>
            <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900/50 dark:file:text-indigo-300 file:text-indigo-700 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-900/70"
            />
        </div>
        {imagePreview && (
            <div className="mt-2">
                <img src={imagePreview} alt="Shoe preview" className="w-24 h-24 object-cover rounded-md" />
            </div>
        )}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ShoeCategory)}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          >
            {shoeCategories.map(cat => <option key={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sizes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Sizes (comma-separated)</label>
          <input
            type="text"
            id="sizes"
            value={sizes}
            onChange={(e) => setSizes(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., 8, 9, 10, 11"
          />
        </div>
        <div className="flex items-center">
          <input
            id="available"
            type="checkbox"
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 rounded"
          />
          <label htmlFor="available" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">Available</label>
        </div>
        
        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Shoe</Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateShoeModal;
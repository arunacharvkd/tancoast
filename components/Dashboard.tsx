import React, { useState } from 'react';
import { Shoe } from '../types';
import ShoeTable from './ShoeTable';
import CreateShoeModal from './CreateShoeModal';
import Button from './Button';
import { PlusIcon } from './icons/PlusIcon';

interface DashboardProps {
  onLogout: () => void;
}

const initialShoes: Shoe[] = [
  { id: 1, name: 'Coast Runner', price: 120, category: 'Sneakers', available: true, sizes: [8, 9, 10, 11], image: 'https://placehold.co/100x100/F4D03F/333333?text=Coast+Runner' },
  { id: 2, name: 'Dune Walker', price: 180, category: 'Boots', available: true, sizes: [9, 10, 11, 12], image: 'https://placehold.co/100x100/8E44AD/FFFFFF?text=Dune+Walker' },
  { id: 3, name: 'Beachcomber', price: 75, category: 'Sandals', available: false, sizes: [7, 8, 9], image: 'https://placehold.co/100x100/3498DB/FFFFFF?text=Beachcomber' },
  { id: 4, name: 'Cityscape Loafer', price: 220, category: 'Formal', available: true, sizes: [8, 9, 10], image: 'https://placehold.co/100x100/17202A/FFFFFF?text=Cityscape' },
  { id: 5, name: 'High Tide High-Top', price: 150, category: 'Sneakers', available: false, sizes: [10, 11], image: 'https://placehold.co/100x100/E74C3C/FFFFFF?text=High+Tide' },
  { id: 6, name: 'Marina Slip-On', price: 95, category: 'Sandals', available: true, sizes: [8, 9, 10, 11, 12], image: 'https://placehold.co/100x100/1ABC9C/FFFFFF?text=Marina' },
];

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [shoes, setShoes] = useState<Shoe[]>(initialShoes);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddShoe = (newShoe: Omit<Shoe, 'id'>) => {
    setShoes(prevShoes => [
      ...prevShoes,
      { ...newShoe, id: Date.now() }
    ]);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            TanCoast Dashboard
          </h1>
          <Button onClick={onLogout} variant="secondary">Logout</Button>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-end mb-4">
                <Button onClick={() => setIsModalOpen(true)}>
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Create New Shoe
                </Button>
            </div>
            <ShoeTable shoes={shoes} />
          </div>
        </div>
      </main>
      <CreateShoeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddShoe={handleAddShoe}
      />
    </div>
  );
};

export default Dashboard;
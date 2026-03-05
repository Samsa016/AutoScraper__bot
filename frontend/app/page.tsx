'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../src/api/axios';
import { useAuthStore } from '../src/store/useAuthStore';

interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  color: string;
  link: string;
}

export default function HomePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { token, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchCars = async () => {
      try {
        const response = await apiClient.get('/cars');
        setCars(response.data);
      } catch (error) {
        console.error('Ошибка загрузки машин', error);
        logout();
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [token, router, logout]);

  if (loading) return <div className="p-10 text-center text-gray-800">Загрузка данных...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">База автомобилей</h1>
          <button 
            onClick={() => { logout(); router.push('/login'); }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            Выйти
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Марка</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Модель</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Год</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Цена (¥)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Цвет</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Ссылка</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cars.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{car.brand}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{car.model}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{car.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{car.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{car.color}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:underline">
                    <a href={car.link} target="_blank" rel="noopener noreferrer">Смотреть</a>
                  </td>
                </tr>
              ))}
              {cars.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">Машин пока нет. Запустите парсер.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { User } from '../types';

interface UserTableProps {
  users: User[];
  isLoading: boolean;
  page: number;
  usersPerPage: number;
}

const SkeletonRow: React.FC = () => (
  <tr className="bg-gray-800 animate-pulse">
    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400"><div className="h-4 bg-gray-700 rounded w-10"></div></td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400"><div className="h-4 bg-gray-700 rounded w-24"></div></td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400"><div className="h-4 bg-gray-700 rounded w-32"></div></td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400"><div className="h-4 bg-gray-700 rounded w-20"></div></td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400"><div className="h-4 bg-gray-700 rounded w-16"></div></td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400"><div className="h-4 bg-gray-700 rounded w-16"></div></td>
  </tr>
);

const UserTable: React.FC<UserTableProps> = ({ users, isLoading, page, usersPerPage }) => {
  const startIndex = (page - 1) * usersPerPage;

  return (
    <div className="overflow-x-auto rounded-lg shadow-lg">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Ism</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Familya</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Pasport</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Karta (oxirgi 4)</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">SMS Kod</th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-700">
          {isLoading ? (
            Array.from({ length: 10 }).map((_, i) => <SkeletonRow key={i} />)
          ) : users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user.id} className="hover:bg-gray-800 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400">{startIndex + index + 1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{user.firstName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{user.lastName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 font-mono">{user.passport}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 font-mono">{user.cardNumberLast4}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 font-mono">{user.smsCode}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center py-10 text-gray-400">
                Ma'lumot topilmadi.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

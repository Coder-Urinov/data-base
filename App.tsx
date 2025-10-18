import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { User } from './types';
import UserTable from './components/UserTable';
import Pagination from './components/Pagination';
import SearchInput from './components/SearchInput';

const TOTAL_USERS = 100000;
const USERS_PER_PAGE = 25;
const MOCK_API_URL = 'https://api.example.com/data/100k-users';

const FIRST_NAMES = [
    'Aziz', 'Botir', 'Dilshod', 'Elyor', 'Farrux', 'Guli', 'Hilola', 'Iroda', 'Jasur', 'Kamola',
    'Alisher', 'Anvar', 'Asadbek', 'Bahodir', 'Bekzod', 'Bobur', 'Davron', 'Diyorbek', 'Doniyor', 'Eldor',
    'Erkin', 'Farhod', 'Firdavs', 'Hayot', 'Ibrohim', 'Ilhom', 'Islom', 'Jahongir', 'Jamshid', 'Javohir',
    'Mansur', 'Mirjalol', 'Muhammadali', 'Nodirbek', 'Nuriddin', 'Odil', 'Otabek', 'Oybek', 'Qahramon', 'Ravshan',
    'Rustam', 'Sardor', 'Shavkat', 'Sherzod', 'Suhrob', 'Temur', 'Ulugbek', 'Umid', 'Zafar',
    'Aziza', 'Barno', 'Dildora', 'Dinara', 'Feruza', 'Fotima', 'Gozal', 'Gulnora', 'Laylo', 'Madina',
    'Malika', 'Mohira', 'Munisa', 'Nargiza', 'Nasiba', 'Nigora', 'Nilufar', 'Nodira', 'Nozima', 'Oydin',
    'Rayhon', 'Sevara', 'Shahnoza', 'Shirin', 'Umida', 'Xurshida', 'Yulduz', 'Zebo', 'Zilola', 'Zuhra'
];
const LAST_NAMES = [
    'Abdullayev', 'Karimov', 'Nazarov', 'Oripov', 'Qosimov', 'Rashidov', 'Sultonov', 'Tursunov', 'Usmonov', 'Vohidov',
    'Ahmedov', 'Aliyev', 'Azimov', 'Davlatov', 'Ergashev', 'Ganiyev', 'Hakimov', 'Ibragimov', 'Ismoilov', 'Jorayev',
    'Komilov', 'Mahmudov', 'Majidov', 'Meliyev', 'Mominov', 'Norboyev', 'Polatov', 'Qodirov', 'Rahmatov', 'Saidov',
    'Sharipov', 'Tojiboyev', 'Umarov', 'Xolmatov', 'Yoldoshev', 'Zokirov', 'Abduqodirov', 'Boymirov', 'Eshonov', 'Fozilov'
];

const PASSPORT_SERIES_CHARS = 'ABDEFGHIJKLMNOPQRSTUVXYZ';

const generateUsers = (count: number): User[] => {
  const users: User[] = [];
  for (let i = 1; i <= count; i++) {
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)] + (Math.random() < 0.5 ? 'a' : '');
    
    const char1 = PASSPORT_SERIES_CHARS.charAt(Math.floor(Math.random() * PASSPORT_SERIES_CHARS.length));
    const char2 = PASSPORT_SERIES_CHARS.charAt(Math.floor(Math.random() * PASSPORT_SERIES_CHARS.length));
    const passportSeries = `${char1}${char2}`;

    const passportNumber = Math.floor(1000000 + Math.random() * 9000000).toString();
    users.push({
      id: i,
      firstName,
      lastName,
      passport: `${passportSeries}${passportNumber}`,
      cardNumberLast4: Math.floor(1000 + Math.random() * 9000).toString(),
      smsCode: Math.floor(100000 + Math.random() * 900000).toString(),
    });
  }
  return users;
};

// Simulates fetching data from an API.
const mockFetchUsers = (): Promise<User[]> => {
    console.log(`Simulating fetch from ${MOCK_API_URL}...`);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate a potential API error (10% chance)
        if (Math.random() < 0.1) {
          reject(new Error("API'dan ma'lumotlarni yuklab bo'lmadi. Iltimos, keyinroq qayta urinib ko'ring."));
        } else {
          console.log("Soxta foydalanuvchi ma'lumotlari generatsiya qilinmoqda...");
          const users = generateUsers(TOTAL_USERS);
          console.log("Ma'lumotlar generatsiyasi tugallandi.");
          resolve(users);
        }
      }, 1500); // Simulate 1.5 second network delay
    });
  };

const App: React.FC = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const users = await mockFetchUsers();
        setAllUsers(users);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ma'lumotlarni yuklashda noma'lum xatolik yuz berdi.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!searchTerm) {
      return allUsers;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return allUsers.filter(user =>
      user.firstName.toLowerCase().includes(lowercasedFilter) ||
      user.lastName.toLowerCase().includes(lowercasedFilter) ||
      user.passport.toLowerCase().includes(lowercasedFilter)
    );
  }, [searchTerm, allUsers]);

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);

  const currentUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;
    const endIndex = startIndex + USERS_PER_PAGE;
    return filteredUsers.slice(startIndex, endIndex);
  }, [currentPage, filteredUsers]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); 
  };
  
  const handlePageChange = useCallback((page: number) => {
      if (page > 0 && page <= totalPages) {
          setCurrentPage(page);
      }
  }, [totalPages]);

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Foydalanuvchilar Bazasi</h1>
          <p className="mt-2 text-lg text-gray-400">
            Jami <span className="font-semibold text-blue-400">{TOTAL_USERS.toLocaleString('uz-UZ')}</span> ta soxta foydalanuvchi ma'lumotlari.
          </p>
        </header>
        
        <main>
          <div className="mb-6">
              <SearchInput 
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Ism, familya yoki pasport bo'yicha qidirish..."
              />
          </div>
          
          {error && (
            <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">Xatolik!</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}

          <div className="bg-gray-800 rounded-lg shadow-xl">
            <UserTable 
                users={currentUsers} 
                isLoading={isLoading}
                page={currentPage}
                usersPerPage={USERS_PER_PAGE}
            />
            {!isLoading && !error && totalPages > 1 && (
                <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
          </div>
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Ma'lumotlar bazasi interfeysi. Barcha ma'lumotlar tasodifiy yaratilgan.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

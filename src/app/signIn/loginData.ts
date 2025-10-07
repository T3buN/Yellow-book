export interface LoginUser {
  id: string;
  username: string;
  password: string;
  userType: 'admin' | 'user';
  name: string;
  phone: string;
  email?: string;
}

export const staticLoginData: LoginUser[] = [
  {
    id: 'user1',
    username: 'user1',
    password: '123456',
    userType: 'user',
    name: 'Бат',
    phone: '+976 99123456',
    email: 'bat@example.com'
  },
  {
    id: 'user2',
    username: 'user2', 
    password: '123456',
    userType: 'user',
    name: 'Болд',
    phone: '+976 99234567',
    email: 'bold@example.com'
  },
  // Admins
  {
    id: 'admin1',
    username: 'admin1',
    password: 'admin123',
    userType: 'admin',
    name: 'Админ Дорж',
    phone: '+976 99345678',
    email: 'admin1@example.com'
  },
  {
    id: 'admin2',
    username: 'admin2',
    password: 'admin123', 
    userType: 'admin',
    name: 'Админ Өлзий',
    phone: '+976 99456789',
    email: 'admin2@example.com'
  }
];

export const validateLogin = (username: string, password: string, userType: 'admin' | 'user'): LoginUser | null => {
  const user = staticLoginData.find(
    u => u.username === username && 
        u.password === password && 
        u.userType === userType
  );
  return user || null;
};

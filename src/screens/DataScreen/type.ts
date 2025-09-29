export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  city: string;
  country: string;
  isActive: boolean;
};

export const users: User[] = [
  {
    id: 1,
    name: 'Amit Sharma',
    email: 'amit.sharma@example.com',
    phone: '+91 9876543210',
    age: 24,
    gender: 'Male',
    city: 'Mumbai',
    country: 'India',
    isActive: true,
  },
  {
    id: 2,
    name: 'Priya Verma',
    email: 'priya.verma@example.com',
    phone: '+91 9123456789',
    age: 22,
    gender: 'Female',
    city: 'Delhi',
    country: 'India',
    isActive: false,
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    email: 'rahul.mehta@example.com',
    phone: '+91 9988776655',
    age: 26,
    gender: 'Male',
    city: 'Bangalore',
    country: 'India',
    isActive: true,
  },
  {
    id: 4,
    name: 'Sneha Kapoor',
    email: 'sneha.kapoor@example.com',
    phone: '+91 9011223344',
    age: 23,
    gender: 'Female',
    city: 'Hyderabad',
    country: 'India',
    isActive: true,
  },
  {
    id: 5,
    name: 'Arjun Patel',
    email: 'arjun.patel@example.com',
    phone: '+91 9765432109',
    age: 25,
    gender: 'Male',
    city: 'Ahmedabad',
    country: 'India',
    isActive: false,
  },
];

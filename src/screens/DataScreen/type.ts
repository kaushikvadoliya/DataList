export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export const users: User[] = [
  {
    id: 1,
    name: 'Amit Sharma',
    email: 'amit.sharma@example.com',
    phone: '+91 9876543210',
  },
  {
    id: 2,
    name: 'Priya Verma',
    email: 'priya.verma@example.com',
    phone: '+91 9123456789',
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    email: 'rahul.mehta@example.com',
    phone: '+91 9988776655',
  },
  {
    id: 4,
    name: 'Sneha Kapoor',
    email: 'sneha.kapoor@example.com',
    phone: '+91 9011223344',
  },
  {
    id: 5,
    name: 'Arjun Patel',
    email: 'arjun.patel@example.com',
    phone: '+91 9765432109',
  },
];

export type Movie = {
  title: string;
  year: number;
  director: string;
  duration: string;
  genres: string[];
  rating: number;
};

export const movies: Movie[] = [
  {
    title: 'Forrest Gump',
    year: 1994,
    director: 'Robert Zemeckis',
    duration: '2h 22min',
    genres: ['Drama', 'Romance'],
    rating: 8.8,
  },
  {
    title: 'Inception',
    year: 2010,
    director: 'Christopher Nolan',
    duration: '2h 28min',
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    rating: 8.8,
  },
  {
    title: 'Fight Club',
    year: 1999,
    director: 'David Fincher',
    duration: '2h 19min',
    genres: ['Drama'],
    rating: 8.8,
  },
  {
    title: 'The Matrix',
    year: 1999,
    director: 'Lana Wachowski, Lilly Wachowski',
    duration: '2h 16min',
    genres: ['Action', 'Sci-Fi'],
    rating: 8.7,
  },
  {
    title: 'Goodfellas',
    year: 1990,
    director: 'Martin Scorsese',
    duration: '2h 26min',
    genres: ['Biography', 'Crime', 'Drama'],
    rating: 8.7,
  },
  {
    title: 'Parasite',
    year: 2019,
    director: 'Bong Joon Ho',
    duration: '2h 12min',
    genres: ['Comedy', 'Drama', 'Thriller'],
    rating: 8.5,
  },
];

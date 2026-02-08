import { User, Listing, Bid } from './types.js';

export const users: User[] = [
  { id: '1', name: 'Josh' },
  { id: '2', name: 'Ryan' },
];

export const listings: Listing[] = [
  {
    id: '1',
    title: 'Coffee Machine',
    price: 500,
    sellerId: '1',
  },
  {
    id: '2',
    title: 'Surf Board',
    price: 95,
    sellerId: '2',
  },
];

export const bids: Bid[] = [
  {
    id: '1',
    amount: 520,
    bidderId: '2',
    listingId: '1',
  },
  {
    id: '2',
    amount: 540,
    bidderId: '1',
    listingId: '1',
  },
];

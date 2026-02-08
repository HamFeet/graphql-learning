import { users, listings } from '../data.js';
import { User, Listing } from '../types.js';

export const queryResolvers = {
  users: (): User[] => users,
  listings: (): Listing[] => listings,
};

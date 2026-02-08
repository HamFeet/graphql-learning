import { users, listings } from '../data.js';
import { Bid, User, Listing } from '../types.js';

export const bidResolvers = {
  bidder: (bid: Bid): User => {
    const bidder = users.find((user) => user.id === bid.bidderId);
    if (!bidder) throw new Error('Bidder not found');
    return bidder;
  },

  listing: (bid: Bid): Listing => {
    const listing = listings.find((l) => l.id === bid.listingId);
    if (!listing) throw new Error('Listing not found');
    return listing;
  },
};

import { users, bids } from '../data.js';
import { Listing, User, Bid } from '../types.js';

export const listingResolvers = {
  seller: (listing: Listing): User => {
    const seller = users.find((user) => user.id === listing.sellerId);
    if (!seller) throw new Error('Seller not found');
    return seller;
  },

  bids: (listing: Listing): Bid[] => {
    return bids.filter((bid) => bid.listingId === listing.id);
  },
};

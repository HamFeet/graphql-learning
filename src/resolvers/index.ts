import { queryResolvers } from './query.js';
import { listingResolvers } from './listings.js';
import { bidResolvers } from './bid.js';

export const resolvers = {
  Query: queryResolvers,
  Listing: listingResolvers,
  Bid: bidResolvers,
};

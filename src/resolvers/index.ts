import { queryResolvers } from './query.js';
import { listingResolvers } from './listings.js';
import { bidResolvers } from './bid.js';
import { listingMutation } from './mutations/listings.js';

export const resolvers = {
  Query: queryResolvers,
  Listing: listingResolvers,
  Bid: bidResolvers,
  Mutation: listingMutation,
};

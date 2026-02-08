import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
  }

  type Listing {
    id: ID!
    title: String!
    price: Int!
    seller: User!
    bids: [Bid!]!
  }

  type Bid {
    id: ID!
    amount: Int!
    bidder: User!
    listing: Listing!
  }

  type Query {
    users: [User!]!
    listings: [Listing!]!
  }
`;

type User = {
    id: string;
    name: string;
}

type Listing = {
    id: string;
    title: string;
    price: number;
    sellerId: string;
}

type Bid = {
  id: string;
  amount: number;
  bidderId: string;
  listingId: string;
};

const users: User[] = [
    {id: '1', name: 'Josh'},
    {id: '2', name: 'Ryan'},
];

const listings: Listing[] = [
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

const bids: Bid[] = [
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
  {
    id: '1',
    amount: 100,
    bidderId: '1',
    listingId: '2',
  },
];

const resolvers = {
  Query: {
    users: (): User[] => users,
    listings: (): Listing[] => listings,
  },

  Listing: {
    seller: (listing: Listing): User => {
      const seller = users.find((user) => user.id === listing.sellerId);
      if (!seller) throw new Error('Seller not found');
      return seller;
    },

    bids: (listing: Listing): Bid[] => {
      return bids.filter(bid => bid.listingId === listing.id);
    },
  },

  Bid: {
    bidder: (bid: Bid): User => {
      const bidder = users.find(user => user.id === bid.bidderId);
      if (!bidder) throw new Error('Bidder not found');
      return bidder;
    },

    listing: (bid: Bid): Listing => {
      const listing = listings.find(listing => listing.id === bid.listingId);
      if (!listing) throw new Error('Listing not found');
      return listing;
    },
  },
};




const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server);

console.log(`🚀 Server ready at ${url}`);

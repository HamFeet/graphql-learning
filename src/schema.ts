export const typeDefs = `#graphql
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

  type Mutation {
    createListing(
      title: String!
      price: Int!
      sellerId: ID!
    ): Listing!
  }
`;
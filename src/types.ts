export type User = {
  id: string;
  name: string;
};

export type Listing = {
  id: string;
  title: string;
  price: number;
  sellerId: string;
};

export type Bid = {
  id: string;
  amount: number;
  bidderId: string;
  listingId: string;
};

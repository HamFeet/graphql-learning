import { users, listings } from '../../data.js'

export const listingMutation = {
  createListing: (_: unknown, { title, price, sellerId }: any) => {

    const newListing = {
      id: String(listings.length + 1),
      title,
      price,
      sellerId,   
      bids: [],  
    }

    listings.push(newListing)

    return newListing
  },
}

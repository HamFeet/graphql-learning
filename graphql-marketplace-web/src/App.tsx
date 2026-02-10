import { gql } from '@apollo/client'
import { useQuery } from '@apollo/client/react'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type GetListingsResult = {
  listings: {
    id: string
    title: string
    price: number
    seller: {
      name: string
    }
    bids: {
      amount: number
      bidder: {
        name: string
      }
    }[]
  }[]
}


const GET_LISTINGS = gql`
  query GetListings {
    listings {
      id
      title
      price
      seller {
        name
      }
      bids {
        amount
        bidder {
          name
        }
      }
    }
  }
`

export default function App() {
  const { data, loading, error } = useQuery<GetListingsResult>(GET_LISTINGS)


  if (loading) {
    return <div className="p-6">Loading listings…</div>
  }

  if (error) {
    return <div className="p-6 text-red-600">{error.message}</div>
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      {data.listings.map((listing: any) => (
        <Card key={listing.id}>
          <CardHeader>
            <CardTitle>{listing.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Seller: {listing.seller.name}
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            <p className="font-medium">Price: ${listing.price}</p>

            <div className="flex gap-2 flex-wrap">
              {listing.bids.length === 0 && (
                <span className="text-sm text-muted-foreground">
                  No bids yet
                </span>
              )}

              {listing.bids.map((bid: any, index: number) => (
                <Badge key={index} variant="secondary">
                  ${bid.amount} by {bid.bidder.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

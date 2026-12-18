
const { buildSchema } = require("graphql");

const schema = buildSchema(`
  type Booking {
    id: ID!
    booking_number: String!
    customer_name: String!
    origin: String!
    destination: String!
    booking_date: String!
    status: String!
    total_amount: Float!
    created_at: String!
  }

  type Query {
    bookings: [Booking!]!
    booking(id: ID!): Booking
  }

  type Mutation {
    createBooking(
      booking_number: String!
      customer_name: String!
      origin: String!
      destination: String!
      booking_date: String!
      status: String!
      total_amount: Float!
    ): Booking

    updateBookingStatus(
      id: ID!
      status: String!
    ): Booking

    deleteBooking(id: ID!): Boolean!
  }
`);

module.exports = schema;

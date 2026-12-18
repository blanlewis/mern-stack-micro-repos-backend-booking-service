
const pool = require("../config/db");

const resolvers = {

  // GET ALL BOOKINGS
  bookings: async () => {
    const result = await pool.query(`
      SELECT
        id,
        booking_number,
        customer_name,
        origin,
        destination,
        TO_CHAR(booking_date, 'YYYY-MM-DD') AS booking_date,
        status,
        total_amount::FLOAT AS total_amount,
        created_at
      FROM bookings
      ORDER BY id ASC
    `);

    return result.rows;
  },

  // GET BOOKING BY ID
  booking: async ({ id }) => {
    const result = await pool.query(
      `
      SELECT
        id,
        booking_number,
        customer_name,
        origin,
        destination,
        TO_CHAR(booking_date, 'YYYY-MM-DD') AS booking_date,
        status,
        total_amount::FLOAT AS total_amount,
        created_at
      FROM bookings
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0] || null;
  },

  // CREATE BOOKING
  createBooking: async (args) => {
    const {
      booking_number,
      customer_name,
      origin,
      destination,
      booking_date,
      status,
      total_amount,
    } = args;

    const result = await pool.query(
      `
      INSERT INTO bookings (
        booking_number,
        customer_name,
        origin,
        destination,
        booking_date,
        status,
        total_amount
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING
        id,
        booking_number,
        customer_name,
        origin,
        destination,
        TO_CHAR(booking_date, 'YYYY-MM-DD') AS booking_date,
        status,
        total_amount::FLOAT AS total_amount,
        created_at
      `,
      [
        booking_number,
        customer_name,
        origin,
        destination,
        booking_date,
        status,
        total_amount,
      ]
    );

    return result.rows[0];
  },

  // UPDATE BOOKING STATUS
  updateBookingStatus: async ({ id, status }) => {
    const result = await pool.query(
      `
      UPDATE bookings
      SET status = $1
      WHERE id = $2
      RETURNING
        id,
        booking_number,
        customer_name,
        origin,
        destination,
        TO_CHAR(booking_date, 'YYYY-MM-DD') AS booking_date,
        status,
        total_amount::FLOAT AS total_amount,
        created_at
      `,
      [status, id]
    );

    return result.rows[0] || null;
  },

  // DELETE BOOKING
  deleteBooking: async ({ id }) => {
    const result = await pool.query(
      "DELETE FROM bookings WHERE id = $1 RETURNING id",
      [id]
    );

    return result.rowCount > 0;
  },

};

module.exports = resolvers;

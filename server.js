
const express = require("express");
const cors = require("cors");
const { createHandler } = require("graphql-http/lib/use/express");

const schema = require("./graphql/schema");
const resolvers = require("./graphql/resolvers");

require("dotenv").config();

const app = express();

app.use(cors());

app.use(
  "/graphql",
  createHandler({
    schema,
    rootValue: resolvers,
  })
);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Booking service running on port ${PORT}`);
  console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
});

import { DynamoDBClient, DescribeTableCommand } from "@aws-sdk/client-dynamodb";

// Requests sent before the YDRRequests table existed.
const PREVIOUS_YEARS_REQUESTS = 40545;
const REQUESTS_TABLE = "YDRRequests";
const CACHE_MS = 60 * 60 * 1000;

let cached = null;

// The total number of requests sent through the service, as the statistics
// page reports it. Server only. Remembered for an hour, so building the home
// page in every locale asks the database once.
// The same total, or null when it cannot be read (a build without database
// access, an outage). Pages use this, and leave the figure out on null.
export async function getTotalRequestsOrNull() {
  try {
    return await getTotalRequests();
  } catch (error) {
    return null;
  }
}

export async function getTotalRequests() {
  if (cached && Date.now() - cached.at < CACHE_MS) {
    return cached.total;
  }
  const client = new DynamoDBClient({
    region: process.env.REGION,
    credentials: {
      accessKeyId: process.env.ACCESS_KEY_ID,
      secretAccessKey: process.env.SECRET_ACCESS_KEY,
    },
  });
  const describe = await client.send(new DescribeTableCommand({ TableName: REQUESTS_TABLE }));
  const total = PREVIOUS_YEARS_REQUESTS + describe.Table.ItemCount;
  cached = { total, at: Date.now() };
  return total;
}

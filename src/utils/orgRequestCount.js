import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

const AGGREGATE_TABLE = "YDRAggregateRequests";

// Below this many requests a page shows no count: a small number at a small
// organization could point to the person who sent it.
export const MIN_REQUESTS_SHOWN = 6;

let documentClient = null;

function client() {
  if (!documentClient) {
    documentClient = DynamoDBDocumentClient.from(new DynamoDBClient({
      region: process.env.REGION,
      credentials: {
        accessKeyId: process.env.ACCESS_KEY_ID,
        secretAccessKey: process.env.SECRET_ACCESS_KEY,
      },
    }));
  }
  return documentClient;
}

// The number of requests ever sent to an organization through the service,
// from the aggregate table the request stream keeps. Server only. The counter
// started a few years after launch, so the number is a lower bound.
// Resolves to null when the count is too small to show; rejects when the
// database cannot be read.
export async function getOrgRequestCount(companyUrl) {
  const { Item } = await client().send(new GetCommand({
    TableName: AGGREGATE_TABLE,
    Key: { key: "alltime", companyUrl },
  }));
  const count = Item && Number(Item.requestCount);
  return Number.isFinite(count) && count >= MIN_REQUESTS_SHOWN ? count : null;
}

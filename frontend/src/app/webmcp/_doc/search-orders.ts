// ADDED: placeholder for the app's own `searchOrders`, which the WebMCP page calls but never defines.
const ORDERS = [
  { id: "A-1001", item: "Trail running shoes", status: "open" },
  { id: "A-1002", item: "Rain jacket", status: "shipped" },
  { id: "A-1003", item: "Water bottle", status: "delivered" },
  { id: "A-1004", item: "Headlamp", status: "open" },
] as const;

export async function searchOrders(status: "open" | "shipped" | "delivered") {
  return ORDERS.filter((o) => o.status === status);
}

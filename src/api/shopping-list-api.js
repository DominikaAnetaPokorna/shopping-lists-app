import { USE_MOCK, BASE_URL } from "./api-config";
import { ShoppingListMock } from "./shopping-list-mock";

// Pomocná funkce pro volání serveru přes fetch
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }

  // když server vrací prázdné tělo
  if (res.status === 204) return null;

  // většinou server vrací JSON
  return res.json();
}

// Serverová implementace - URL si později upravíme podle vašeho backendu.
// ZATÍM je to kostra, aby šel projekt dokončit i jen s mock režimem.
const ShoppingListServer = {
  list: () => request("/shoppingLists", { method: "GET" }),
  get: (id) => request(`/shoppingLists/${id}`, { method: "GET" }),
  create: (dto) =>
    request("/shoppingLists", { method: "POST", body: JSON.stringify(dto) }),
  update: (id, dto) =>
    request(`/shoppingLists/${id}`, { method: "PUT", body: JSON.stringify(dto) }),
  remove: (id) => request(`/shoppingLists/${id}`, { method: "DELETE" }),

  addItem: (listId, dto) =>
    request(`/shoppingLists/${listId}/items`, {
      method: "POST",
      body: JSON.stringify(dto),
    }),
  updateItem: (listId, itemId, dto) =>
    request(`/shoppingLists/${listId}/items/${itemId}`, {
      method: "PUT",
      body: JSON.stringify(dto),
    }),
  removeItem: (listId, itemId) =>
    request(`/shoppingLists/${listId}/items/${itemId}`, { method: "DELETE" }),
};

// Tohle je to kouzlo: podle USE_MOCK se vybere mock nebo server.
export const ShoppingListApi = USE_MOCK ? ShoppingListMock : ShoppingListServer;

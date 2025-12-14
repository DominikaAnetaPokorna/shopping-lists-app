let shoppingLists = [
  {
    id: "l1",
    name: "Grocery List",
    archived: false,
    ownerName: "You",
    members: [
      { id: "m1", name: "Áťa" },
      { id: "m2", name: "Mike" }
    ],
    items: [
      { id: "i1", name: "Milk", checked: true },
      { id: "i2", name: "Apples", checked: true },
      { id: "i3", name: "Bread", checked: false }
    ]
  },
  {
    id: "l2",
    name: "Camping Trip",
    archived: true,
    ownerName: "You",
    members: [],
    items: [
      { id: "i4", name: "Coffee", checked: false }
    ]
  }
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const uid = () => Math.random().toString(16).slice(2);

export const ShoppingListMock = {
  async list() {
    await wait(300);
    return structuredClone(shoppingLists);
  },

  async get(id) {
    await wait(300);
    const list = shoppingLists.find((l) => l.id === id);
    if (!list) throw new Error("List not found");
    return structuredClone(list);
  },

  async create(dto) {
    await wait(300);
    const newList = {
      id: uid(),
      name: dto?.name ?? "New list",
      archived: false,
      ownerName: "You",
      members: [],
      items: []
    };
    shoppingLists = [newList, ...shoppingLists];
    return structuredClone(newList);
  },

  async update(id, dto) {
    await wait(300);
    const index = shoppingLists.findIndex((l) => l.id === id);
    if (index < 0) throw new Error("List not found");
    shoppingLists[index] = { ...shoppingLists[index], ...dto };
    return structuredClone(shoppingLists[index]);
  },

  async remove(id) {
    await wait(300);
    shoppingLists = shoppingLists.filter((l) => l.id !== id);
    return { ok: true };
  },

  async addItem(listId, dto) {
    await wait(300);
    const list = shoppingLists.find((l) => l.id === listId);
    if (!list) throw new Error("List not found");

    const newItem = {
      id: uid(),
      name: dto?.name ?? "Item",
      checked: false
    };

    list.items = [newItem, ...list.items];
    return structuredClone(newItem);
  },

  async updateItem(listId, itemId, dto) {
    await wait(300);
    const list = shoppingLists.find((l) => l.id === listId);
    if (!list) throw new Error("List not found");

    const index = list.items.findIndex((i) => i.id === itemId);
    if (index < 0) throw new Error("Item not found");

    list.items[index] = { ...list.items[index], ...dto };
    return structuredClone(list.items[index]);
  },

  async removeItem(listId, itemId) {
    await wait(300);
    const list = shoppingLists.find((l) => l.id === listId);
    if (!list) throw new Error("List not found");

    list.items = list.items.filter((i) => i.id !== itemId);
    return { ok: true };
  }
};

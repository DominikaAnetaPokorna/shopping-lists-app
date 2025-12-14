// src/data/shoppingLists.js

export const currentUserId = "user-1";

// základní info o seznamech – používá se v přehledu
export const initialShoppingLists = [
  {
    id: "list-1",
    name: "Grocery List",
    ownerId: "user-1",
    ownerName: "You",
    completedItems: 5,
    totalItems: 8,
    archived: false,
  },
  {
    id: "list-2",
    name: "Party Supplies",
    ownerId: "user-2",
    ownerName: "David",
    completedItems: 7,
    totalItems: 10,
    archived: false,
  },
  {
    id: "list-3",
    name: "Weekly Shopping",
    ownerId: "user-3",
    ownerName: "Sofia",
    completedItems: 2,
    totalItems: 5,
    archived: false,
  },
  {
    id: "list-4",
    name: "Camping Trip",
    ownerId: "user-1",
    ownerName: "You",
    completedItems: 3,
    totalItems: 7,
    archived: true,
  },
];

// položky jednotlivých seznamů – používá se v detailu
export const initialShoppingListItems = {
  "list-1": [
    { id: "item-1", name: "Milk", completed: true },
    { id: "item-2", name: "Apples", completed: true },
    { id: "item-3", name: "Bread", completed: false },
    { id: "item-4", name: "Coffee", completed: false },
    { id: "item-5", name: "Butter", completed: false },
  ],
  "list-2": [
    { id: "item-6", name: "Cups", completed: true },
    { id: "item-7", name: "Plates", completed: true },
    { id: "item-8", name: "Napkins", completed: true },
    { id: "item-9", name: "Snacks", completed: false },
  ],
  "list-3": [
    { id: "item-10", name: "Eggs", completed: false },
    { id: "item-11", name: "Cheese", completed: true },
  ],
  "list-4": [
    { id: "item-12", name: "Tent", completed: false },
    { id: "item-13", name: "Sleeping bag", completed: true },
  ],
};

// výchozí members pro jednotlivé seznamy – používá se v detailu
export const initialShoppingListMembers = {
  "list-1": ["You", "Ata", "Mike"],
  "list-2": ["David", "You"],
  "list-3": ["Sofia", "You"],
  "list-4": ["You"],
};

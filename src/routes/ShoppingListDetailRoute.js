import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  initialShoppingLists,
  initialShoppingListItems,
  initialShoppingListMembers,
} from "../data/shoppingLists";

function ShoppingListDetailRoute() {
  const { id } = useParams();

  const fallbackList = {
    id,
    name: "Unknown list",
    ownerId: "",
    ownerName: "Unknown",
    archived: false,
  };

  const list =
    initialShoppingLists.find((l) => l.id === id) || fallbackList;

  const [items, setItems] = useState(initialShoppingListItems[id] || []);
  const [filter, setFilter] = useState("all");
  const [newItemName, setNewItemName] = useState("");

  const [members, setMembers] = useState(
    initialShoppingListMembers[id] || [list.ownerName || "Owner", "You"]
  );
  const [newMemberName, setNewMemberName] = useState("");

  const totalItems = items.length;
  const completedItems = items.filter((item) => item.completed).length;
  const progress =
    totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  const visibleItems = items.filter((item) =>
    filter === "active" ? !item.completed : true
  );

  function handleAddItemSubmit(event) {
    event.preventDefault();

    const trimmed = newItemName.trim();
    if (!trimmed) return;

    const newItem = {
      id: "item-" + Date.now(),
      name: trimmed,
      completed: false,
    };

    setItems((prev) => [...prev, newItem]);
    setNewItemName("");
  }

  function toggleItemCompleted(itemId) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function deleteItem(itemId) {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }

  function handleAddMemberSubmit(event) {
    event.preventDefault();

    const trimmed = newMemberName.trim();
    if (!trimmed) return;

    const alreadyExists = members.some(
      (m) => m.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyExists) {
      setNewMemberName("");
      return;
    }

    setMembers((prev) => [...prev, trimmed]);
    setNewMemberName("");
  }

  function handleRemoveMember(memberName) {
    if (memberName === list.ownerName) return;

    setMembers((prev) => prev.filter((m) => m !== memberName));
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <Link to="/shopping-lists" className="back-link">
          ←
        </Link>
        <div className="app-logo">Groceo</div>
        <div style={{ width: 24 }} />
      </header>

      <main className="app-content detail-content">
        <h1 className="detail-title">{list.name}</h1>
        <div className="detail-owner">👤 {list.ownerName}</div>

        <form className="add-item-form" onSubmit={handleAddItemSubmit}>
          <input
            className="add-item-input"
            type="text"
            placeholder="Add item"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
          />
          <button className="primary-button" type="submit">
            +
          </button>
        </form>

        <div className="filter-toggle">
          <button
            type="button"
            className={
              filter === "all" ? "filter-chip filter-chip--active" : "filter-chip"
            }
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={
              filter === "active"
                ? "filter-chip filter-chip--active"
                : "filter-chip"
            }
            onClick={() => setFilter("active")}
          >
            Active
          </button>
        </div>

        <ul className="items-list">
          {visibleItems.map((item) => (
            <li key={item.id} className="item-row">
              <button
                type="button"
                className={
                  item.completed ? "item-circle item-circle--done" : "item-circle"
                }
                onClick={() => toggleItemCompleted(item.id)}
              >
                {item.completed ? "✓" : ""}
              </button>
              <span
                className={
                  item.completed ? "item-label item-label--done" : "item-label"
                }
              >
                {item.name}
              </span>
              <button
                type="button"
                className="delete-icon-button"
                onClick={() => deleteItem(item.id)}
              >
                🗑
              </button>
            </li>
          ))}

          {visibleItems.length === 0 && (
            <li className="empty-state">Žádné položky k zobrazení.</li>
          )}
        </ul>

        <div className="detail-progress-section">
          <div className="shopping-list-progress-bar">
            <div
              className="shopping-list-progress-fill"
              style={{ width: progress + "%" }}
            />
          </div>
          <div className="shopping-list-progress-text">
            {completedItems} of {totalItems} items done
          </div>
        </div>

        <div className="detail-members">
          <div className="detail-members-label">Members</div>

          <div className="detail-members-list">
            {members.map((member) => (
              <span key={member} className="member-pill">
                {member}
                {member !== list.ownerName && (
                  <button
                    type="button"
                    className="member-remove-button"
                    onClick={() => handleRemoveMember(member)}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>

          <form className="add-member-form" onSubmit={handleAddMemberSubmit}>
            <input
              type="text"
              className="add-member-input"
              placeholder="Add member"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
            />
            <button type="submit" className="secondary-button">
              Add
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ShoppingListDetailRoute;

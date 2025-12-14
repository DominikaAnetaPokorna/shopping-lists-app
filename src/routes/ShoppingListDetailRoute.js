import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingListApi } from "../api/shopping-list-api";

function ShoppingListDetailRoute() {
  const { id } = useParams();

  const [loadState, setLoadState] = useState("pending"); // pending | ready | error
  const [error, setError] = useState(null);

  const [list, setList] = useState(null); // {id, name, ownerName, archived, items, members...}
  const [items, setItems] = useState([]);

  const [filter, setFilter] = useState("all");
  const [newItemName, setNewItemName] = useState("");

  // Members část zatím necháme lokálně (v mocku je máme, ale tvoje UI je zatím jen text array)
  const [members, setMembers] = useState([]);
  const [newMemberName, setNewMemberName] = useState("");

  const loadDetail = async () => {
    try {
      setLoadState("pending");
      setError(null);

      const data = await ShoppingListApi.get(id);

      // normalizace: tvoje UI používá "completed", mock má "checked"
      const normalizedItems = (data.items || []).map((i) => ({
        id: i.id,
        name: i.name,
        completed: Boolean(i.completed ?? i.checked),
      }));

      setList({
        ...data,
        ownerName: data.ownerName ?? "You",
        ownerId: data.ownerId ?? "me",
      });
      setItems(normalizedItems);

      // members: mock má array objektů, tvůj UI chce stringy
      const normalizedMembers =
        (data.members || []).map((m) => m.name ?? String(m)) || [];
      const ownerName = data.ownerName ?? "You";
      const baseMembers =
        normalizedMembers.length > 0 ? normalizedMembers : [ownerName, "You"];

      // odstraníme duplicity
      setMembers(Array.from(new Set(baseMembers)));

      setLoadState("ready");
    } catch (e) {
      setError(e);
      setLoadState("error");
    }
  };

  useEffect(() => {
    loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const totalItems = items.length;
  const completedItems = items.filter((item) => item.completed).length;
  const progress =
    totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  const visibleItems = useMemo(() => {
    return items.filter((item) =>
      filter === "active" ? !item.completed : true
    );
  }, [items, filter]);

  async function handleAddItemSubmit(event) {
    event.preventDefault();

    const trimmed = newItemName.trim();
    if (!trimmed) return;

    try {
      await ShoppingListApi.addItem(id, { name: trimmed });
      setNewItemName("");
      await loadDetail();
    } catch (e) {
      alert(`Nepodařilo se přidat položku: ${String(e?.message || e)}`);
    }
  }

  async function toggleItemCompleted(itemId) {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    try {
      // posíláme "checked" (mock používá checked), ale při načtení to převádíme na completed
      await ShoppingListApi.updateItem(id, itemId, { checked: !item.completed });
      await loadDetail();
    } catch (e) {
      alert(`Nepodařilo se změnit stav položky: ${String(e?.message || e)}`);
    }
  }

  async function deleteItem(itemId) {
    try {
      await ShoppingListApi.removeItem(id, itemId);
      await loadDetail();
    } catch (e) {
      alert(`Nepodařilo se smazat položku: ${String(e?.message || e)}`);
    }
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
    if (memberName === (list?.ownerName ?? "You")) return;
    setMembers((prev) => prev.filter((m) => m !== memberName));
  }

  if (loadState === "pending") return <div>Načítám…</div>;
  if (loadState === "error")
    return (
      <div>
        <div>Chyba: {String(error?.message || error)}</div>
        <button onClick={loadDetail}>Zkusit znovu</button>
      </div>
    );

  // fallback kdyby list byl null (nemělo by nastat v ready stavu)
  const safeList = list || {
    id,
    name: "Unknown list",
    ownerName: "Unknown",
    archived: false,
  };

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
        <h1 className="detail-title">{safeList.name}</h1>
        <div className="detail-owner">👤 {safeList.ownerName}</div>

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
                {member !== (safeList.ownerName ?? "You") && (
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

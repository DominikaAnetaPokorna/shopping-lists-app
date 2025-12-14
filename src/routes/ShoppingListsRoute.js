import React, { useEffect, useMemo, useState } from "react";
import ShoppingListTile from "../components/ShoppingListTile";
import { ShoppingListApi } from "../api/shopping-list-api";

function ShoppingListsRoute() {
  const CURRENT_USER_ID = "me";

  const [lists, setLists] = useState([]);
  const [loadState, setLoadState] = useState("pending"); // pending | ready | error
  const [error, setError] = useState(null);

  const [showArchived, setShowArchived] = useState(false);
  const [isNewListModalOpen, setIsNewListModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");

  // aby tile dostal completedItems/totalItems i když API vrací items[]
  const normalizeLists = (data) =>
    (data || []).map((l) => ({
      ...l,
      ownerName: l.ownerName ?? "You",
      ownerId: l.ownerId ?? CURRENT_USER_ID,
      totalItems: l.totalItems ?? (l.items?.length ?? 0),
      completedItems:
        l.completedItems ?? (l.items?.filter((i) => i.checked).length ?? 0),
    }));

  const loadLists = async () => {
    try {
      setLoadState("pending");
      setError(null);

      const data = await ShoppingListApi.list();
      setLists(normalizeLists(data));

      setLoadState("ready");
    } catch (e) {
      setError(e);
      setLoadState("error");
    }
  };

  useEffect(() => {
    loadLists();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleLists = useMemo(() => {
    return lists.filter((list) => (showArchived ? true : !list.archived));
  }, [lists, showArchived]);

  const openNewListModal = () => setIsNewListModalOpen(true);

  const closeNewListModal = () => {
    setIsNewListModalOpen(false);
    setNewListName("");
  };

  const handleCreateListSubmit = async (event) => {
    event.preventDefault();

    const trimmed = newListName.trim();
    if (!trimmed) return;

    try {
      await ShoppingListApi.create({
        name: trimmed,
        ownerId: CURRENT_USER_ID,
        ownerName: "You",
      });

      closeNewListModal();
      await loadLists();
    } catch (e) {
      alert(`Nepodařilo se vytvořit seznam: ${String(e?.message || e)}`);
    }
  };

  const handleDeleteList = async (id) => {
    try {
      await ShoppingListApi.remove(id);
      await loadLists();
    } catch (e) {
      alert(`Nepodařilo se smazat seznam: ${String(e?.message || e)}`);
    }
  };

  if (loadState === "pending") return <div>Načítám…</div>;
  if (loadState === "error")
    return (
      <div>
        <div>Chyba: {String(error?.message || error)}</div>
        <button onClick={loadLists}>Zkusit znovu</button>
      </div>
    );

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-logo">Groceo</div>

        <label className="archived-toggle">
          <input
            type="checkbox"
            checked={showArchived}
            onChange={(e) => setShowArchived(e.target.checked)}
          />
          <span>Zobrazit archivované</span>
        </label>
      </header>

      <main className="app-content">
        <div className="actions-row">
          <button className="primary-button" onClick={openNewListModal}>
            + New List
          </button>
        </div>

        <div className="tiles-grid">
          {visibleLists.map((list) => (
            <ShoppingListTile
              key={list.id}
              list={list}
              currentUserId={CURRENT_USER_ID}
              onDelete={handleDeleteList}
            />
          ))}

          {visibleLists.length === 0 && (
            <p className="empty-state">Žádné seznamy k zobrazení.</p>
          )}
        </div>
      </main>

      {isNewListModalOpen && (
        <div className="modal-backdrop" onClick={closeNewListModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Nový nákupní seznam</h2>

            <form className="modal-form" onSubmit={handleCreateListSubmit}>
              <label className="form-field">
                Název seznamu
                <input
                  type="text"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder="Např. Týdenní nákup"
                />
              </label>

              <div className="modal-buttons">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeNewListModal}
                >
                  Zrušit
                </button>
                <button type="submit" className="primary-button">
                  Vytvořit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingListsRoute;

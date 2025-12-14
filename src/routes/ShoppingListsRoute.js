import React, { useState } from "react";
import { initialShoppingLists, currentUserId } from "../data/shoppingLists";
import ShoppingListTile from "../components/ShoppingListTile";

function ShoppingListsRoute() {
  const [lists, setLists] = useState(initialShoppingLists);
  const [showArchived, setShowArchived] = useState(false);
  const [isNewListModalOpen, setIsNewListModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");

  const visibleLists = lists.filter((list) =>
    showArchived ? true : !list.archived
  );

  const openNewListModal = () => setIsNewListModalOpen(true);

  const closeNewListModal = () => {
    setIsNewListModalOpen(false);
    setNewListName("");
  };

  const handleCreateListSubmit = (event) => {
    event.preventDefault();

    const trimmed = newListName.trim();
    if (!trimmed) return;

    const newList = {
      id: `list-${Date.now()}`,
      name: trimmed,
      ownerId: currentUserId,
      ownerName: "You",
      completedItems: 0,
      totalItems: 0,
      archived: false,
    };

    setLists((prev) => [newList, ...prev]);
    closeNewListModal();
  };

  const handleDeleteList = (id) => {
    setLists((prev) => prev.filter((list) => list.id !== id));
  };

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
              currentUserId={currentUserId}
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

// src/components/ShoppingListTile.js
import React from "react";
import { Link } from "react-router-dom";

function ShoppingListTile({ list, currentUserId, onDelete }) {
  // Owner logika:
  // 1) pokud máme ownerId i currentUserId -> porovnáme
  // 2) jinak fallback: když ownerName je "You", bereme to jako vlastní
  const isOwner =
    (list.ownerId && currentUserId && list.ownerId === currentUserId) ||
    list.ownerName === "You";

  const handleDeleteClick = (event) => {
    // nechceme, aby klik na "Smazat" zároveň proklikl detail
    event.preventDefault();
    event.stopPropagation();

    const confirmed = window.confirm(
      `Opravdu chceš smazat seznam "${list.name}"?`
    );

    if (confirmed) {
      onDelete(list.id);
    }
  };

  return (
    <Link to={`/shopping-lists/${list.id}`} className="shopping-list-tile">
      <div className="shopping-list-tile-header">
        <div className="shopping-list-name">{list.name}</div>
        {list.archived && <span className="badge-archived">ARCHIVED</span>}
      </div>

      <div className="shopping-list-owner">👤 {list.ownerName}</div>

      <div className="shopping-list-progress-row">
        <div className="shopping-list-progress-bar">
          <div
            className="shopping-list-progress-fill"
            style={{
              width:
                list.totalItems === 0
                  ? "0%"
                  : `${(list.completedItems / list.totalItems) * 100}%`,
            }}
          />
        </div>
        <span className="shopping-list-progress-text">
          {list.completedItems}/{list.totalItems}
        </span>
      </div>

      {isOwner && (
        <button
          type="button"
          className="delete-button"
          onClick={handleDeleteClick}
        >
          Smazat
        </button>
      )}
    </Link>
  );
}

export default ShoppingListTile;

// NameCollisionGood.js
import { ViewTransition } from 'react';

function ItemGood({ id }) {
  // ✅ Each item uses a unique name
  return (
    <ViewTransition name={`item-${id}`}>
      <div className="item">Item {id}</div>
    </ViewTransition>
  );
}

export function GoodItemList({ items }) {
  return (
    <>
      {items.map((item) => (
        <ItemGood key={item.id} id={item.id} />
      ))}
    </>
  );
}

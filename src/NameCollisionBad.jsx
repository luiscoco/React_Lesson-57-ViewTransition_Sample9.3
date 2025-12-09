// NameCollisionBad.js
import { ViewTransition } from 'react';

function ItemBad() {
  // ❌ All instances share the same name "item"
  return (
    <ViewTransition name="item">
      <div className="item">Item with non-unique name</div>
    </ViewTransition>
  );
}

export function BadItemList({ items }) {
  return (
    <>
      {items.map((item) => (
        <ItemBad key={item.id} />
      ))}
    </>
  );
}

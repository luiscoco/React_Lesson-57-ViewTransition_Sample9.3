import React from 'react';
import { BadItemList } from './NameCollisionBad.jsx';
import { GoodItemList } from './NameCollisionGood.jsx';
import './styles.css';

const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
];

export default function App() {
  return (
    <div className="container">
      <h1>9.3 Name collision vs unique names</h1>
      <div className="columns">
        <section>
          <h2>BadItemList (name collision)</h2>
          <BadItemList items={items} />
        </section>
        <section>
          <h2>GoodItemList (unique names)</h2>
          <GoodItemList items={items} />
        </section>
      </div>
    </div>
  );
}

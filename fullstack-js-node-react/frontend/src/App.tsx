import React, {useState, useEffect} from 'react';
import './App.css';

interface Item{
  id: number;
  name: string;
  description: string;
}

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState({name: '', description: ''});

  useEffect(() => {
    fetch('/api/items')
      .then(response => response.json())
      .then(data => {setItems(data); console.log(data)})
  }, []); 

  const addItem = () => {
    fetch('/api/items', {
      method: 'POST',
      headers: { "Content-Type": 'application/json' },
      body: JSON.stringify(newItem)
    })
      .then(response => response.json())
      .then(data => {
          setItems([...items, data]);
          setNewItem({name: '', description: ''});
      });
  }

  return (
    <div className="App">
      <h1>FullStack Docker App</h1>
      <div>
        <h2>Add New Item</h2>
        <input 
          placeholder="Name"
          value={newItem.name}
          onChange = {e => setNewItem({...newItem, name:e.target.value})}
        />
        <input 
          placeholder="Description"
          value={newItem.description}
          onChange={e => setNewItem({...newItem, description: e.target.value})}
        />
        <button onClick={addItem}>Add Item</button>
      </div>

      <h2>Items</h2>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <strong>{item.name}</strong> : {item.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

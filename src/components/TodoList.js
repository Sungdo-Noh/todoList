import { useState } from 'react';

function TodoList() {
    const [ text,setText ]= useState("");
    const [ todos, setTodos ] = useState([]);
  const handleChange = (e) => {
    setText(e.target.value);
  };
  const handleAdd =()=>{
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form>
        <input type="text" placeholder="todo..." onChange={handleChange}/>
        <button onClick={handleAdd}>등록</button>
      </form>
    </div>
  );
}

export default TodoList;

import {useState } from 'react';
import {useEffect} from 'react';
import {MdOutlineDone} from 'react-icons/md';
import {IoClose} from 'react-icons/io5';
import { MdModeEditOutline } from 'react-icons/md';
import {FaTrash} from "react-icons/fa6";
import {IoClipboardOutline} from "react-icons/io5";
import axios from 'axios';

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo= async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    try {
      const response = await axios.post("/api/todos",{text: newTodo});
      setTodos([...todos, response.data]);
      setNewTodo("");
    } catch (error) {
      console.error("Error adding todo:", error)
    }
  };
  const fetchTodos = async () => {
    try {
      const response = await axios.get("/api/todos");
      console.log(response.data);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(()=>{
    fetchTodos();
  }, []);

  const startEditing =(todo) => {
    setEditingTodo(todo._id);
    setEditText(todo.text);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-purple-300 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <div>
          <h1 className="text-4xl font-bold text-blue-900 mb-8">
            Task Manager
          </h1>
        </div>
        <form 
           onSubmit={addTodo} 
           className="flex items-center gap-2 shadow-sm border-gray-200 p-4 rounded-lg"
        >
           <input
            className="flex-1 outline-none px-3 py-2 text-purple-700"
            type="text" 
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="What needs to be done?"
            required
            //className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
           />
           <button 
             type="submit"
             className="bg-blue-800 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium cursor-pointer"
           >Add Task
           </button>
        </form>
        <div>
          {todos.length===0 ? (
            <div></div>
          ) : (
            <div>
              {todos.map((todo)=>(
                <div key={todo._id}>
                  {editingTodo === todo._id ? (
                    <div className="flex items-center gap-x-3">
                      <input 
                       className="flex-1 p-3 border rounded-lg border-gray-200 outline-none focus:ring-2 focus:ring-blue-300 text-gray-700 shadow-inner"
                       type="text" 
                       value={editText} 
                       onChange={(e) => setEditText(e.target.value)}
                      />
                      <div className="flex gap-x-2">
                        <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer">
                          <MdOutlineDone />
                        </button>
                        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer"
                          onClick={() => setEditingTodo(null)}>
                          <IoClose />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between">
                        <span>{todo.text}</span>
                        <div className="flex gap-x-2">
                          <button 
                           className="p-2 text-blue-500 hover:text-blue-700 rounded-lg hover:bg-blue-50 duration-200"
                           onClick={() => startEditing(todo)}>
                            <MdModeEditOutline />
                          </button>
                          <button>
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          
          )}
        </div>
      </div>
    </div>
  );
}

export default App;


// Main App component for Todo List
function App() {
    // State to store all todo items
    const [todos, setTodos] = React.useState([
        // Default sample todos
        { id: 1, text: "Learn React basics", completed: false },
        { id: 2, text: "Build a todo app", completed: false }
    ]);
    
    // State for the input field
    const [inputText, setInputText] = React.useState("");

    // Function to add a new todo
    const addTodo = () => {
        // Check if input is not empty
        if (inputText.trim() !== "") {
            const newTodo = {
                id: Date.now(), // Simple ID generation using timestamp
                text: inputText,
                completed: false
            };
            // Add new todo to the list
            setTodos([...todos, newTodo]);
            // Clear the input field
            setInputText("");
        }
    };

    // Function to handle Enter key press in input
    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            addTodo();
        }
    };

    // Function to toggle todo completion status
    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // Function to delete a todo
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="app">
            <div className="todo-container">
                <h1>My Todo List</h1>
                
                {/* Input section */}
                <div className="input-section">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Add a new todo..."
                        className="todo-input"
                    />
                    <button onClick={addTodo} className="add-button">
                        Add
                    </button>
                </div>

                {/* Todo list */}
                <div className="todo-list">
                    {todos.length === 0 ? (
                        <p className="no-todos">No todos yet! Add one above.</p>
                    ) : (
                        todos.map(todo => (
                            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo.id)}
                                    className="todo-checkbox"
                                />
                                <span className="todo-text">{todo.text}</span>
                                <button 
                                    onClick={() => deleteTodo(todo.id)}
                                    className="delete-button"
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Summary */}
                <div className="todo-summary">
                    <p>Total: {todos.length} | Completed: {todos.filter(todo => todo.completed).length}</p>
                </div>
            </div>
        </div>
    );
}

// Render the App component
ReactDOM.render(<App />, document.getElementById('root'));
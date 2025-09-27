
import './App.css';
import Header from "./My_Components/Header";
import Todos from "./My_Components/Todos";
import AddTodo from "./My_Components/AddTodo";
import Footer from "./My_Components/Footer";
import About from "./My_Components/About";
import { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";


function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  // let myVariable=222;
  const addTodo = (title, desc) => {
    console.log("I am adding this ToDo", title, desc);
    let sno;
    if (todos.length === 0) {
      sno = 0;
    }
    else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    }
    setTodos([...todos, myTodo])
    console.log(myTodo);


  }
  const onDelete = (todo) => {
    console.log('I am on delete', todo)
    //Deleting this way doea not work in react
    //let index=todos.indexOf(todo)
    //todos.splice(index,1)

    setTodos(todos.filter((e) => {
      return e !== todo;


    }));
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const [todos, setTodos] = useState(initTodo);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));

  }, [todos])


  return (
    <>
      <Router>
        <Header title='My Todos List' searchBar={true} />
        <Routes>
          <Route path="/" element={
            <>
              <AddTodo addTodo={addTodo} />
              <Todos todos={todos} onDelete={onDelete} />
            </>
          } 
        />
        <Route 
          path="/about" 
          element={<h3>About This ToDo App</h3>} 
        />
            <Route path="/about" element={<About />} />
        </Routes>
     
        <Footer />
      </Router>
    </>
  );
}

export default App;

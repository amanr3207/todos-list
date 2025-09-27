import React, { useState } from 'react'

const AddTodo = (props) => {
        const [title, setTitle]= useState ("");
        const [desc, setDesc]= useState ("");
    const submit = (e)=>{
      e.preventDefault();
      if(!title || !desc){
        alert("title or description canot be empty");
        return;
      }
      else{
      props.addTodo(title, desc);
      setTitle("");
      setDesc("");
      }
    }
  return (
    
    <div className='container my-3'>
        <h3>Add a ToDo</h3>
      <form onSubmit={submit}>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Todo Title</label>
    <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)}  className="form-control" id="title" aria-describedby="titleHelp"/>
    <div id="titleHelp" className="form-text">Write short title.</div>
  </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Todo Description</label>
    <input type="text" value={desc}  onChange={(e)=>setDesc(e.target.value)} className="form-control" id="desc"/>
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" htmlFor="exampleCheck1">Verify</label>
  </div>
  <button type="submit" className="btn btn-sm btn-success">Add ToDo</button>
</form>
    </div>
  )
}

export default AddTodo

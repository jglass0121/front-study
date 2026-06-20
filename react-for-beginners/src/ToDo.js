import { useState } from "react";

function App(){
    const [todo, setTodo] = useState("");
    const [toDos, setToDos] =useState([]);
    const onChange = (event) => setTodo(event.target.value);
    const onSubmit =(event) =>{
        event.preventDefault(); //form 제출 시 새로고침을 막습니다.
        if(todo ===""){return;}
        setToDos((currentArray) =>[todo,...currentArray]);
        setTodo("");
    }
    console.log(toDos);
    console.log(toDos.map((item,index)=>(
                    <li key ={index}>{item}</li>)));

    return (<div> 
                <h1>My To Dos ({toDos.length})</h1>
                <form onSubmit={onSubmit}>
                    <input onChange={onChange} value ={todo} type = "text" placeholder="Write your to do ..."/>
                    <button>Add To Do</button>
                </form>
                <hr/>
                {toDos.map((item,index)=>(
                    <li key ={index}>{item}</li>))}
            </div>
       
    );
}

export default App;
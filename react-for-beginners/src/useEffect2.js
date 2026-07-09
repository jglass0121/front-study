import {useState, useEffect} from 'react';
function Hello(){
  

     useEffect(() =>{
        console.log("hi :)"); // 시작
        return () => console.log("by :("); // 끝날때

    },[]);

    useEffect(function(){
        console.log("hi :)");
        return function(){
            console.log("by :(");
        }
    },[]);
    
    return <h1>Hello</h1>
}
function App() {   
    const [showing, setShowing] = useState(false);
    const onClick = () => setShowing(prev => !prev);

    return <div>
        {showing ? <Hello /> : null}
        <button onClick={onClick}>{showing ? "Hide":"Show"} </button>
    </div>;
}


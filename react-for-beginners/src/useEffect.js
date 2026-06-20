
import { useState,useEffect} from "react";
//className={styles.title} 서로다른 이름의 클래스가 만들어짐

function UseEffectExample() {
  const [counter, setValue] = useState(0);  
  const [keyword, setKeyword] = useState("");
  const onClick = () => setValue((prev) => prev + 1);
  const onChange = (event) => setKeyword(event.target.value);

  console.log("i run all the time"); 
  useEffect(()=> {
    console.log("i run only once.");
  },[]); //처음에 한번만 실행됨

  useEffect(()=> {
      console.log("i run when 'keyword' changes.");
  },[keyword]); //keyword가 바뀔때마다 실행됨


    useEffect(()=> {
      console.log("i run when 'counter' changes.");
  },[counter]); //counter가 바뀔때마다 실행됨

  useEffect(()=> {
      console.log("i run when 'counter & keyword' changes.");
  },[counter, keyword]);  //counter와 keyword가 바뀔때마다 실행됨
  return (
    <div>
      <input value={keyword}
             onChange={onChange}
             type="text"
             placeholder="Search here .. "></input>
      <h1>{counter}</h1>
      <button onClick={onClick}>Click me</button>
    </div>
  );
}

export default UseEffectExample;

  
import Card from "./components/Cards";
 import "./components/cards.css";
 

 function App(){
  return (
    <div className='container'>
      <Card text="Air" price={1200} notBloc="легендарные кроссовки nike air Jordan.
            стиль, комфорт и скорость в каждой детали." src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWXEPQiz0fd1xRNeN9_gOdQCUl-xqiktZWYwxFt4_90A&s=10\"  alt={"Red Nike Air Jordan"} button="купит" />
      <Card text="Jordan" price={3500} notBloc="легендарные кроссовки nike air Jordan.
            стиль, комфорт и скорость в каждой детали." src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWXEPQiz0fd1xRNeN9_gOdQCUl-xqiktZWYwxFt4_90A&s=10\" alt={"Red Nike Air Jordan"} button="купит" />
              <Card 
              text="Jordan" 
              price={3000 } 
              notBloc="легендарные кроссовки nike air Jordan.
            стиль, комфорт и скорость в каждой детали." 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWXEPQiz0fd1xRNeN9_gOdQCUl-xqiktZWYwxFt4_90A&s=10\"  alt={"Red Nike Air Jordan"} button="купит"/>

     </div>
  )
 }
  

 export default App;
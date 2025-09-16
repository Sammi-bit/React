import Hello from "./hello";
import UserCard from "./UserCard";

function App() {
  return (
    <div>
      <Hello />
      <UserCard name="Alice" age={22}/>
      <UserCard name="Bob" age={25}/>
      <UserCard name="Charlie" age={30}/>
    </div>
  );
}



export default App;

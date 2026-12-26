import { storage } from "@/utils/storage";

function App() {
  storage.setItem("test", "hello");

  console.log(storage.getItem("test"));

  return <h1>Testing Storage</h1>;
}

export default App;
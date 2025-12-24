import logo from "./logo.svg";
import "./App.css";
import { UserInfo } from "./components/user-info";
import { BookInfo } from "./components/book.info";

function App() {
  return (
    <div className="App">
      <UserInfo userId={2} />
      <BookInfo bookId={2} />
    </div>
  );
}

export default App;

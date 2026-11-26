import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import MainPane from "./components/MainPane"
import "./App.css"

export default function App() {
  return (
    <div className="app">
      <Header />
      <div className="body">
        <Sidebar />
        <MainPane />
      </div>
    </div>
  );
}
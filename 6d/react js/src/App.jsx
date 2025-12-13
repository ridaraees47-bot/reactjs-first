import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState } from "react";

function App() {
  const [user, setUser ] = useState("Rida");

  return(
    <>
    <Header userName={user} setUser={setUser}/>
    <h1>Hello Today We Will Do Componenets</h1>

    <>
    <Footer/>
    <h2>Hello today we will do Footer</h2>
    </>
  </>
  );
}
export default App;
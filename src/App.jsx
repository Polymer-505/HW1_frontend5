import "./App.css";

function Greeting({ name }) {
  return <h1>Привіт, {name}</h1>;
}

function Message({ text }) {
  return <p>{text}</p>;
}

function Button({ onClick }) {
  return (
    <button type="button" onClick={onClick}>
      Натисни мене
    </button>
  );
}

function App() {
  function handleClick() {
    console.log("Натиснуто");
  }

  return (
    <main>
      <Greeting name="Пельмень" />
      <Message text="ЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛЛ" />
      <Button onClick={handleClick} />
    </main>
  );
}

export default App;

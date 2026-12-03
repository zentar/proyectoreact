import "./App.css";
import Card, { CardBody } from "./components/Card";
import List from "./components/List";
function App() {
  const list = ["uno", "dos", "tres", "cuatro", "cinco"];
  return (
    <Card>
      <CardBody titulo={"Otro titulo 2"} texto={"Mi texto"} />
      <List data={list} />
    </Card>
  );
}

export default App;

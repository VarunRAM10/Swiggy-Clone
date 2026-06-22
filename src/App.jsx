import { Routes, Route } from "react-router-dom";
import Body from "./Components/Body";
import Head from "./Components/Head";
import RestaurantsMenu from "./Components/RestaurantsMenu";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Head />}>
          <Route index element={<Body />} />
          <Route path="/restaurantMenu/:id" element={<RestaurantsMenu />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

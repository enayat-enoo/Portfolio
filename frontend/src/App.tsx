import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Lab from "./components/Lab";
import Postmortems from "./components/Postmortems";
import StackLedger from "./components/StackLedger";
import Research from "./components/Research";
import Dispatch from "./components/Dispatch";

function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Lab />
        <Postmortems />
        <StackLedger />
        <Research />
      </main>
      <Dispatch />
    </>
  );
}

// One page. The old /about and /projects URLs still resolve to it.
const router = createBrowserRouter([{ path: "*", element: <Page /> }]);

export default function App() {
  return <RouterProvider router={router} />;
}


import { Footer } from "./components/footer";
import { Header } from "./components/header"
import { NotFoundPage } from "./pages/404";
import { HomePage } from "./pages/homePage"
import { WorldChat } from "./pages/worldChat";

function App() {

  const ruta = window.location.pathname;
  return (
    <>
      <Header />
      {
        ruta === "/" ? <HomePage /> : ruta === "/worldchat" ? <WorldChat /> : <NotFoundPage />
      }
      <Footer />
    </>
  )
}

export default App

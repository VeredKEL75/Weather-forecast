import "./App.css";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import { Main } from "./Main/Main";
function App() {
     return (
        <div className="App">

			<header>
                <Header />
            </header>
            <main>
               < Main/>
            </main>

            <footer>
                <Footer />
            </footer>

        </div>
    );
}

export default App;

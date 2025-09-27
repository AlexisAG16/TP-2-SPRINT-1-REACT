// importaciones de modulos y liberias
import Footer from "./components/footer"
import Header from "./components/header"

const App = () => {
  // codigo en JS


  return ( //Informacion devuelta en html

    <> {/* Segmentos <> </> para etiquetas */}
      <header className="m-5 text-center">
        <Header/>      
      </header>
      <footer className="text-center">
        <Footer/>
      </footer>
    </>

  )
}

export default App

import Flower from './components/Flower.jsx';
import Header from './components/Header.jsx';

function App() {
    return (
        <div>
      <Header />
      <Flower flowerName="דגנית" petalColor="red" centerColor="yellow" />
      <Flower flowerName="שושנה" petalColor="pink" centerColor="orange" />
     <Flower flowerName="שושנה" petalColor="pink" />
     <Flower flowerName="שושנה" centerColor="orange" />
      <Flower flowerName="שושנה"  />


        </div>
    );
}

export default App;
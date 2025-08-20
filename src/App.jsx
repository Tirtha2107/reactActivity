import './App.css'
import Usercard from './components/Usercard'
import messiImage from './assets/mesi.jpg'
import gukeshImage from './assets/gukesh.png';
import rohitImage from './assets/rohit.jpg';


function App() {
  return (
    <div className='container'>
      <Usercard name="Messi" desp="Best Football Player in the world" imagePath= {messiImage}/>
      <Usercard name="Gukesh" desp="World Chess Champion" imagePath= {gukeshImage}/>
      <Usercard name="Rohit" desp="Best Cricket Player in the world" imagePath= {rohitImage}/>

    </div>
  )

}
export default App
 
import './index.css';
import Header from './Header';
import Footer from  './Footer';

function App() {
  return(
    <>
    <Header/>
    
   <h1 style={{color: 'blue', textAlign:'center'}}> Hello,React</h1> 
  <div className='container'> This is div container </div>
  <div> This is h2 heading </div>
  <Footer/>
  </>
  );
}


export default App;
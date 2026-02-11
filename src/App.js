import {BrowserRouter , Link , Route , Routes} from 'react-router-dom'
import './App.css';
import VideoList from './components/VideoList';
import VideoForm from './components/VideoForm';
import VideoDetails from './components/VideoDetails';

function App() {
  return (
    <BrowserRouter>

    <Link to='/' >
    <button>Home</button>
    </Link>
    <Link to='/add' >
    <button>ADD VIDEO</button>
    </Link>
    
    
      <Routes>
        <Route path='/' element={<VideoList/>}/>
        <Route path='/add' element={<VideoForm/>}/>
        <Route path='/videoDetails/:id' element={<VideoDetails/>}/>
      </Routes>
   
    </BrowserRouter>
  );
}

export default App;

import Quiz from './components/Quiz';
import { outerStyles } from '../src/styles/outerstyles.ts';
import './App.css';
//import '../css/image_slider.css';
// import 'react-image-gallery/styles/image-gallery.css';


function App() {
  const classes = outerStyles()
  return (
    <div className={classes.mainContainer}>
      <Quiz />
    </div>
  );
}

export default App;

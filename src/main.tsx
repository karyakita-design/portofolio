import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { Resume } from './components/Resume';
import './index.css';

const showResume = new URLSearchParams(window.location.search).has('cv');
if (showResume) document.title = 'Daniel Akmal — CV';

createRoot(document.getElementById('root')!).render(showResume ? <Resume /> : <App />);

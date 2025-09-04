import { HashRouter, Routes, Route } from 'react-router';
import Home from './pages/Home';
import Counter from './pages/Counter';
import Weather from './pages/Weather';
import Todo from './pages/Todo';
import Products from './pages/Products';
import Buttons from './pages/Buttons';
import Profile from './pages/Profile';
import Comments from './pages/Comments';
import Navigation from '../components/Navigation';
import styles from './App.module.scss';
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/products" element={<Products />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/comments" element={<Comments />} />
        <Route
          path="/buttons"
          element={
            <>
              <Navigation />
              <Buttons>Click me</Buttons>
              <Buttons primary>Primary Button</Buttons>
              <Buttons href="https://google.com" target="_blank">
                Go to Google
              </Buttons>
              <Buttons size="small">Small</Buttons>
              <Buttons size="medium">Medium</Buttons>
              <Buttons size="large">Large</Buttons>
              <Buttons bordered>Bordered</Buttons>
              <Buttons rounded>Rounded</Buttons>
              <Buttons primary rounded>
                Primary Rounded
              </Buttons>
              <Buttons onClick={() => alert('Clicked!')}>Click Alert</Buttons>
              <Buttons disabled onClick={() => alert('Should not show')}>
                Disabled Button
              </Buttons>
              <Buttons loading onClick={() => console.log('Should not log')}>
                Loading Button
              </Buttons>
              <Buttons className={styles.my_custom_class} primary>
                <span>Custom Styled</span>
              </Buttons>
              <Buttons primary>
                <span>📧</span> Send Email
              </Buttons>
            </>
          }
        />
        <Route path="/weather" element={<Weather />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </HashRouter>
  );
}

export default App;

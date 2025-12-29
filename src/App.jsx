import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Home from './components/Home.jsx';
import CategoryNews from './pages/CategoryNews.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:name" element={<CategoryNews />} />
          {/* 🟥 Catch-all for unmatched routes */}
          <Route path="*" element={
            <div style={{
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '1.5rem',
              color: 'red',
              textAlign: 'center'
            }}>
              <h1>404 - Page Not Found</h1>
              <p>Sorry, the page you're looking for doesn't exist.</p>
            </div>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;


     


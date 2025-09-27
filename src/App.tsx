import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Game from './pages/Game';
import NotFound from './pages/NotFound';
import Navbar from './components/Shared/Navbar';

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/profile" component={Profile} />
        <Route path="/game" component={Game} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
};

export default App;
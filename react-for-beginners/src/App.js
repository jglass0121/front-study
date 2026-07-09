import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Home from "./routes/Home";

function App(){
    return <Router>
        <Routes>
            <Route path="/" component={Home} />
        </Routes>
    </Router>;
}

export  default App;
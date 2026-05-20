import logo from './logo.svg';
import './App.css';
import {Login} from './loginPage/login';
import {Product} from "./productManagementPage/product";
import {DashBoardPage} from './dashboardPage/dashboard'
function App() {
  return (
    <div className="App">
      <Login/>
      <DashBoardPage/>
      <Product/>
    </div>
  );
}

export default App;

import AddUser from './addUser/AddUser';
import './App.css';
import User from './getUser/User';
import Update from './updateUser/Update';

import { createBrowserRouter, RouterProvider } from "react-router-dom";


function App() {
  const route = createBrowserRouter([{
    path: "/",
    element: <User />
  },
  {
    path: "/add",
    element: <AddUser />,
  },
  {
    path: "/update/:id",
    element: <Update />,
  },

  ]);

  return (
    <div className="App">
      <RouterProvider router={route} />
    </div>
  );
}

export default App;



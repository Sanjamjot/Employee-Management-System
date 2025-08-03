
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './../node_modules/bootstrap/dist/css/bootstrap.min.css'
 import {createBrowserRouter, RouterProvider } from 'react-router-dom' 
 import CreateEmp from "./Components/CreateEmp.jsx"
import ListEmp from "./Components/ListEmp.jsx"
import UpdateEmp from "./Components/UpdateEmp.jsx" 
import ViewEmp from "./Components/ViewEmp.jsx"
import ImageEmp from './Components/ImageEmp.jsx'
 
const router=createBrowserRouter([
    {
  path:'/',
element: <App/>,
children:[

{path:'/', element:<ListEmp/>},
{path: '/create', element: <CreateEmp/>},
{path:'/view/:id', element:<ViewEmp/>},
{path: '/update/:id',element:<UpdateEmp/>},
{path:'/image/:id', element:<ImageEmp/>}


   
],
},
]);

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>,
)
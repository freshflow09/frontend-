import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './components/ui/ThemeProvider.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import SignupFormDemo from './pages/forms/SingnUp.tsx'
import { Provider } from 'react-redux'
import { store } from './stores/store.tsx'
import SignInForm from './pages/forms/LogIn.tsx'

import AddProductForm from './pages/forms/AddProductForm.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <SignInForm />
  },
  {
    path: "/signup",
    element: <SignupFormDemo />
  },
  {
    path: "/add-product",
    element: <AddProductForm />
  }
])

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <Provider store={store} >
      <RouterProvider router={router} />
    </Provider>

  </ThemeProvider>


)

import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import FullLayout from "./core/layouts/FullLayout";
import BookList from "./features/books/components/BookList";
import AddBookForm from "./features/books/components/AddBookForm";
import NotFoundPage from "./core/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FullLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "/",
        element: <BookList />,
      },
      {
        path: "/books/add",
        element: <AddBookForm />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

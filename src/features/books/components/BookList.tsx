import { Link } from "react-router";
import { useBooks } from "../hooks/useBooks";

export default function BookList() {
  const state = useBooks();

  return (
    <div>
      <h1 className="text-3xl font-bold mt-4 mb-12">Books</h1>
      <Link to="/books/add">Add Book</Link>
      <div className='grid-cols-5'>
        {state.books.map((book) => (
          <div key={book.id}>
            <p>{book.title}</p>
            <p>{book.author}</p>
            <p>{book.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

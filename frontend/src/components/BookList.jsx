/*function BookList({ books, onDelete, onToggleRead }) {
  if (books.length === 0) {
    return <p className="empty">Ei kirjoja vielä – lisää ensimmäinen!</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book._id} className={`book-item ${book.read ? 'read' : ''}`}>
          <div className="book-info">
            <strong>{book.title}</strong>
            <span className="author">{book.author}</span>
            <span className="genre">{book.genre}</span>
            {book.year && <span className="year">({book.year})</span>}
          </div>
          <div className="book-actions">
            <button
              onClick={() => onToggleRead(book._id, book.read)}
              title={book.read ? 'Merkitse lukemattomaksi' : 'Merkitse luetuksi'}
              className="btn-read"
            >
              {book.read ? '↩ Lukematon' : '✓ Luettu'}
            </button>
            <button
              onClick={() => onDelete(book._id)}
              className="btn-delete"
            >
              Poista
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
*/

function BookList({ books, onDelete, onToggleRead, currentUserId }) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book._id} className={`book-item ${book.read ? 'read' : ''}`}>
          <div className="book-info">
            <strong>{book.title}</strong>
            <span className="author">{book.author}</span>
            <span className="owner">lisännyt: {book.owner?.username}</span>
          </div>
          <div className="book-actions">
            <button onClick={() => onToggleRead(book._id, book.read)} className="btn-read">
              {book.read ? '↩ Lukematon' : '✓ Luettu'}
            </button>
            {/* Poistonappi näkyy vain kirjan lisänneelle */}
            {book.owner?._id === currentUserId && (
              <button onClick={() => onDelete(book._id)} className="btn-delete">Poista</button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}


export default BookList;
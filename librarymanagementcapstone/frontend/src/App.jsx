
import { useEffect, useState } from 'react';
import { api } from './api';
import './App.css';

const emptyBook = {
  title: '',
  author: '',
  category: '',
  isbn: '',
  totalCopies: 1,
  availableCopies: 1
};

function App() {
  const [page, setPage] = useState('home');

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('libraryUser'));
    } catch {
      return null;
    }
  });

  const [form, setForm] = useState({
    fullName: '',
    studentId: '',
    email: '',
    phone: '',
    password: '',
    role: 'STUDENT'
  });

  const [login, setLogin] = useState({
    email: '',
    password: '',
    role: 'STUDENT'
  });

  const [bookForm, setBookForm] = useState(emptyBook);
  const [books, setBooks] = useState([]);
  const [issues, setIssues] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadBooks() {
    try {
      setBooks(await api.books(search));
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function loadIssues() {
    try {
      setIssues(await api.issues(
          user?.role === 'STUDENT' ? user.id : undefined
      ));
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function loadReservations() {
    try {
      const data = await api.reservations();
      setReservations(
          user?.role === 'LIBRARIAN'
              ? data
              : data.filter(r => r.userId === user?.id)
      );
    } catch (e) {
      setMessage(e.message);
    }
  }

  useEffect(() => {
    if (page === 'books') {
      loadBooks();
    }

    if (page === 'dashboard' && user) {
      loadBooks();
      loadIssues();
      loadReservations();
    }
  }, [page, user]);

  async function submitRegister(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      const result = await api.register(form);

      setMessage(
          `Account created for ${result.fullName}. Please log in.`
      );

      setLogin({
        email: form.email,
        password: '',
        role: form.role
      });

      setPage('login');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitLogin(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      const result = await api.login(login);

      setUser(result);
      localStorage.setItem(
          'libraryUser',
          JSON.stringify(result)
      );

      setPage('dashboard');
      setMessage(`Welcome, ${result.fullName}`);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('libraryUser');
    setPage('home');
    setMessage('You have logged out.');
  }

  async function submitBook(e) {
    e.preventDefault();
    setBusy(true);

    try {
      await api.addBook(bookForm);
      setBookForm(emptyBook);
      setMessage('Book added.');
      await loadBooks();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function issueBook(bookId) {
    if (!user) {
      setPage('login');
      return;
    }

    if (user.role !== 'STUDENT') {
      setMessage('Only students can request books.');
      return;
    }

    try {
      await api.issueBook({
        userId: user.id,
        bookId
      });

      setMessage(
          'Book request submitted. Waiting for librarian approval.'
      );

      await loadIssues();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function reserveBook(bookId) {
    if (!user) {
      setPage('login');
      return;
    }

    try {
      await api.reserve({
        userId: user.id,
        bookId
      });

      setMessage('Reservation created.');
      await loadReservations();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function returnBook(id) {
    try {
      await api.returnBook(id);
      setMessage(
          'Return request submitted. Waiting for librarian approval.'
      );
      await loadIssues();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function approveIssue(id) {
    try {
      await api.approveIssue(id);
      setMessage('Book issue approved successfully.');
      await loadIssues();
      await loadBooks();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function rejectIssue(id) {
    try {
      await api.rejectIssue(id);
      setMessage('Book request rejected.');
      await loadIssues();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function approveReturn(id) {
    try {
      await api.approveReturn(id);
      setMessage('Book return approved successfully.');
      await loadIssues();
      await loadBooks();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
      <div className="app-shell">

        <header className="topbar">
          <button
              className="brand"
              onClick={() => setPage('home')}
          >
            📚 Library Management System
          </button>

          <nav>
            <button onClick={() => setPage('home')}>
              Home
            </button>

            <button onClick={() => setPage('books')}>
              Books
            </button>

            {user && (
                <button onClick={() => setPage('dashboard')}>
                  Dashboard
                </button>
            )}

            {user ? (
                <button
                    className="primary small"
                    onClick={logout}
                >
                  Logout ({user.fullName})
                </button>
            ) : (
                <button
                    className="primary small"
                    onClick={() => setPage('login')}
                >
                  Login
                </button>
            )}
          </nav>
        </header>

        {message && (
            <div className="notice">
              <span>{message}</span>
              <button onClick={() => setMessage('')}>×</button>
            </div>
        )}

        {page === 'home' && (
            <main>
              <section className="hero">
            <span className="eyebrow">
              READ • LEARN • GROW
            </span>

                <h1>Welcome to your Digital Library</h1>

                <p>
                  Discover books, manage borrowing and keep your
                  learning journey organized.
                </p>

                <div className="hero-actions">
                  <button
                      className="primary"
                      onClick={() => setPage('books')}
                  >
                    Explore books
                  </button>

                  <button
                      className="secondary"
                      onClick={() =>
                          setPage(user ? 'dashboard' : 'register')
                      }
                  >
                    {user ? 'Open dashboard' : 'Create an account'}
                  </button>
                </div>
              </section>

              <section className="stats">
                <article>
                  <strong>{books.length || '—'}</strong>
                  <span>Books in catalogue</span>
                </article>

                <article>
                  <strong>Student</strong>
                  <span>Search and request books</span>
                </article>

                <article>
                  <strong>Librarian</strong>
                  <span>Manage books and issues</span>
                </article>

                <article>
                  <strong>24/7</strong>
                  <span>Browse the catalogue</span>
                </article>
              </section>

              <section className="intro">
                <h2>Library services</h2>
                <p>
                  Search the catalogue, request books, return
                  borrowed books and track reservations.
                </p>
              </section>
            </main>
        )}

        {page === 'login' && (
            <main className="form-wrap">
              <form className="panel" onSubmit={submitLogin}>
                <h1>Library Login</h1>
                <p>Sign in to continue</p>

                <label>
                  Email
                  <input
                      type="email"
                      required
                      value={login.email}
                      onChange={e =>
                          setLogin({
                            ...login,
                            email: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Password
                  <input
                      type="password"
                      required
                      value={login.password}
                      onChange={e =>
                          setLogin({
                            ...login,
                            password: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Role
                  <select
                      value={login.role}
                      onChange={e =>
                          setLogin({
                            ...login,
                            role: e.target.value
                          })
                      }
                  >
                    <option value="STUDENT">Student</option>
                    <option value="LIBRARIAN">Librarian</option>
                  </select>
                </label>

                <button
                    className="primary full"
                    disabled={busy}
                >
                  {busy ? 'Please wait…' : 'Login'}
                </button>

                <p className="form-foot">
                  New student?{' '}
                  <button
                      type="button"
                      className="text-button"
                      onClick={() => setPage('register')}
                  >
                    Register here
                  </button>
                </p>
              </form>
            </main>
        )}

        {page === 'register' && (
            <main className="form-wrap">
              <form className="panel" onSubmit={submitRegister}>
                <h1>Create account</h1>
                <p>Register for library access</p>

                <label>
                  Full name
                  <input
                      required
                      value={form.fullName}
                      onChange={e =>
                          setForm({
                            ...form,
                            fullName: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Student ID
                  <input
                      value={form.studentId}
                      onChange={e =>
                          setForm({
                            ...form,
                            studentId: e.target.value
                          })
                      }
                      placeholder="Optional for librarian"
                  />
                </label>

                <label>
                  Email
                  <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e =>
                          setForm({
                            ...form,
                            email: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Phone
                  <input
                      value={form.phone}
                      onChange={e =>
                          setForm({
                            ...form,
                            phone: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Password (minimum 8 characters)
                  <input
                      type="password"
                      minLength="8"
                      required
                      value={form.password}
                      onChange={e =>
                          setForm({
                            ...form,
                            password: e.target.value
                          })
                      }
                  />
                </label>

                <label>
                  Demo role
                  <select
                      value={form.role}
                      onChange={e =>
                          setForm({
                            ...form,
                            role: e.target.value
                          })
                      }
                  >
                    <option value="STUDENT">Student</option>
                    <option value="LIBRARIAN">
                      Librarian (demo only)
                    </option>
                  </select>
                </label>

                <button
                    className="primary full"
                    disabled={busy}
                >
                  {busy ? 'Please wait…' : 'Register'}
                </button>

                <p className="form-foot">
                  Already registered?{' '}
                  <button
                      type="button"
                      className="text-button"
                      onClick={() => setPage('login')}
                  >
                    Login
                  </button>
                </p>
              </form>
            </main>
        )}

        {page === 'books' && (
            <main className="content">
              <div className="section-head">
                <div>
                  <span className="eyebrow">CATALOGUE</span>
                  <h1>Find a book</h1>
                </div>

                <div className="search">
                  <input
                      placeholder="Search title, author or category"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                  />

                  <button className="primary" onClick={loadBooks}>
                    Search
                  </button>
                </div>
              </div>

              {user?.role === 'LIBRARIAN' && (
                  <form
                      className="panel add-book"
                      onSubmit={submitBook}
                  >
                    <h2>Add a book</h2>

                    <div className="form-grid">
                      <label>
                        Title
                        <input
                            required
                            value={bookForm.title}
                            onChange={e =>
                                setBookForm({
                                  ...bookForm,
                                  title: e.target.value
                                })
                            }
                        />
                      </label>

                      <label>
                        Author
                        <input
                            required
                            value={bookForm.author}
                            onChange={e =>
                                setBookForm({
                                  ...bookForm,
                                  author: e.target.value
                                })
                            }
                        />
                      </label>

                      <label>
                        Category
                        <input
                            value={bookForm.category}
                            onChange={e =>
                                setBookForm({
                                  ...bookForm,
                                  category: e.target.value
                                })
                            }
                        />
                      </label>

                      <label>
                        ISBN
                        <input
                            value={bookForm.isbn}
                            onChange={e =>
                                setBookForm({
                                  ...bookForm,
                                  isbn: e.target.value
                                })
                            }
                        />
                      </label>

                      <label>
                        Total copies
                        <input
                            type="number"
                            min="1"
                            value={bookForm.totalCopies}
                            onChange={e =>
                                setBookForm({
                                  ...bookForm,
                                  totalCopies: Number(e.target.value),
                                  availableCopies: Number(e.target.value)
                                })
                            }
                        />
                      </label>
                    </div>

                    <button
                        className="primary"
                        disabled={busy}
                    >
                      Save book
                    </button>
                  </form>
              )}

              <div className="book-grid">
                {books.map(book => (
                    <article className="book-card" key={book.id}>
                      <div className="book-cover">📖</div>

                      <div className="book-info">
                  <span className="tag">
                    {book.category || 'General'}
                  </span>

                        <h3>{book.title}</h3>
                        <p>by {book.author}</p>

                        <p
                            className={
                              book.availableCopies > 0
                                  ? 'available'
                                  : 'unavailable'
                            }
                        >
                          {book.availableCopies} of {book.totalCopies} available
                        </p>

                        <div className="card-actions">
                          {book.availableCopies > 0 &&
                          user?.role === 'STUDENT' ? (
                              <button
                                  className="primary"
                                  onClick={() => issueBook(book.id)}
                              >
                                Request Book
                              </button>
                          ) : book.availableCopies <= 0 ? (
                              <button
                                  className="secondary"
                                  onClick={() => reserveBook(book.id)}
                              >
                                Reserve
                              </button>
                          ) : !user ? (
                              <button
                                  className="primary"
                                  onClick={() => setPage('login')}
                              >
                                Login to request
                              </button>
                          ) : null}

                          {user?.role === 'LIBRARIAN' && (
                              <button
                                  className="danger"
                                  onClick={async () => {
                                    await api.deleteBook(book.id);
                                    await loadBooks();
                                  }}
                              >
                                Delete
                              </button>
                          )}
                        </div>
                      </div>
                    </article>
                ))}
              </div>

              {books.length === 0 && (
                  <div className="empty">
                    No books found. Librarians can add books after logging in.
                  </div>
              )}
            </main>
        )}

        {page === 'dashboard' && (
            <main className="content">
          <span className="eyebrow">
            {user?.role} DASHBOARD
          </span>

              <h1>Welcome, {user?.fullName}</h1>

              <div className="stats compact">
                <article>
                  <strong>{issues.length}</strong>
                  <span>
                {user?.role === 'LIBRARIAN'
                    ? 'All requests'
                    : 'Your book activities'}
              </span>
                </article>

                <article>
                  <strong>
                    {issues.filter(i => i.status === 'PENDING').length}
                  </strong>
                  <span>Pending issues</span>
                </article>

                <article>
                  <strong>{books.length}</strong>
                  <span>Catalogue books</span>
                </article>
              </div>

              {user?.role === 'LIBRARIAN' && (
                  <div className="panel">
                    <h2>Librarian actions</h2>
                    <p>
                      Review issue requests and return requests.
                      Approve or reject requests below.
                    </p>
                  </div>
              )}

              <h2 className="subheading">
                {user?.role === 'LIBRARIAN'
                    ? 'Book Issue and Return Requests'
                    : 'Your Book Activities'}
              </h2>

              <div className="table-wrap">
                <table>
                  <thead>
                  <tr>
                    <th>Issue ID</th>

                    {user?.role === 'LIBRARIAN' && (
                        <th>Student Name</th>
                    )}

                    <th>Student ID</th>

                    {user?.role === 'LIBRARIAN' && (
                        <th>Email</th>
                    )}

                    <th>Book Name</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                  </thead>

                  <tbody>
                  {issues.map(i => (
                      <tr key={i.id}>
                        <td>{i.id}</td>

                        {user?.role === 'LIBRARIAN' && (
                            <td>{i.studentName || 'N/A'}</td>
                        )}

                        <td>{i.studentId || 'N/A'}</td>

                        {user?.role === 'LIBRARIAN' && (
                            <td>{i.email || 'N/A'}</td>
                        )}

                        <td>{i.bookTitle || 'N/A'}</td>
                        <td>{i.issueDate || '-'}</td>
                        <td>{i.dueDate || '-'}</td>
                        <td>{i.status}</td>

                        <td>
                          {user?.role === 'LIBRARIAN' &&
                              i.status === 'PENDING' && (
                                  <>
                                    <button
                                        className="primary"
                                        onClick={() => approveIssue(i.id)}
                                    >
                                      Approve
                                    </button>

                                    <button
                                        className="danger"
                                        onClick={() => rejectIssue(i.id)}
                                    >
                                      Reject
                                    </button>
                                  </>
                              )}

                          {user?.role === 'LIBRARIAN' &&
                              i.status === 'RETURN_REQUESTED' && (
                                  <button
                                      className="primary"
                                      onClick={() => approveReturn(i.id)}
                                  >
                                    Approve Return
                                  </button>
                              )}

                          {user?.role === 'STUDENT' &&
                              i.status === 'ISSUED' && (
                                  <button
                                      className="secondary"
                                      onClick={() => returnBook(i.id)}
                                  >
                                    Request Return
                                  </button>
                              )}
                        </td>
                      </tr>
                  ))}

                  {issues.length === 0 && (
                      <tr>
                        <td
                            colSpan={
                              user?.role === 'LIBRARIAN' ? 9 : 7
                            }
                        >
                          No book activities found.
                        </td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>

              <h2 className="subheading">Reservations</h2>

              <div className="table-wrap">
                <table>
                  <thead>
                  <tr>
                    <th>Reservation ID</th>
                    <th>Book ID</th>
                    <th>Status</th>
                  </tr>
                  </thead>

                  <tbody>
                  {reservations.map(r => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.bookId}</td>
                        <td>{r.status}</td>
                      </tr>
                  ))}

                  {reservations.length === 0 && (
                      <tr>
                        <td colSpan="3">No reservations found.</td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>
            </main>
        )}

        <footer className="footer">
          Library Management System · Java Full Stack Capstone
        </footer>

      </div>
  );
}

export default App;

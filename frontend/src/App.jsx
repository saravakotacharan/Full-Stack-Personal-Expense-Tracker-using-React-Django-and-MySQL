
import { useState, useEffect } from 'react';
import './App.css';

import Login from './Login';
import Register from './Register';
import AddTransaction from './AddTransaction';
import ResetPassword from './ResetPassword';
import API from './api';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('access_token')
  );

  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotError, setForgotError] = useState('');

  const [activePage, setActivePage] = useState('dashboard');

  const [dashboard, setDashboard] = useState({
    total_income: '0.00',
    total_expenses: '0.00',
    balance: '0.00',
  });

  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterDate, setFilterDate] = useState('');

  const fetchDashboard = async () => {
    try {
      const response = await API.get('dashboard/');
      setDashboard(response.data);
      setError('');
    } catch (err) {
      setError('Unable to load dashboard data.');
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await API.get('transactions/');
      setTransactions(response.data);
    } catch (err) {
      setError('Unable to load transactions.');
    }
  };

  const refreshData = () => {
    fetchDashboard();
    fetchTransactions();
  };

  useEffect(() => {
    if (isLoggedIn) {
      refreshData();
    }
  }, [isLoggedIn]);

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    setForgotMessage('');
    setForgotError('');

    try {
      const response = await API.post('forgot-password/', {
        email: forgotEmail,
      });

      setForgotMessage(response.data.message);
    } catch (err) {
      setForgotError(
        err.response?.data?.error ||
        'Unable to process your request. Please try again.'
      );
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      transaction.category.toLowerCase().includes(search) ||
      (transaction.description || '').toLowerCase().includes(search);

    const matchesType =
      filterType === 'all' ||
      transaction.transaction_type === filterType;

    const matchesDate =
      filterDate === '' || transaction.date === filterDate;

    return matchesSearch && matchesType && matchesDate;
  });

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsLoggedIn(false);
    setActivePage('dashboard');
    setEditingTransaction(null);
    setShowRegister(false);
    setShowForgotPassword(false);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this transaction?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`transactions/${id}/`);
      refreshData();
      alert('Transaction deleted successfully!');
    } catch (err) {
      alert('Unable to delete transaction.');
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction({ ...transaction });
  };

  const handleEditChange = (e) => {
    setEditingTransaction({
      ...editingTransaction,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.patch(
        `transactions/${editingTransaction.id}/`,
        editingTransaction
      );

      setEditingTransaction(null);
      refreshData();
      alert('Transaction updated successfully!');
    } catch (err) {
      alert('Unable to update transaction.');
    }
  };

  // Show Reset Password page when the reset link is opened
  if (window.location.pathname === '/reset-password') {
    return (
      <ResetPassword
        onBackToLogin={() => {
          window.location.href = '/';
        }}
      />
    );
  }

  if (!isLoggedIn) {
    if (showRegister) {
      return (
        <Register
          onBackToLogin={() => setShowRegister(false)}
        />
      );
    }

    if (showForgotPassword) {
      return (
        <div className="login-container">
          <form
            className="login-form"
            onSubmit={handleForgotPassword}
          >
            <h1 className="login-title">Expense Tracker</h1>
            <h2 className="login-heading">Forgot Password</h2>

            <p>Enter your registered email address.</p>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={forgotEmail}
              onChange={(e) => {
                setForgotEmail(e.target.value);
                setForgotMessage('');
                setForgotError('');
              }}
              required
            />

            {forgotMessage && (
              <p className="success">{forgotMessage}</p>
            )}

            {forgotError && (
              <p className="error">{forgotError}</p>
            )}

            <button type="submit">Send Reset Link</button>

            <p>
              Remember your password?{' '}
              <button
                type="button"
                onClick={() => {
                  setShowForgotPassword(false);
                  setForgotMessage('');
                  setForgotError('');
                }}
              >
                Back to Login
              </button>
            </p>
          </form>
        </div>
      );
    }

    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
        onRegister={() => setShowRegister(true)}
        onForgotPassword={() => setShowForgotPassword(true)}
      />
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Expense Tracker</h2>

        <nav>
          <a
            href="#"
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePage('dashboard');
            }}
          >
            Dashboard
          </a>

          <a
            href="#"
            className={activePage === 'transactions' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePage('transactions');
            }}
          >
            Transactions
          </a>

          <a
            href="#"
            className={activePage === 'add' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePage('add');
            }}
          >
            Add Transaction
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleLogout();
            }}
          >
            Logout
          </a>
        </nav>
      </aside>

      <main className="main">
        {activePage === 'dashboard' && (
          <>
            <header>
              <h1>Dashboard</h1>
              <p>Welcome to your expense tracker!</p>
            </header>

            {error && <p className="error">{error}</p>}

            <section className="summary">
              <div className="card income">
                <h3>Total Income</h3>
                <h2>
                  ₹{Number(dashboard.total_income).toLocaleString('en-IN')}
                </h2>
              </div>

              <div className="card expense">
                <h3>Total Expenses</h3>
                <h2>
                  ₹{Number(dashboard.total_expenses).toLocaleString('en-IN')}
                </h2>
              </div>

              <div className="card balance">
                <h3>Available Balance</h3>
                <h2>
                  ₹{Number(dashboard.balance).toLocaleString('en-IN')}
                </h2>
              </div>
            </section>

            <section className="transactions">
              <h2>Recent Transactions</h2>

              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.length > 0 ? (
                    transactions.slice(0, 5).map((transaction) => (
                      <tr key={transaction.id}>
                        <td>{transaction.category}</td>
                        <td>{transaction.transaction_type}</td>
                        <td>
                          ₹{Number(transaction.amount).toLocaleString('en-IN')}
                        </td>
                        <td>{transaction.description || '-'}</td>
                        <td>{transaction.date}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">No transactions found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </>
        )}

        {activePage === 'transactions' && (
          <section className="transactions">
            <h1>All Transactions</h1>

            {error && <p className="error">{error}</p>}

            <div className="filter-section">
              <input
                type="text"
                placeholder="Search category or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Transactions</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />

              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('all');
                  setFilterDate('');
                }}
              >
                Clear Filters
              </button>
            </div>

            <p>
              Showing {filteredTransactions.length} of {transactions.length} transactions
            </p>

            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{transaction.category}</td>
                      <td>{transaction.transaction_type}</td>
                      <td>
                        ₹{Number(transaction.amount).toLocaleString('en-IN')}
                      </td>
                      <td>{transaction.description || '-'}</td>
                      <td>{transaction.date}</td>
                      <td>
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(transaction)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(transaction.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No matching transactions found.</td>
                  </tr>
                )}
              </tbody>
            </table>

            {editingTransaction && (
              <div className="edit-transaction">
                <h2>Edit Transaction</h2>

                <form onSubmit={handleUpdate}>
                  <label>Transaction Type</label>
                  <select
                    name="transaction_type"
                    value={editingTransaction.transaction_type}
                    onChange={handleEditChange}
                    required
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>

                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    value={editingTransaction.category}
                    onChange={handleEditChange}
                    required
                  />

                  <label>Amount</label>
                  <input
                    type="number"
                    name="amount"
                    min="0.01"
                    step="0.01"
                    value={editingTransaction.amount}
                    onChange={handleEditChange}
                    required
                  />

                  <label>Description</label>
                  <textarea
                    name="description"
                    value={editingTransaction.description || ''}
                    onChange={handleEditChange}
                  />

                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={editingTransaction.date}
                    onChange={handleEditChange}
                    required
                  />

                  <button type="submit">Update Transaction</button>

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setEditingTransaction(null)}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}
          </section>
        )}

        {activePage === 'add' && (
          <AddTransaction
            onTransactionAdded={() => {
              refreshData();
              setActivePage('dashboard');
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;

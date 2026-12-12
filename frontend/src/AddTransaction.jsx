
import { useState } from 'react';
import API from './api';

function AddTransaction({ onTransactionAdded }) {
  const [formData, setFormData] = useState({
    transaction_type: 'income',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await API.post('transactions/', formData);

      setMessage('Transaction added successfully!');

      setFormData({
        transaction_type: 'income',
        category: '',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });

      onTransactionAdded();
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : 'Unable to add transaction. Please try again.'
      );
    }
  };

  return (
    <div className="add-transaction">
      <h2>Add New Transaction</h2>

      <form onSubmit={handleSubmit}>
        <label>Transaction Type</label>
        <select
          name="transaction_type"
          value={formData.transaction_type}
          onChange={handleChange}
          required
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <label>Category</label>
        <input
          type="text"
          name="category"
          placeholder="Example: Salary, Food, Shopping"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter description"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Transaction</button>
      </form>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default AddTransaction;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Expenses() {
  const { tripId } = useParams();

  const [participants, setParticipants] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);

  const [person, setPerson] = useState({ name: "", email: "" });
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    paidBy: "",
    category: "Food",
  });

  /* LOAD EXISTING TRIP DATA */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/trips/${tripId}`)
      .then((res) => {
        setParticipants(res.data.participants || []);
        setExpenses(res.data.expenses || []);
      })
      .catch(() => alert("Failed to load trip expenses"));
  }, [tripId]);

  /* ADD PARTICIPANT */
  const addParticipant = () => {
    if (!person.name || !person.email) return;
    setParticipants([...participants, person]);
    setPerson({ name: "", email: "" });
  };

  /* ADD EXPENSE */
  const addExpense = () => {
    if (!expense.title || !expense.amount || !expense.paidBy) return;
    setExpenses([...expenses, expense]);
    setExpense({
      title: "",
      amount: "",
      paidBy: "",
      category: "Food",
    });
  };

  /* SAVE TO DATABASE */
  const saveExpenses = async () => {
    try {
      setSaving(true);
      await axios.put(
        `http://localhost:5000/api/trips/${tripId}/expenses`,
        { participants, expenses }
      );
      alert("Expenses saved successfully ✅");
    } catch {
      alert("Failed to save expenses");
    } finally {
      setSaving(false);
    }
  };

  /* CALCULATIONS */
  const totalAmount = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );

  const splitAmount =
    participants.length > 0
      ? totalAmount / participants.length
      : 0;

  /* SPLITWISE-STYLE CALCULATION */
  const payments = participants.map((p) => {
    const paid = expenses
      .filter((e) => e.paidBy === p.name)
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const balance = paid - splitAmount;

    return {
      name: p.name,
      email: p.email,
      paid,
      balance,
    };
  });

  /* SEND EXPENSE SUMMARY MAIL */
  const sendExpenseMail = async () => {
    if (participants.length === 0 || expenses.length === 0) {
      alert("Add participants and expenses first");
      return;
    }

    try {
      setSending(true);

      await axios.post("http://localhost:5000/api/expenses/send", {
        participants,
        expenses,
        total: totalAmount,
        split: splitAmount,
        settlement: payments,
      });

      alert("Expense summary sent to all participants 📧");
    } catch {
      alert("Failed to send expense email");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* 🔙 BACK BUTTON – CORRECT POSITION */}
      <div className="max-w-5xl mx-auto px-10 mt-6">
        <BackButton label="Back to Dashboard" />
      </div>

      <div className="p-10 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Trip Expenses 💰
        </h1>

        {/* PARTICIPANTS */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            Participants
          </h2>

          <div className="flex gap-4 mb-3">
            <input
              placeholder="Name"
              value={person.name}
              onChange={(e) =>
                setPerson({ ...person, name: e.target.value })
              }
              className="p-3 border rounded w-1/3"
            />
            <input
              placeholder="Email"
              value={person.email}
              onChange={(e) =>
                setPerson({ ...person, email: e.target.value })
              }
              className="p-3 border rounded w-1/3"
            />
            <button
              onClick={addParticipant}
              className="px-6 bg-indigo-600 text-white rounded"
            >
              Add
            </button>
          </div>

          <ul className="list-disc ml-6">
            {participants.map((p, i) => (
              <li key={i}>
                {p.name} ({p.email})
              </li>
            ))}
          </ul>
        </div>

        {/* EXPENSES */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-3">
            Expenses
          </h2>

          <div className="grid md:grid-cols-5 gap-3 mb-4">
            <input
              placeholder="Title"
              value={expense.title}
              onChange={(e) =>
                setExpense({ ...expense, title: e.target.value })
              }
              className="p-3 border rounded"
            />

            <input
              type="number"
              placeholder="Amount"
              value={expense.amount}
              onChange={(e) =>
                setExpense({ ...expense, amount: e.target.value })
              }
              className="p-3 border rounded"
            />

            <select
              value={expense.category}
              onChange={(e) =>
                setExpense({ ...expense, category: e.target.value })
              }
              className="p-3 border rounded"
            >
              <option>Food</option>
              <option>Hotel</option>
              <option>Cab</option>
              <option>Shopping</option>
              <option>Other</option>
            </select>

            <select
              value={expense.paidBy}
              onChange={(e) =>
                setExpense({ ...expense, paidBy: e.target.value })
              }
              className="p-3 border rounded"
            >
              <option value="">Paid By</option>
              {participants.map((p, i) => (
                <option key={i} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>

            <button
              onClick={addExpense}
              className="px-4 bg-green-600 text-white rounded"
            >
              Add
            </button>
          </div>

          <ul className="list-disc ml-6">
            {expenses.map((e, i) => (
              <li key={i}>
                {e.title} – ₹{e.amount} ({e.category}) paid by{" "}
                {e.paidBy}
              </li>
            ))}
          </ul>
        </div>

        {/* SUMMARY */}
        <div className="p-6 border rounded-xl bg-gray-100 mb-6">
          <h2 className="text-xl font-semibold mb-3">
            Summary
          </h2>
          <p>Total Expense: ₹{totalAmount}</p>
          <p>
            Split Per Person: ₹{splitAmount.toFixed(2)}
          </p>
        </div>

        {/* SETTLEMENT */}
        <div className="p-6 border rounded-xl bg-white mb-8">
          <h2 className="text-xl font-semibold mb-3">
            Settlement 💸
          </h2>

          <ul className="space-y-2">
            {payments.map((p, i) => (
              <li key={i}>
                {p.balance > 0 && (
                  <span className="text-green-600">
                    {p.name} gets ₹
                    {p.balance.toFixed(2)}
                  </span>
                )}
                {p.balance < 0 && (
                  <span className="text-red-600">
                    {p.name} owes ₹
                    {Math.abs(p.balance).toFixed(2)}
                  </span>
                )}
                {p.balance === 0 && (
                  <span className="text-gray-600">
                    {p.name} is settled
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={saveExpenses}
            disabled={saving}
            className="px-8 py-4 bg-indigo-600 text-white rounded-xl text-lg"
          >
            {saving ? "Saving..." : "Save Expenses"}
          </button>

          <button
            onClick={sendExpenseMail}
            disabled={sending}
            className="px-8 py-4 bg-green-600 text-white rounded-xl text-lg"
          >
            {sending ? "Sending..." : "Send Expense Mail 📧"}
          </button>
        </div>
      </div>
    </>
  );
}

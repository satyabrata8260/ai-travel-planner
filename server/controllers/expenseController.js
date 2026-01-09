const sendEmail = require("../utils/sendEmail");

exports.sendExpenseMail = async (req, res) => {
  try {
    const { participants, expenses, total, split } = req.body;

    const emails = participants.map((p) => p.email);

    let message = `Trip Expense Summary\n\n`;

    expenses.forEach((e) => {
      message += `${e.title} - ₹${e.amount} (${e.category}) paid by ${e.paidBy}\n`;
    });

    message += `\nTotal Expense: ₹${total}`;
    message += `\nSplit Per Person: ₹${split}`;

    await sendEmail({
      to: emails,
      subject: "Trip Expense Summary",
      text: message,
    });

    res.json({ message: "Expense summary sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Mail failed" });
  }
};

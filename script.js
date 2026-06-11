Pi.init({ version: "2.0", sandbox: true });

document.getElementById("login").onclick = async function() {
  try {
    const auth = await Pi.authenticate(['username', 'payments'], onIncompletePaymentFound);
    document.getElementById("user").innerText = "Xin chào: " + auth.user.username;
  } catch (err) {
    alert("Lỗi: " + err);
  }
};

function onIncompletePaymentFound(payment) {
  console.log("Payment chưa xong:", payment);
}

function calculate() {
  let income = parseFloat(document.getElementById("income").value) || 0;
  let gst = (parseFloat(document.getElementById("gst").value) || 0) / 100;
  let fee = (parseFloat(document.getElementById("fee").value) || 0) / 100;

  let totalWithGST = income * (1 + gst);
  let finalPrice = totalWithGST / (1 - fee);

  let razorpayFee = finalPrice * fee;
  let gstAmount = income * gst;
  let net = finalPrice - razorpayFee - gstAmount;

  document.getElementById("finalPrice").innerText = "₹" + Math.round(finalPrice);
  document.getElementById("rpFee").innerText = Math.round(razorpayFee);
  document.getElementById("gstAmt").innerText = Math.round(gstAmount);
  document.getElementById("net").innerText = Math.round(net);
}

calculate();

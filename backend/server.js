const handlePayment = async () => {
  if (total <= 0) {
    alert("Cart is empty ❌");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: total }),
    });

    const order = await res.json();

    if (!order.id) {
      throw new Error("Order not created");
    }

    const options = {
      key: "rzp_test_SdtYtvm0yD0a6X",
      amount: order.amount,
      currency: "INR",
      name: "MyStore",
      order_id: order.id,

      handler: function () {
        alert("Payment Successful ✅");
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  } catch (error) {
    console.error(error);
    alert("Payment Failed ❌");
  }
};
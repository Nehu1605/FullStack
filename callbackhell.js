getUser(userId, (user) => {
  getCart(user.id, (cart) => {
    processPayment(cart, (payment) => {
      sendConfirmation(payment, (receipt) => {
        console.log("Order complete:", receipt);
      }, (emailError) => {
        console.error("Failed to send email");
      });
    }, (paymentError) => {
      console.error("Payment failed");
    });
  }, (cartError) => {
    console.error("Could not load cart");
  });
});

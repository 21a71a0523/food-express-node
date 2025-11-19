let isCardView = false; // Track view mode

// Fetch and display user orders
fetch('/api/user/orders')
  .then(response => response.json())
  .then(orders => {
    const container = document.getElementById('orders-container');
    if (orders.length === 0) {
      container.innerHTML = '<p class="text-center no-orders">No orders found.</p>';
      return;
    }
    renderOrders(orders, isCardView);
  })
  .catch(error => {
    document.getElementById('orders-container').innerHTML = '<p class="text-center error-text">Error loading orders.</p>';
    console.error('Error fetching orders:', error);
  });

// Toggle view on mobile
document.getElementById('toggle-view').addEventListener('click', () => {
  isCardView = !isCardView;
  const button = document.getElementById('toggle-view');
  button.textContent = isCardView ? 'Switch to Table View' : 'Switch to Card View';
  // Re-fetch orders
  fetch('/api/user/orders')
    .then(response => response.json())
    .then(orders => renderOrders(orders, isCardView));
});

function renderOrders(orders, cardView) {
  const container = document.getElementById('orders-container');
  if (cardView) {
    // Card view for mobile
    let cardsHTML = '<div class="row">';
    orders.forEach(order => {
      cardsHTML += `
        <div class="col-12 mb-3">
          <div class="order-card card p-3">
            <h5>Order ID: ${order._id}</h5>
            <p><strong>Items:</strong> ${order.cart_data}</p>
            <p><strong>Subtotal:</strong> $${order.subtotal.toFixed(2)}</p>
            <p><strong>Tax:</strong> $${order.tax.toFixed(2)}</p>
            <p><strong>Delivery Fee:</strong> $${order.delivery_fee.toFixed(2)}</p>
            <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Date:</strong> ${order.created_at}</p>
          </div>
        </div>
      `;
    });
    cardsHTML += '</div>';
    container.innerHTML = cardsHTML;
  } else {
    // Table view
    let tableHTML = `
      <div class="table-responsive">
        <table class="table table-striped table-hover">
          <thead class="table-header">
            <tr>
              <th>Order ID</th>
              <th>Items</th>
              <th>Subtotal</th>
              <th>Tax</th>
              <th>Delivery Fee</th>
              <th>Total</th>
              <th>Status</th>
              <th>Order Date</th>
            </tr>
          </thead>
          <tbody>
    `;
    orders.forEach(order => {
      tableHTML += `
        <tr>
          <td>${order._id}</td>
          <td>${order.cart_data}</td>
          <td>$${order.subtotal.toFixed(2)}</td>
          <td>$${order.tax.toFixed(2)}</td>
          <td>$${order.delivery_fee.toFixed(2)}</td>
          <td>$${order.total.toFixed(2)}</td>
          <td>${order.status}</td>
          <td>${order.created_at}</td>
        </tr>
      `;
    });
    tableHTML += '</tbody></table></div>';
    container.innerHTML = tableHTML;
  }
}
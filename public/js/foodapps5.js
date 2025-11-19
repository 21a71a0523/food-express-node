const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce, mozzarella, and fresh basil",
        price: 12.99,
        category: "Pizza",
        image: "https://cdn.loveandlemons.com/wp-content/uploads/2019/09/margherita-pizza.jpg",
        rating: 4.8,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni pizza with extra cheese and spicy seasoning",
        price: 13.99,
        category: "Pizza",
        image: "https://static.vecteezy.com/system/resources/previews/022/994/045/non_2x/the-pepperoni-pizza-and-a-piece-of-streched-cheese-pizza-with-ai-generated-free-photo.jpg",
        rating: 4.7,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 3,
        name: "BBQ Chicken Pizza",
        description: "Grilled chicken, BBQ sauce, red onions, mozzarella, cilantro",
        price: 14.99,
        category: "Pizza",
        image: "https://www.licious.in/blog/wp-content/uploads/2020/12/BBQ-Chicken-Pizza-750x750.jpg",
        rating: 4.6,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 4,
        name: "Veggie Delight Pizza",
        description: "Tomatoes, bell peppers, onions, mushrooms, black olives",
        price: 11.99,
        category: "Pizza",
        image: "https://popmenucloud.com/cdn-cgi/image/width=1200,height=1200,fit=scale-down,format=auto,quality=60/eonsaimp/44fba65a-2060-477e-a622-b4948a5383f1",
        rating: 4.5,
        prepTime: "20-25 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 5,
        name: "Hawaiian Pizza",
        description: "Ham, pineapple, mozzarella, and tomato sauce",
        price: 13.49,
        category: "Pizza",
        image: "https://www.jessicagavin.com/wp-content/uploads/2020/07/hawaiian-pizza-16-1024x1536.jpg",
        rating: 4.4,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 6,
        name: "Meat Pizza",
        description: "Pepperoni, sausage, ham, bacon, mozzarella, tomato sauce",
        price: 15.99,
        category: "Pizza",
        image: "https://tse1.mm.bing.net/th/id/OIP.IryCRaahTJArKySh-ehQKwHaE8?pid=Api&P=0&h=180",
        rating: 4.7,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 7,
        name: "Cheese Burst Pizza",
        description: "Extra cheesy pizza with molten cheese crust",
        price: 14.49,
        category: "Pizza",
        image: "https://i.pinimg.com/736x/1f/84/b6/1f84b651988ff02201c3e2fdcc51dd77--dominos-food-reviews.jpg",
        rating: 4.9,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 8,
        name: "French Bread Pizza",
        description: "French bread sliced lengthwise, tomato sauce, cheese, pepperoni",
        price: 12.99,
        category: "Pizza",
        image: "https://www.cook2eatwell.com/wp-content/uploads/2018/06/french-bread-pizza-image-1-1024x1024.jpg",
        rating: 4.8,
        prepTime: "20-25 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 9,
        name: "Kebab Pizza",
        description: "Tomato sauce, cheese, sliced kebab meat, yogurt sauce",
        price: 12.99,
        category: "Pizza",
        image: "https://www.unileverfoodsolutions.pl/dam/global-ufs/mcos/NEE/calcmenu/recipes/PL-recipes/general/pizza-wega%C5%84ska-kebab/main-header.jpg",
        rating: 4.8,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 10,
        name: "Four Cheese Pizza",
        description: "Blend of mozzarella, cheddar, parmesan, and gouda cheese",
        price: 14.99,
        category: "Pizza",
        image: "https://tse2.mm.bing.net/th/id/OIP.aREg0EVPV8WFKUV3nGyXxgHaHa?pid=Api&P=0&h=180",
        rating: 4.9,
        prepTime: "25-30 min",
        restaurant: "Pizza Palace"
    },

    {
        id: 11,
        name: "Double Cheeseburger",
        description: "Two beef patties with cheese, lettuce, tomato, and special sauce",
        price: 9.99,
        category: "Burgers",
        image: "https://1.bp.blogspot.com/_ilXHL_b-fEY/TAagLShLQKI/AAAAAAAAAmI/_IHNv6C5pfI/s1600/dennys-double-cheeseburger.jpg",
        rating: 4.6,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 12,
        name: "BBQ Bacon Burger",
        description: "Juicy beef patty with bacon, cheddar cheese, and BBQ sauce",
        price: 11.99,
        category: "Burgers",
        image: "https://thumbs.dreamstime.com/z/delicious-burger-mouth-watering-hamburger-vegetables-grilled-beef-steak-bbq-becon-breathe-taking-cheese-extravaganza-305144963.jpg",
        rating: 4.6,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 13,
        name: "Classic Burger",
        description: "lettuce, tomato, onion, pickles, cheese",
        price: 8.99,
        category: "Burgers",
        image: "http://www.tasteandflavors.com/wp-content/uploads/2020/05/CLASSIC-BURGER.jpg",
        rating: 4.5,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 14,
        name: "Chicken Burger",
        description: "Crispy chicken breast, lettuce, mayo, pickles",
        price: 9.49,
        category: "Burgers",
        image: "https://www.kitchensanctuary.com/wp-content/uploads/2019/08/Crispy-Chicken-Burger-square-FS-4518.jpg",
        rating: 4.4,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 15,
        name: "Mushroom Swiss Burger",
        description: "Beef patty with sautéed mushrooms, swiss cheese, garlic aioli",
        price: 11.49,
        category: "Burgers",
        image: "https://tse4.mm.bing.net/th/id/OIP.Jqhoenez4y9sM2ahgAEF3AHaEK?pid=Api&P=0&h=180",
        rating: 4.7,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 16,
        name: "Veggie Burger",
        description: "Grilled vegetable patty, lettuce, tomato, vegan mayo",
        price: 9.99,
        category: "Burgers",
        image: "https://i.pinimg.com/originals/33/7e/3b/337e3bb6249b79ad8a65bbf65a8c16fe.jpg",
        rating: 4.3,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 17,
        name: "Fish Fillet Burger",
        description: "Crispy fish fillet, tartar sauce, lettuce, cheddar cheese",
        price: 10.49,
        category: "Burgers",
        image: "https://3.bp.blogspot.com/-UM5E69x0W1w/WgU7hJgQO7I/AAAAAAAAE6Y/72WM1D95ZWQJWLyONet_AjDvhAHtzpPzACLcBGAs/s1600/2.jpg",
        rating: 4.6,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 18,
        name: "Spicy Jalapeno Burger",
        description: "Beef patty, jalapeños, pepper jack cheese, spicy sauce",
        price: 11.29,
        category: "Burgers",
        image: "https://www.thespruceeats.com/thmb/uY4o_ETlffwygLUuN5WHFkzWsu4=/1999x1499/filters:fill(auto,1)/GettyImages-137866480-95aa164bd1474e61883d85ac53cd954b.jpg",
        rating: 4.5,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 19,
        name: "Turkey Burger",
        description: "Lean turkey patty with avocado, lettuce, tomato",
        price: 10.99,
        category: "Burgers",
        image: "https://tse1.mm.bing.net/th/id/OIP.ZKNRJZjk___c0h1DtAZNZQHaFj?pid=Api&P=0&h=180",
        rating: 4.4,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },
    {
        id: 20,
        name: "Cheddar Bacon Burger",
        description: "Beef patty, crispy bacon, sharp cheddar, lettuce",
        price: 11.99,
        category: "Burgers",
        image: "https://www.meatloafandmelodrama.com/wp-content/uploads/2017/05/Jalapeno-bacon-cheddar-burgers-with-bbq.jpg",
        rating: 4.8,
        prepTime: "15-20 min",
        restaurant: "Burger Barn"
    },

    {
        id: 21,
        name: "Chicken Tikka Masala",
        description: "Tender chicken in rich tomato and cream sauce with basmati rice",
        price: 14.99,
        category: "Asian",
        image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Tikka-Masala-min.jpg",
        rating: 4.7,
        prepTime: "20-25 min",
        restaurant: "Spice Garden"
    },
    {
        id: 22,
        name: "California Roll",
        description: "Fresh crab, avocado, and cucumber wrapped in nori and rice",
        price: 8.99,
        category: "Asian",
        image: "/img/.jpg",
        rating: 4.5,
        prepTime: "15-20 min",
        restaurant: "Tokyo Sushi"
    },
    {
        id: 23,
        name: "Kung Pao Chicken",
        description: "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers",
        price: 13.99,
        category: "Asian",
        image: "https://www.onceuponachef.com/images/2018/05/Kung-Pao-Chicken-19.jpg",
        rating: 4.6,
        prepTime: "20-25 min",
        restaurant: "Spice Garden"
    },
    {
        id: 24,
        name: "Pad Thai",
        description: "Stir-fried rice noodles with shrimp, peanuts, egg, bean sprouts",
        price: 12.99,
        category: "Asian",
        image: "https://4.bp.blogspot.com/-Uliqa_0PYdk/WpR1yK7KYDI/AAAAAAAAGVU/fCst_ZSRI80UegtFUMfhlXRLbgl-Pg4nwCLcBGAs/s1600/fullsizeoutput_44c9.jpeg",
        rating: 4.7,
        prepTime: "20-25 min",
        restaurant: "Thai House"
    },
    {
        id: 25,
        name: "Sushi Platter",
        description: "Assortment of fresh sushi rolls with soy sauce and wasabi",
        price: 18.99,
        category: "Asian",
        image: "http://shujisushi.com.au/images/Vegetarian-Sushi-Platter-1467011210JMl7L.jpg",
        rating: 4.9,
        prepTime: "25-30 min",
        restaurant: "Tokyo Sushi"
    },
    {
        id: 26,
        name: "General Tso’s Chicken",
        description: "Sweet and spicy deep-fried chicken with broccoli",
        price: 13.49,
        category: "Asian",
        image: "https://bigoven-res.cloudinary.com/image/upload/general-tsos-chicken-39e196.jpg",
        rating: 4.6,
        prepTime: "20-25 min",
        restaurant: "Spice Garden"
    },
    {
        id: 27,
        name: "Ramen Bowl",
        description: "Japanese ramen with pork, egg, vegetables, and broth",
        price: 11.99,
        category: "Asian",
        image: "https://tse4.mm.bing.net/th/id/OIP.x30TjZr4tIZrWMr0LqSaQAAAAA?pid=Api&P=0&h=180",
        rating: 4.8,
        prepTime: "25-30 min",
        restaurant: "Tokyo Sushi"
    },
    {
        id: 28,
        name: "Fried Rice",
        description: "Classic Asian fried rice with eggs, vegetables, and soy sauce",
        price: 9.99,
        category: "Asian",
        image: "https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/delish-fried-rice-020-1543875572.jpg",
        rating: 4.5,
        prepTime: "15-20 min",
        restaurant: "Spice Garden"
    },
    {
        id: 29,
        name: "Dim Sum",
        description: "Assorted dumplings with dipping sauces",
        price: 10.49,
        category: "Asian",
        image: "https://cdn.foodism.to/embedded_full/5df90d2ff3033.jpeg",
        rating: 4.7,
        prepTime: "15-20 min",
        restaurant: "Dim Sum House"
    },
    {
        id: 30,
        name: "Teriyaki Salmon",
        description: "Grilled salmon glazed with teriyaki sauce",
        price: 15.99,
        category: "Asian",
        image: "https://tse2.mm.bing.net/th/id/OIP.iJMIq2b0LU5TP4wahUhmQwHaLH?pid=Api&P=0&h=180",
        rating: 4.8,
        prepTime: "20-25 min",
        restaurant: "Tokyo Sushi"
    },
        {
        id: 31,
        name: "Tiramisu",
        description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream",
        price: 7.99,
        category: "Desserts",
        image: "https://tse4.mm.bing.net/th/id/OIP.KaWkBim_9-7tuug9QG2kpAHaFr?pid=Api",
        rating: 4.8,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 32,
        name: "New York Cheesecake",
        description: "Rich and creamy cheesecake with a graham cracker crust",
        price: 8.49,
        category: "Desserts",
        image: "https://www.lilvienna.com/wp-content/uploads/Recipe-creamy-New-York-Cheesecake.jpg",
        rating: 4.9,
        prepTime: "10-15 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 33,
        name: "Brownie Sundae",
        description: "Warm brownie topped with vanilla ice cream and hot fudge",
        price: 6.49,
        category: "Desserts",
        image: "http://media.longhornsteakhouse.com/en_us/images/product/d-ultimate-brownie-sundae-dpv.jpg",
        rating: 4.7,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 34,
        name: "Strawberry Shortcake",
        description: "Layers of sponge cake with whipped cream and fresh strawberries",
        price: 7.49,
        category: "Desserts",
        image: "https://tse4.mm.bing.net/th/id/OIP.lF2JoPrJp2KiguSdI01GsQHaE8?pid=Api&P=0&h=180",
        rating: 4.8,
        prepTime: "10-15 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 35,
        name: "Macarons",
        description: "Colorful French almond meringue cookies with cream filling",
        price: 5.99,
        category: "Desserts",
        image: "https://www.jolie.de/sites/default/files/styles/facebook/public/images/2018/01/08/macarons-selber-machen-rezept.jpg?itok=yip3e_S2",
        rating: 4.6,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 36,
        name: "Fruit Tart",
        description: "Buttery crust filled with custard and topped with fresh fruits",
        price: 6.99,
        category: "Desserts",
        image: "https://www.thespruceeats.com/thmb/pdcYL6BFOUDealpkfkr9Sj55yYg=/5685x3790/filters:fill(auto,1)/fruit-tart-with-pastry-cream-filling-995161-hero-01-a6387da992cf4465953df05ff867e4c7.jpg",
        rating: 4.7,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 37,
        name: "Ice Cream Sundae",
        description: "Scoops of ice cream with toppings of choice: chocolate, caramel, nuts",
        price: 5.49,
        category: "Desserts",
        image: "https://assets.rebelmouse.io/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLnJibC5tcy8yMTkxOTU2Ny9vcmlnaW4uanBnIiwiZXhwaXJlc19hdCI6MTYyMDgzNzcyMn0.l2bfmmZ3xQUulZTymVXvDZm9z5kuZIOa5RAt3EyCbTU/img.jpg?width=980",
        rating: 4.5,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 38,
        name: "Banana Split",
        description: "Banana with scoops of ice cream, chocolate syrup, and whipped cream",
        price: 6.99,
        category: "Desserts",
        image: "https://www.momontimeout.com/wp-content/uploads/2021/07/banana-split-square.jpeg",
        rating: 4.6,
        prepTime: "5-10 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 39,
        name: "Panna Cotta",
        description: "Italian creamy dessert served with berry coulis",
        price: 7.29,
        category: "Desserts",
        image: "https://tse1.mm.bing.net/th/id/OIP.7pzUMlC43Mkkpov2MUpqkAHaE8?pid=Api&P=0&h=180",
        rating: 4.8,
        prepTime: "10-15 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 40,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center, served with vanilla ice cream",
        price: 6.99,
        category: "Desserts",
        image: "https://gimmedelicious.com/wp-content/uploads/2020/01/Chocolate-Molten-Lava-Cakes-2-3.jpg",
        rating: 4.9,
        prepTime: "10-15 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 41,
        name: "French Fries",
        description: "Crispy golden fries, perfect with burgers",
        price: 4.99,
        category: "Sides",
        image: "/img/french-fries.jpg",  // Corrected: Web path
        rating: 4.5,
        prepTime: "10-15 min",
        restaurant: "Burger Barn"
    },
    {
        id: 42,
        name: "Garlic Bread",
        description: "Toasty bread with garlic butter, great with pizza",
        price: 3.99,
        category: "Sides",
        image: "/img/Garlic-Bread.jpg",  // Corrected: Web path (renamed for consistency)
        rating: 4.6,
        prepTime: "5-10 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 43,
        name: "Soda",
        description: "Refreshing carbonated drink, choose your flavor",
        price: 2.49,
        category: "Sides",
        image: "/img/soda.png",  // Corrected: Web path
        rating: 4.2,
        prepTime: "Instant",
        restaurant: "General"
    },
    {
        id: 44,
        name: "Chicken Wings",
        description: "Spicy fried chicken wings, pairs well with pizza",
        price: 7.99,
        category: "Sides",
        image: "/img/chicken-wings.jpg",  // Corrected: Web path
        rating: 4.7,
        prepTime: "15-20 min",
        restaurant: "Pizza Palace"
    },
    {
        id: 45,
        name: "Spring Rolls",
        description: "Crispy vegetable spring rolls, ideal with Asian dishes",
        price: 5.49,
        category: "Sides",
        image: "/img/spring-rolls.jpg",  // Corrected: Web path
        rating: 4.4,
        prepTime: "10-15 min",
        restaurant: "Spice Garden"
    },
    {
        id: 46,
        name: "Green Tea",
        description: "Traditional green tea, complements Asian cuisine",
        price: 2.99,
        category: "Sides",
        image: "/img/Green-Tea.png",  // Corrected: Web path (renamed for consistency)
        rating: 4.3,
        prepTime: "5 min",
        restaurant: "Thai House"
    },
    {
        id: 47,
        name: "Coffee",
        description: "Hot brewed coffee, perfect with desserts",
        price: 3.49,
        category: "Sides",
        image: "/img/coffee.jpg",  // Corrected: Web path
        rating: 4.5,
        prepTime: "5 min",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        id: 48,
        name: "Cola",
        description: "Classic cola drink, refreshing with burgers",
        price: 2.49,
        category: "Sides",
        image: "/img/coco-cola.jpg",  // Corrected: Web path (renamed for consistency)
        rating: 4.2,
        prepTime: "Instant",
        restaurant: "Burger Barn"
    },
    {
        id: 49,
        name: "Onion Rings",
        description: "Crispy battered onion rings, burger sidekick",
        price: 5.99,
        category: "Sides",
        image: "/img/onion-rings.jpg",  // Corrected: Web path
        rating: 4.6,
        prepTime: "10-15 min",
        restaurant: "Burger Barn"
    }
];


let cart = [];
let currentFilter = 'all';
let timerInterval;

// DOM Elements
const cartButton = document.getElementById('cart-button');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const emptyCart = document.getElementById('empty-cart');
const cartSummary = document.getElementById('cart-summary');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const deliveryFeeEl = document.getElementById('delivery-fee');
const checkoutBtn = document.getElementById('checkout-btn');
const foodItemsContainer = document.getElementById('food-items-container');
const filterButtons = document.querySelectorAll('.filter-btn');

// Checkout & Payment Elements
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const paymentModal = document.getElementById('payment-modal');
const closePayment = document.getElementById('close-payment');
const paymentTimer = document.getElementById('payment-timer');
const paymentMethods = document.querySelectorAll('.payment-method');
const paymentForm = document.getElementById('payment-form');
const paymentConfirmBtn = document.getElementById('payment-confirm-btn');


// --- Cart Functions ---
function addToCart(itemId) {
  const item = foodItems.find(food => food.id === itemId);
  if (!item) return;

  const cartItem = cart.find(ci => ci.id === itemId);
  if (cartItem) cartItem.quantity++;
  else cart.push({...item, quantity:1});

  updateCart();
  openCart();
}

function removeFromCart(itemId) {
  const index = cart.findIndex(ci => ci.id === itemId);
  if (index === -1) return;
  if (cart[index].quantity > 1) cart[index].quantity--;
  else cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    emptyCart.style.display = 'block';
    cartItems.innerHTML = '';
  } else {
    emptyCart.style.display = 'none';
    cartItems.innerHTML = '';
    cart.forEach(item => {
      const cartItemDiv = document.createElement('div');
      cartItemDiv.className = 'cart-item';
      cartItemDiv.innerHTML = `
        <div><strong>${item.name}</strong><br><small>$${item.price.toFixed(2)} × ${item.quantity}</small></div>
        <div>
          <button onclick="removeFromCart(${item.id})">-</button>
          <button onclick="addToCart(${item.id})">+</button>
        </div>
      `;
      cartItems.appendChild(cartItemDiv);
    });
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = cart.length > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTax.textContent = `$${tax.toFixed(2)}`;
  deliveryFeeEl.textContent = `$${deliveryFee.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;

  cartSummary.classList.remove('hidden');
}


const paymentMethodModal = document.getElementById('payment-method-modal');
const paymentMethodTitle = document.getElementById('payment-method-title');
const closeMethod = document.getElementById('close-method');
const methodForm = document.getElementById('method-form');
const methodConfirmBtn = document.getElementById('method-confirm-btn');

let checkoutData = {};

// Open specific payment modal when clicked
paymentMethods.forEach(method => {
  method.addEventListener('click', () => {
    const selectedMethod = method.dataset.method;
    openPaymentMethodModal(selectedMethod);
  });
});

function openPaymentMethodModal(method) {
  paymentModal.classList.remove('active');
  paymentMethodModal.classList.add('active');

  let html = '';
  switch (method) {
    case 'debit':
    case 'credit':
      paymentMethodTitle.textContent = method === 'debit' ? 'Debit Card Payment' : 'Credit Card Payment';
      html = `
        <label>Card Number</label>
        <input type="text" id="card-number" placeholder="1234 5678 9012 3456" required>
        <label>Name on Card</label>
        <input type="text" id="name" placeholder="John Doe" required>
        <label>Expiry (MM/YY)</label>
        <input type="text" id="expiry" placeholder="09/27" required>
        <label>CVV</label>
        <input type="text" id="cvv" placeholder="123" required>
      `;
      break;
    case 'upi':
      paymentMethodTitle.textContent = 'UPI Payment';
      html = `
        <label>UPI ID</label>
        <input type="text" id="upi-id" placeholder="example@upi" required>
      `;
      break;
    case 'netbanking':
      paymentMethodTitle.textContent = 'Net Banking';
      html = `
        <label>Select Bank</label>
        <select id="bank" required>
          <option value="">Choose Bank</option>
          <option value="SBI">State Bank of India</option>
          <option value="HDFC">HDFC Bank</option>
          <option value="ICICI">ICICI Bank</option>
        </select>
        <label>Username</label>
        <input type="text" id="username" placeholder="Your Username" required>
      `;
      break;
  }

  methodForm.innerHTML = html;
  paymentTimer.style.display = 'block';
  startPaymentTimer(10 * 60);
}

function startPaymentTimer(seconds) {
  let remaining = seconds;
  timerInterval = setInterval(() => {
    const minutes = Math.floor(remaining / 60);
    const secs = remaining % 60;
    paymentTimer.textContent = `Time Remaining: ${minutes}:${secs.toString().padStart(2, '0')}`;
    remaining--;
    if (remaining < 0) {
      clearInterval(timerInterval);
      alert('Payment session expired!');
      paymentMethodModal.classList.remove('active');
    }
  }, 1000);
}


// Validation function
function validatePayment(method) {
  if (method === 'debit' || method === 'credit') {
    const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    const name = document.getElementById('name').value;

    // Card number: 13-19 digits
    if (!/^\d{12}$/.test(cardNumber)) {
    alert('Invalid card number. Must be exactly 12 digits.');
    return false;
    }


    // Expiry: MM/YY format
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      alert('Invalid expiry date. Use MM/YY format.');
      return false;
    }

    // CVV: 3-4 digits
    if (!/^\d{3,4}$/.test(cvv)) {
      alert('Invalid CVV. Must be 3-4 digits.');
      return false;
    }

    // Name: not empty
    if (!name.trim()) {
      alert('Name on card is required.');
      return false;
    }

  } else if (method === 'upi') {
    const upiId = document.getElementById('upi-id').value;
    if (!/^[a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+$/.test(upiId)) {
      alert('Invalid UPI ID. Must be in format user@bank.');
      return false;
    }

  } else if (method === 'netbanking') {
    const bank = document.getElementById('bank').value;
    const username = document.getElementById('username').value;

    if (!bank) {
      alert('Please select a bank.');
      return false;
    }

    if (!username.trim()) {
      alert('Username is required.');
      return false;
    }
  }

  return true;
}


// Handle confirm payment (combined with validation and fetch)
methodConfirmBtn.addEventListener('click', () => {
  const selectedMethod = paymentMethodTitle.textContent.toLowerCase().includes('debit') ? 'debit' : 
                         paymentMethodTitle.textContent.toLowerCase().includes('credit') ? 'credit' : 
                         paymentMethodTitle.textContent.toLowerCase().includes('upi') ? 'upi' : 'netbanking';
  
  if (!validatePayment(selectedMethod)) {
    return; 
  }

  const orderData = {
    ...checkoutData,
    cart_data: JSON.stringify(cart),
    subtotal: parseFloat(cartSubtotal.textContent.replace('$', '')),
    tax: parseFloat(cartTax.textContent.replace('$', '')),
    delivery_fee: parseFloat(deliveryFeeEl.textContent.replace('$', '')),
    total: parseFloat(cartTotal.textContent.replace('$', ''))
  };

  console.log('Sending order data:', orderData);

  fetch('/process_order', {  //  Changed to Express route
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(orderData)
  })
  .then(response => {
    console.log('Response status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('Server response:', data);
    if (data.success) {
      alert('✅ ' + data.message);
      cart = [];
      updateCart();
      closePaymentMethodModal();
      clearInterval(timerInterval);
      paymentTimer.style.display = 'none';
    } else {
      alert('❌ ' + data.message);
    }
  })
  .catch(error => {
    console.error('Fetch error:', error);
    alert('❌ An error occurred while processing the order. Check console for details.');
  });
});

// Close modals
closeMethod.addEventListener('click', closePaymentMethodModal);
paymentMethodModal.addEventListener('click', e => {
  if (e.target === paymentMethodModal) closePaymentMethodModal();
});

// Checkout form submit
checkoutForm.addEventListener('submit', e => {
  e.preventDefault();
  const formData = new FormData(checkoutForm);
  checkoutData = {
    user_name: formData.get('user_name'),  
    phone: formData.get('phone'),
    email: formData.get('email'),
    address: formData.get('address'),  
    pincode: formData.get('pincode')   
  };
  checkoutModal.classList.remove('active');
  paymentModal.classList.add('active');
  document.getElementById('payment-timer').style.display = 'block';
  startPaymentTimer(10 * 60);
});

function closePaymentModal() {
  const paymentModal = document.getElementById('payment-modal');
  if(paymentModal) paymentModal.classList.remove('active');
}

function closePaymentMethodModal() {
  paymentMethodModal.classList.remove('active');
  clearInterval(timerInterval);
  paymentTimer.style.display = 'none';
  closePaymentModal();
}

// Filter by category
function filterByCategory(category) {
  const restaurantsSection = document.getElementById('restaurants');
  if (restaurantsSection) {
    restaurantsSection.scrollIntoView({ behavior: 'smooth' });
  }
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.filter === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  renderFoodItems(category);
}

// Render food items
function renderFoodItems(filter='all'){
    foodItemsContainer.innerHTML = '';
    const filteredItems = filter==='all' ? foodItems : foodItems.filter(item=>item.category===filter);

    if(filteredItems.length===0){
        foodItemsContainer.innerHTML = `
            <div style="text-align:center; padding:3rem 0; color:#666;">
                <i class="fas fa-utensils" style="font-size:48px; color:#ccc;"></i>
                <p>No items found in this category</p>
            </div>
        `;
        return;
    }

    filteredItems.forEach(item=>{
        const card = document.createElement('div');
        card.className = 'food-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" />
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="food-meta">
                    <span><i class="fas fa-star"></i> ${item.rating}</span>
                    <span>${item.prepTime}</span>
                    <span>${item.restaurant}</span>
                </div>
                <button onclick="addToCart(${item.id})">Add to Cart - $${item.price.toFixed(2)}</button>
            </div>
        `;
        foodItemsContainer.appendChild(card);
    });
}

// Filter buttons
filterButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
        const category = btn.dataset.filter;
        renderFoodItems(category);
        filterButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Initial render
renderFoodItems();


// =====================
// Search Functionality
// =====================

// Map search keywords to categories (case-insensitive)
const categoryKeywords = {
  'pizza': 'Pizza',
  'burger': 'Burgers',
  'burgers': 'Burgers',
  'asian': 'Asian',
  'dessert': 'Desserts',
  'desserts': 'Desserts'
};

// Handle search input
function performSearch() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  if (!query) {
    renderFoodItems('all');  // Show all if empty
    return;
  }

  // Check if query matches a category keyword
  let category = null;
  for (const [key, cat] of Object.entries(categoryKeywords)) {
    if (query.includes(key)) {
      category = cat;
      break;
    }
  }

  if (category) {
    // Filter by category and scroll to section
    renderFoodItems(category);
    scrollToFoodSection();
  } else {
    // Search by item name (partial match)
    const filteredItems = foodItems.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
    renderFoodItemsFromList(filteredItems);
    scrollToFoodSection();
  }
}

// Render filtered items (for name/description searches)
function renderFoodItemsFromList(items) {
  foodItemsContainer.innerHTML = '';
  if (items.length === 0) {
    foodItemsContainer.innerHTML = `
      <div style="text-align:center; padding:3rem 0; color:#666;">
        <i class="fas fa-search" style="font-size:48px; color:#ccc;"></i>
        <p>No food items found matching your search.</p>
        <button onclick="renderFoodItems('all')" style="background:#ee5a24; color:#fff; padding:10px 20px; border:none; border-radius:5px; cursor:pointer;">Show All Items</button>
      </div>
    `;
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="food-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="food-meta">
          <span><i class="fas fa-star"></i> ${item.rating}</span>
          <span>${item.prepTime}</span>
          <span>${item.restaurant}</span>
        </div>
        <button onclick="addToCart(${item.id})">Add to Cart - $${item.price.toFixed(2)}</button>
      </div>
    `;
    foodItemsContainer.appendChild(card);
  });
}

// Scroll to food items section
function scrollToFoodSection() {
  const foodSection = document.getElementById('restaurants');
  if (foodSection) {
    foodSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Event listeners for search
document.getElementById('search-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    performSearch();
  }
});

document.getElementById('search-icon').addEventListener('click', performSearch);

// ... (rest of your foodapps5.js remains the same)

// Modal functions
function openCart() { cartModal.classList.add('active'); }
function closeCartModal() { cartModal.classList.remove('active'); }
cartButton.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartModal);
cartModal.addEventListener('click', e => { if(e.target===cartModal) closeCartModal(); });

checkoutBtn.addEventListener('click', () => {
  if(cart.length===0){ alert('Cart is empty'); return; }
  closeCartModal();
  checkoutModal.classList.add('active');
});
closeCheckout.addEventListener('click', () => checkoutModal.classList.remove('active'));
checkoutModal.addEventListener('click', e => { if(e.target===checkoutModal) checkoutModal.classList.remove('active'); });

closePayment.addEventListener('click', () => {
  paymentModal.style.display = 'none';
  clearInterval(timerInterval);
});
paymentModal.addEventListener('click', e => {
  if(e.target===paymentModal){
    paymentModal.style.display = 'none';
    clearInterval(timerInterval);
  }
});

function startPaymentTimer() {
  let timeLeft = 600; 
  if (paymentTimer) paymentTimer.style.display = 'block';
  timerInterval = setInterval(() => {
    if (paymentTimer) {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      paymentTimer.textContent = `Time Remaining: ${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(timerInterval);
      alert('Payment time expired!');
      console.log('Payment expired - closing modal'); 
      setTimeout(() => {
        closePaymentMethodModal();  
      }, 100);  
    }
  }, 1000);
}


// Function to check user role and toggle Admin link
async function checkUserRole() {
    try {
      const response = await fetch('/api/user/status');
      const data = await response.json();
      
      const adminLink = document.getElementById('admin-link');
      if (data.role === 'admin' && data.loggedIn) {
        adminLink.style.display = 'inline';  // Show for admins
      } else {
        adminLink.style.display = 'none';  // Hide for others
      }
    } catch (error) {
      console.error('Error fetching user status:', error);
      document.getElementById('admin-link').style.display = 'none';
    }
  }
  // Call on page load
  document.addEventListener('DOMContentLoaded', checkUserRole);

// Global functions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;


// =====================
// AI Recommendations Functions
// =====================

// Simple AI recommender logic based on cart contents
function recommendBasedOnCart(cart) {
  const rules = {
    'Pizza': ['Garlic Bread', 'Soda', 'Chicken Wings'],  // Now matches added items
    'Burgers': ['French Fries', 'Cola', 'Onion Rings'],  // Now matches added items
    'Asian': ['Spring Rolls', 'Green Tea', 'Fried Rice'],  // 'Fried Rice' exists; others added
    'Desserts': ['Ice Cream Sundae', 'Coffee', 'Tiramisu']  // 'Ice Cream Sundae' exists; others added or existing
  };

  // Get unique categories from cart
  let categoriesInCart = [...new Set(cart.map(item => item.category))];
  let recommendedNames = [];

  categoriesInCart.forEach(cat => {
    if (rules[cat]) recommendedNames = recommendedNames.concat(rules[cat]);
  });

  // If cart empty, return empty array (section will be hidden)
  if (recommendedNames.length === 0) {
    return [];
  }

  // Filter foodItems for recommended names, remove duplicates, and limit to 4
  const uniqueRecommendations = [...new Set(recommendedNames)];
  return foodItems.filter(item => uniqueRecommendations.includes(item.name)).slice(0, 4);
}

// Render the AI recommendations to the page
function displayRecommendations(items) {
  const container = document.getElementById('recommendations-container');
  const section = document.getElementById('recommendations');  // The section element

  if (!items.length) {
    // Hide the section if no recommendations (e.g., empty cart)
    section.style.display = 'none';
    return;
  }

  // Show the section and populate recommendations
  section.style.display = 'block';
  container.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'category-card';  // Reuses existing style
    card.innerHTML = `
      <div class="category-icon" style="background: #ee5a24; color: white; font-size: 2rem; margin-bottom: 10px;">
        <i class="fas fa-utensils"></i>
      </div>
      <h3>${item.name}</h3>
      <img src="${item.image}" alt="${item.name}" style="width:100%; border-radius:8px; margin-bottom: 10px;">
      <p>$${item.price.toFixed(2)}</p>
      <button onclick="addToCart(${item.id})" style="background:#ee5a24; color:#fff; padding:5px 10px; border:none; border-radius:5px; cursor:pointer;">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// Update recommendations when cart changes
function updateRecommendations() {
  const recommendations = recommendBasedOnCart(cart);
  displayRecommendations(recommendations);
}

// Override your existing updateCart function to also update recommendations
const originalUpdateCart = updateCart;
updateCart = function() {
  originalUpdateCart();
  updateRecommendations();
};

// Run recommendations on page load (will keep section hidden since cart is empty)
document.addEventListener('DOMContentLoaded', () => {
  updateRecommendations();
  updateCart();  // To update cart UI initially
});

async function checkUserStatus() {
    try {
      const response = await fetch('/api/user/status');
      const data = await response.json();
      if (data.loggedIn) {
        document.getElementById('orders-link').style.display = 'inline';  // Show Orders for logged-in users
      }
    } catch (error) {
      console.error('Error checking user status:', error);
    }
  }
  document.addEventListener('DOMContentLoaded', checkUserStatus);

// Logout button (updated for Express)
const logoutBtn = document.querySelector('.signin-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', function() {
    window.location.href = '/logout';  
  });
}

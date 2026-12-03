# Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and
declaratively (React)?
=building imperatively is like manually building the code step by step while declaratively use components based approach to automatically handle the UI building.
2. Why must a component name start with a capital letter?
=to diffrentiate between the existing component in the coding environment with the custom component that user create.
3. What does a fragment <>...</> do, and why not just use a <div>?
=<> is to start a section like header or maybe a size writing using <h> and the </> is to close the section. <div> is to group several components.
4. Name one benefit of splitting the UI into small components.
=easier to manage each section of the code.

# Week 6 reflection
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.
=When I click Place Order, handlePlaceOrder() sends the order to Firestore through placeOrders(). After that, my cart is cleared and I go to the Orders page. The page uses onSnapshot() to listen for new orders and updates automatically. That's why I don't need to update setOrders() manually.
2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
=I keep orders in a separate collection so they're easier to manage and find. Each order also saves the vendor name, item names and prices instead of just their IDs. This makes it easier to see what the customer ordered without having to look up the menu again. Even if the vendor changes the menu or updates the prices, the original order details will still be saved. This way, I can easily check past orders whenever I need to.
3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
=My Favourite Items are stored in favourites/{uid} in Firestore. The document contains an items array with each item's itemId and vendorId. I use onSnapshot() to listen for changes in real time. The data is read in src/services/favourites.js, line 20-22:

    snapshot.exists() ? snapshot.data().items ?? [] : []

This allows my favourites to stay updated even after refreshing or logging in from another browser.

# Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

    allow write: if isAdmin()
        || (signedIn() && vendorOwner(vendorId) == request.auth.uid);

This rule allows admins and shop owners to edit menu items. Other users cannot edit them because they do not have permission.
2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
Users can manage their own profiles, while admins can manage all profiles. Approved vendors can be viewed by users, but only the owner or admin can manage them. Everyone can view menu items, but only the owner or admin can edit them. Students can manage their own orders, vendors can manage their shop's orders, and admins can access all orders.
3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
Hiding buttons only prevents students from seeing them. They can still try to change menu prices using the browser console. Firestore Security Rules prevent this by checking every request and rejecting users without permission.

# Week 8 reflection
1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
I tested a few parts of my app to make sure everything was working properly. I checked the checkout form, menu cards and login protection to see if they behaved as expected. I also tested the favourite feature to make sure I could add and remove items without any problems. These tests could help catch issues like missing information, buttons not working or users accessing pages without logging in. In total, all 12 tests passed.
2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
After finishing the changes, I moved on to putting my app online using Firebase. I ran npm run build and then npm run deploy to upload the project. I had a small issue with the Firebase configuration, but I managed to fix it by updating the firebase.json file. After trying again, the deployment worked successfully. My live website is https://campuseats-2411193.web.app/.
3. One decision from Weeks 5–8 you would make differently now, and why.
I think I would organise my code better from the beginning. As I kept adding features, the project grew and it got harder to keep track of where everything lived. I also lost a lot of time chasing down errors that piled up along the way. Next time, I'd test more often and work in smaller steps, so problems show up early and the whole process feels less overwhelming.
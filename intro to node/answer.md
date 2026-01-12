## Q1. Role of Frontend (FE)
The Frontend (FE) is the part of the website that we can see and touch. It is also called the client-side.

- User Interface: This means how the website looks. It includes things like colors, fonts, buttons, and images. The frontend makes sure the site looks good on phones and computers.
- User Interaction: This is about what happens when we do something on the site. Like when we click a button, scroll down, or fill a form. The frontend makes these things work.
- Communication with Backend: The frontend talks to the backend. When we want to see our profile or login, the frontend asks the backend for that data and shows it to us.

## Q2. Role of Backend (BE)
The Backend (BE) is the part we cannot see. It works in the background and is called the server-side.

- Server-side processing: The backend gets requests from the frontend and decides what to do. It runs the logic of the app.
- Database handling: The backend is connected to the database. It saves new data, gets old data, or updates things when we ask it to.
- Security and authentication: The backend keeps the app safe. It checks if our password is right (authentication) and if we are allowed to see a page (authorization).

## Q3. Business Logic
Business Logic is basically the main rules and code that make the business work. It decides how data is created or changed. It is the brain of the app.

Real-world examples:
1. Discount in a shop: When we buy things, the system checks if a coupon is valid or if we bought enough to get a discount. This rule is business logic.
2. Sending Money: If I try to send money to a friend, the bank app checks if I have enough balance. This check is business logic.
3. Booking a Cab: When we book a cab, the app finds a driver near us. The code that matches us with the driver is business logic.

## Q4. Client-Server Model
The Client-Server Model is how the internet works. It has two main parts.

- Who is the client: The client is us using the browser (like Chrome) or a mobile app. It is the one asking for something.
- Who is the server: The server is the computer that has the website files and data. It listens to the client.
- How they talk: The Client sends a request to the Server (like "show me the home page"). The Server does the work and sends back a response (like the HTML page).

## Q5. Three-Tier Architecture
3-Tier Architecture means dividing the app into 3 layers.

1. Presentation Layer: This is the first layer. It is the user interface that runs on our browser. It shows data to the user.
2. Application Layer: This is the middle layer. It has the business logic. It takes data from the user and processes it.
3. Data Layer: This is the last layer. It is the database where all information is stored.

Why it is used:
- Simple to change: We can change the frontend without breaking the backend.
- Better organization: It keeps the code clean and easy to manage.
- Safe: The user cannot access the database directly.

## Q6. JavaScript as a Backend Language
JavaScript was only for the browser before, but now we use it for backend too because of Node.js.

- Speed: Node.js is very fast because it uses the V8 engine from Google Chrome. It handles many requests easily.
- Ecosystem: We can use NPM (Node Package Manager). It has a lot of free code packages that help us build apps faster.
- One Language: If we use JS for both frontend and backend, we don't need to learn a new language. It makes it easier to become a Full Stack developer.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
```markdown
# 💻 Online Code Editor — Real-Time Collaborative IDE (MERN + Yjs)

A **real-time collaborative code editor** built with the **MERN stack** and **Yjs CRDTs**, supporting **multi-user editing**, **live cursors**, **linting**, **chat**, and **project management** — all inside your browser.

---

## 🚀 Features

✅ **Multi-File Editors**
- Separate editors for **HTML**, **CSS**, and **JavaScript**
- Live preview rendered instantly in an iframe

✅ **Real-Time Collaboration**
- Built using **Yjs + y-websocket**
- See collaborators' cursors (with names and colors)
- All changes sync instantly across users

✅ **Team Chat**
- Real-time chat synced across all collaborators
- Each message shows username and color badge

✅ **Project Management**
- Save / Load / Rename / Delete / Auto-Save projects
- Import / Export projects as ZIP or JSON
- Works with secure JWT authentication

✅ **Linting & Validation**
- Auto lint for HTML / CSS / JS  
- Instant issue highlighting

✅ **Theming**
- Choose from multiple themes (One Dark, Dracula, GitHub Light)

✅ **Dockerized Backend**
- Easily deployable anywhere (Render, Fly.io, etc.)

---

## 🧠 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React + Vite + CodeMirror 6 |
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB (Atlas or Local) |
| **Real-Time Collaboration** | Yjs + y-websocket |
| **Authentication** | JWT |
| **Containerization** | Docker + Docker Compose |

---

## 🏗️ Project Structure

online-code-editor/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── pages/Home.jsx
│   │   ├── components/Preview.jsx
│   │   └── workers/
│   └── package.json
├── server/               # Express backend
│   ├── src/
│   │   ├── index.js
│   │   └── routes/
│   └── package.json
├── docker-compose.yml
├── Dockerfile (optional)
└── README.md

---

## ⚙️ Setup & Installation (Local Development)

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/online-code-editor.git
cd online-code-editor
```

2️⃣ Setup the Backend

```bash
cd server
npm install
```

Create a .env file inside /server:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/online-code-editor
JWT_SECRET=supersecretkey
```

Start the backend:

```bash
npm start
```

Server runs at:
👉http://localhost:5000

3️⃣ Setup the Frontend

```bash
cd ../client
npm install
```

Create .env file inside /client:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the React app:

```bash
npm run dev
```

App runs at:
👉http://localhost:5173

4️⃣ Setup Collaboration Server (Yjs WebSocket)

In another terminal window:

```bash
cd server
npx y-websocket --port 1234
```

This enables live CRDT synchronization between users.

---

🐳 Docker Setup (Optional)

Run everything in containers using:

```bash
docker-compose up --build
```

This launches:

· Server at localhost:5000
· WebSocket CRDT server at localhost:1234

---

🧩 Features in Action

👥 Collaborate: Multiple users typing together in real time
🖱️ Live cursors: Hover to see contributor names
💬 Chat: Communicate instantly with teammates
💾 Projects: Save and load projects from MongoDB
🔍 Lint: Identify syntax issues across HTML, CSS, JS

---

🖼️ Screenshots

(Add your screenshots here after running the app)

Example layout:

```
/screenshots/
 ├── editor.png
 ├── chat.png
 ├── collaboration.png
 └── project-manager.png
```

---

🧠 Future Improvements

🔧 AI-based code suggestions and auto-fix
🧑‍💻 User authentication dashboard
🧱 Cloud sandbox execution for JS code
🔄 GitHub integration for saving projects directly

---

🏁 Author

👤 Peter Prince
🚀 MERN Stack Developer | 💡 Passionate about collaborative web apps
📧 [your-email@example.com]
🌐 GitHub Profile

---

📝 License

This project is licensed under the MIT License — free to use, modify, and distribute.

```
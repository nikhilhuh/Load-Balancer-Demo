# 🚀 Node.js Load Balancer (Round Robin)

This project demonstrates how to build a simple **Load Balancer** in Node.js using `http` and `http-proxy`.

It distributes incoming requests across multiple backend servers using the **Round Robin algorithm**.

---

## 📌 Project Structure

```
.
├── server1.js        # Backend Server 1
├── server2.js        # Backend Server 2
├── loadBalancer.js   # Load Balancer (entry point)
├── package.json
```

---

## ⚙️ How It Works

1. Multiple backend servers are running (on different ports)
2. A load balancer server listens for incoming requests
3. Each request is forwarded to one of the backend servers
4. Requests are distributed sequentially using **Round Robin**

---

## 🧠 Key Concept

* A **load balancer** acts as a middle layer between client and servers
* It ensures no single server gets overloaded
* Improves performance and reliability

---

## 📦 Tech Stack

* Node.js (built-in `http` module)
* `http-proxy` (for forwarding requests)
* Express (for backend servers)

---

## 🔧 Installation

```bash
npm init -y
npm install express http-proxy
```

---

## ▶️ Running the Project

Start all servers in separate terminals:

```bash
node server1.js
node server2.js
node loadBalancer.js
```

---

## 🌐 Sending Requests

Open in browser:

```
http://localhost:3000
```

Or using curl:

```bash
curl http://localhost:3000
```

You will see responses alternating between servers:

```
Server 1
Server 2
Server 1
Server 2
```

---

## 🔁 Round Robin Algorithm

The load balancer uses a simple counter:

```js
index = (index + 1) % servers.length;
```

This ensures:

* Request 1 → Server 1
* Request 2 → Server 2
* Request 3 → Server 1
* and so on...

---

## 🔄 Request Flow

```
Client
  ↓
Load Balancer (Port 3000)
  ↓
Backend Servers (3001, 3002)
  ↓
Response back to Client
```

---

## ⚡ Production Notes

In real-world applications:

* Instead of manual implementation, tools like:

  * NGINX
  * HAProxy

  are used

* Applications typically run as **multiple instances**:

  * Using containers (Docker)
  * Using process managers like PM2
  * Or orchestration tools like Kubernetes

---

## 🚧 Limitations (Current Implementation)

This is a basic implementation and does NOT include:

* ❌ Health checks (dead server detection)
* ❌ Failover handling
* ❌ Sticky sessions
* ❌ Load-based balancing

---

## 🚀 Possible Improvements

* Add health checks to skip failed servers
* Implement weighted load balancing
* Add logging and monitoring
* Dockerize the setup
* Add auto-scaling (Kubernetes)

---

## 🎯 Summary

This project shows how a load balancer:

* Receives client requests
* Distributes them across multiple servers
* Improves system reliability

---

## 💬 Contribution / Usage

Feel free to fork, modify, and experiment with this project.

If you found this useful, consider ⭐ the repo!

---

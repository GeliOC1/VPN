# 🌐 GeliOC VPN Service

**GeliOC** is a high-performance, minimalist VPN service designed for maximum security and zero speed loss. 
Built on top of the modern **WireGuard** protocol and wrapped in a premium, glassmorphic dashboard.

---

## 🚀 Vision
GeliOC is not just another VPN. It's a traffic redirection layer that optimizes paths through a decentralized backbone to bypass ISP congestion and regional restrictions while maintaining military-grade encryption.

## 🛠 Features
- **Ultra-Fast Speed**: Powered by WireGuard (modern cryptography, efficient kernel implementation).
- **Glassmorphism UI**: Beautifully designed dashboard with realtime traffic visualization.
- **Server Discovery**: Intelligent routing through low-latency nodes.
- **Transparent Security**: Open-source deployment scripts and standard encryption (AES-256).

---

## 🏁 Getting Started

### 1. 🖥 Dashboard Setup (Frontend)
First, install the dependencies and run the development server:

```bash
npm install
npm run dev
```

The dashboard will be available at [http://localhost:3000](http://localhost:3000).

### 2. 🛡 Server Deployment (Backend)
To set up your own GeliOC server node on a remote VPS (e.g., Oracle Cloud, AWS, GCP), use our automated script:

1. SSH into your Ubuntu server.
2. Run the deployment script:
```bash
curl -L https://raw.githubusercontent.com/user/GeliOC/main/scripts/install-wireguard.sh | sudo bash
```
*(Or manually copy the `scripts/install-wireguard.sh` contents).*

---

## 🎨 Tech Stack
- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS (Global Design System)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- **Protocol**: [WireGuard](https://www.wireguard.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📜 License
MIT License. Built with ❤️ by Antigravity.

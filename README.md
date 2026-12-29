# Uppuleti Rupesh — Interactive 3D DevOps Engineer Portfolio

An interactive, zero-dependency **3D portfolio website** built for **Uppuleti Rupesh** (DevOps Engineer · AWS · CI/CD · Linux · Docker · Kubernetes · Python & Bash).

- **Live Portfolio:** https://rupesh-portfolio-zmdy32jaeq-as.a.run.app
- **GitHub:** https://github.com/Rupesh1908
- **LinkedIn:** https://linkedin.com/in/rupesh-uppuleti-650b09420

## Features

- **Interactive 3D Infrastructure Cluster** — Custom Canvas 3D engine with Blinn-Phong facet shading, orbital gimbal rings, EC2 monolith racks, orbiting Docker pods, curved telemetry arcs, camera orbit/zoom/reset controls, label collision avoidance, and clickable node inspection (`AWS Cloud`, `Jenkins CI/CD`, `Docker`, `Kubernetes`, `DevSecOps`, `Linux & Bash`, `Git & GitHub`).
- **3D Tilt Project Cards & CI/CD Pipeline Simulator** — Interactive showcase covering `web-app`, `zomato-project1`, and AWS S3 static hosting, with a stage-by-stage build simulator and live log console.
- **Draggable 3D Skills Sphere** — Fibonacci sphere distribution with domain filters (`All`, `AWS & Cloud`, `CI/CD`, `Containers`, `Linux & Sec`, `Scripting`) and click-to-inspect notes.
- **Experience, Education & Leadership Timeline** — PySpiders DevOps trainee role, B.Tech CSE (AI & ML), NPTEL Python certification, and college Kabaddi captaincy.
- **Interactive Resume Shell** — Command-line resume inspector (`whoami`, `skills`, `projects`, `experience`, `education`, `certs`, `contact`, `ls`, `help`, `clear`).
- **Dark & Light Themes + Print View** — Persistent studio dark / architectural light theme toggle and print-friendly resume layout.

## Project Structure

```text
rupesh-portfolio/
├── index.html     # Semantic markup, inline SVG favicon, SEO metadata
├── styles.css     # Design tokens, dark/light themes, 3D tilt & responsive styles
├── scene3d.js     # Zero-dependency 3D cluster and Fibonacci sphere engines
├── app.js         # Inspector, pipeline simulator, shell terminal, contact actions
├── server.js      # Lightweight Node.js static server (Cloud Run ready)
└── package.json   # Start scripts (no external runtime dependencies)
```

## Run Locally

```bash
npm start
# Open http://localhost:8080
```

You can also open `index.html` directly in any modern browser.

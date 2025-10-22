<div align="center">
    <br/>
    <p>
        <img src="web/static/favicon.png" title="cobalt" alt="cobalt logo" width="100" />
    </p>
    <p>
        best way to save what you love
        <br/>
        <a href="https://cobalt.tools">
            cobalt.tools
        </a>
    </p>

# 🌐 cobalt web (API + Web UI)

This repository provides a self-hosted build of **cobalt**, featuring the **cobalt API** alongside the **cobalt web interface** for a complete, easy-to-deploy setup.

While the official cobalt Docker image includes only the API, this fork adds the **Web UI** layer, allowing users to interact with the API through a clean, modern web interface.

## ✨ Features

- Integrated **API** and **Web UI** in a single setup  
- Modern frontend built with **Svelte**  
- Lightweight **Node.js / Express** backend  
- Ready for **Docker** and self-hosting environments  
- Privacy-friendly — no ads, tracking, or telemetry  
- Works across `amd64` and `arm64` architectures  

## 🛠️ Technical Overview

- **Frontend:** Svelte (cobalt web)  
- **Backend:** Node.js + Express (cobalt API)  
- **Build:** Multi-stage Docker image for portability  
- **Configuration:** Environment variables for API and UI  

## 🧩 Why this Fork

The official cobalt build ships only the API service.  
This fork extends it by bundling the Web UI, providing a unified experience for self-hosted deployments.



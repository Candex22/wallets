# 🌐 Enterprise DApp Portal

## 📋 Descripción

Enterprise DApp Portal es una aplicación web que permite a los usuarios conectar sus wallets de criptomonedas (MetaMask) de forma segura y visualizar información sobre su conexión blockchain en tiempo real.

La aplicación implementa las mejores prácticas de Web3, ofreciendo una interfaz profesional y experiencia de usuario fluida para la interacción con la blockchain de Ethereum.

---

## ✨ Características

- 🔐 **Conexión segura** con MetaMask mediante Web3 API
- 🌍 **Detección automática** de red blockchain (Mainnet, Testnets)
- ⚡ **Respuesta en tiempo real** a cambios de cuenta o red
- 🎨 **Diseño empresarial** moderno con glassmorphism
- 🛡️ **Manejo robusto de errores** y validaciones
- 📱 **Responsive design** adaptable a cualquier dispositivo
- 🔄 **Eventos reactivos** para cambios en la wallet

---

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno con gradientes y efectos glass
- **JavaScript (ES6+)** - Lógica de conexión Web3
- **Ethereum Provider API** - Interfaz con MetaMask
- **Web3 Standards** - Protocolos EIP-1193

---

## 📦 Requisitos Previos

Para utilizar esta aplicación necesitas:

1. **Navegador web moderno** (Chrome, Firefox, Brave, Edge)
2. **MetaMask** instalado como extensión del navegador
   - [Descargar MetaMask](https://metamask.io/download/)
3. **Conexión a internet**

---

## 🚀 Instalación y Uso

### Opción 1: Uso Local

1. **Clona o descarga** este repositorio:
```bash
git clone https://github.com/Candex22/wallets.git
cd enterprise-dapp-portal
```

2. **Abre el archivo** `index.html` en tu navegador

3. **Click en "Conectar Wallet"** y autoriza en MetaMask

### Opción 2: Deploy en línea

**GitHub Pages:**
```bash
# Push a la rama gh-pages
git checkout -b gh-pages
git push origin gh-pages
```

**Netlify:**
- Arrastra la carpeta del proyecto a [Netlify Drop](https://app.netlify.com/drop)

**Vercel:**
```bash
npm i -g vercel
vercel
```

---

## 💻 Estructura del Proyecto

```
wallets/
│
├── index.html          # Archivo principal de la aplicación
├── README.md           # Documentación del proyecto
└── assets/            # (opcional) Imágenes y recursos
```

---

## 🔧 Funcionalidades Técnicas

### Conexión con MetaMask
```javascript
const accounts = await window.ethereum.request({ 
    method: 'eth_requestAccounts' 
});
```

### Detección de Red
```javascript
const chainId = await window.ethereum.request({ 
    method: 'eth_chainId' 
});
```

### Eventos de Cambio
```javascript
window.ethereum.on('accountsChanged', handleAccountsChanged);
window.ethereum.on('chainChanged', handleChainChanged);
```

---

## 📞 Contacto

Para consultas sobre este proyecto:
- Email: candemolinari20qgmail.com
- GitHub: Candex22 (https://github.com/Candex22)



---

**⚡ Desarrollado con pasión para la Web 3.0**

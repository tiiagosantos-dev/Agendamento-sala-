# 📅 TechRoom — Sistema de Agendamento de Salas

[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)](https://agendamento-sala-d93c0.web.app)
[![Deploy](https://img.shields.io/badge/deploy-firebase-blue)](https://agendamento-sala-d93c0.web.app)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

TechRoom é um sistema web para **agendamento de salas**, permitindo que usuários visualizem horários disponíveis e façam reservas de salas de forma rápida e intuitiva.

A aplicação está publicada e pode ser acessada aqui:  
🌐 [https://agendamento-sala-d93c0.web.app](https://agendamento-sala-d93c0.web.app)

---

## 🧩 Funcionalidades

- Visualizar horários disponíveis por sala  
- Criar novos agendamentos  
- Cancelar ou modificar reservas existentes  
- Interface responsiva e intuitiva  
- Armazenamento de dados em tempo real com **Firebase Firestore**  
- Autenticação de usuários com **Firebase Authentication**  

---

## 🛠 Tecnologias Utilizadas

- **HTML5 / CSS3 / JavaScript** — Front-end  
- **Firebase Authentication** — Login e controle de usuários  
- **Firebase Firestore** — Banco de dados em tempo real  
- **Firebase Hosting** — Hospedagem do site  

---

## 📂 Estrutura do Projeto


techroom/
├─ public/
│ ├─ index.html # Página principal
│ ├─ login.html # Página de login
│ ├─ styles.css # Estilos globais
│ └─ script.js # Lógica de agendamento
├─ firebase.json # Configuração de deploy no Firebase
├─ README.md # Este arquivo
└─ LICENSE # Licença MIT


---

## 🚀 Como Rodar Localmente

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/techroom.git
cd techroom
Instale e configure o Firebase CLI:
npm install -g firebase-tools
firebase login
firebase init
Para rodar localmente:
firebase serve


**Tiago dos Santos Silva** — Estudante de Tecnologia em Análise e Desenvolvimento de Sistemas  
[LinkedIn](https://www.linkedin.com/in/tiago-dos-santos-silva) | [GitHub](https://github.com/seu-usuario)
Observação: Certifique-se de ter configurado o Firebase Authentication e Firestore corretamente para o funcionamento dos agendamentos.

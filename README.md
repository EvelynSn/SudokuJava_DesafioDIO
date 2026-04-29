#  Sudoku Web App

Aplicação web de Sudoku desenvolvida com **Java (Spring Boot)** no backend e **React** no frontend. O sistema gera automaticamente tabuleiros de Sudoku e permite que o usuário interaja diretamente pelo navegador.

##  Funcionalidades

-  Geração automática de tabuleiros de Sudoku
-  Algoritmo de geração baseado em backtracking
-  Interface interativa para preenchimento do jogo
-  Integração frontend-backend via API REST
-  Atualização dinâmica do estado do tabuleiro

##  Tecnologias utilizadas

### Backend
- Java
- Spring Boot

### Frontend
- React
- JavaScript
- CSS

##  Comunicação

O frontend consome dados do backend através de requisições HTTP:

- `GET /sudoku` → retorna um tabuleiro gerado automaticamente

## ▶️ Como executar o projeto

### Backend

```bash
cd backend
mvn spring-boot:run
cd frontend
npm install
npm start

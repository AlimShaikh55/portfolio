* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', sans-serif;
}

body {
  background: #f8fafc;
  color: #1e293b;
}

/* NAVBAR */
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 20px 50px;
  background: white;
  position: sticky;
  top: 0;
}

.navbar a {
  margin-left: 20px;
  text-decoration: none;
  color: #334155;
}

/* HERO */
.hero {
  height: 90vh;
  background: linear-gradient(135deg, #0f172a, #2563eb);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.hero h1 {
  font-size: 3rem;
}

.hero button {
  margin-top: 20px;
  padding: 12px 25px;
  border: none;
  background: white;
  color: #2563eb;
  font-weight: bold;
  cursor: pointer;
}

/* SECTIONS */
.section {
  padding: 80px 50px;
  text-align: center;
}

.section.dark {
  background: #0f172a;
  color: white;
}

/* CARDS */
.cards {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 40px;
}

.card {
  background: white;
  padding: 25px;
  width: 250px;
  border-radius: 10px;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.section.dark .card {
  background: #1e293b;
  color: white;
}

/* STEPS */
.steps {
  display: flex;
  justify-content: space-around;
  margin-top: 40px;
  font-weight: bold;
}

/* SOLUTIONS */
.solutions {
  list-style: none;
  margin-top: 30px;
}

.solutions li {
  margin: 10px 0;
}

/* CTA */
.cta {
  background: #2563eb;
  color: white;
  text-align: center;
  padding: 60px;
}

.cta button {
  margin-top: 20px;
  padding: 12px 25px;
  border: none;
  background: white;
  color: #2563eb;
  font-weight: bold;
}

/* FORM */
form {
  display: flex;
  flex-direction: column;
  width: 300px;
  margin: auto;
}

form input, form textarea {
  margin: 10px 0;
  padding: 10px;
}

form button {
  padding: 10px;
  background: #2563eb;
  color: white;
  border: none;
}

/* FOOTER */
footer {
  text-align: center;
  padding: 20px;
  background: #0f172a;
  color: white;
}

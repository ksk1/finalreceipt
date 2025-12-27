import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://qiudifulutsqyxaezsea.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpdWRpZnVsdXRzcXl4YWV6c2VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NDAzNzUsImV4cCI6MjA3OTIxNjM3NX0.2QKVBUp7JNn0KapauLT3Cllpyk1vtDW9JWb7bUJ0NwE";
const supabase = createClient(supabaseUrl, supabaseKey);



const loginForm = document.getElementById('loginForm')
const loginStatus = document.getElementById('loginStatus')

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault()

  const username = document.getElementById('username').value.trim()
  const password = document.getElementById('password').value.trim()

  console.log('Username entered:', username)

  // Query Supabase for this username
  const { data, error } = await supabase
    .from('users')
    .select('id, username, password_hash, role, outlet')
    .eq('username', username)
    .maybeSingle()

  console.log('Supabase returned data:', data)
  console.log('Supabase returned error:', error)

  if (error) {
    loginStatus.textContent = 'Error connecting to database'
    return
  }

  if (!data) {
    loginStatus.textContent = 'User not found'
    return
  }

  // TEMP: plain text password check
  const match = password === data.password_hash

  if (match) {
    loginStatus.style.color = 'green'
    loginStatus.textContent = `Welcome ${data.username}`

    // Save outlet info for later use
    localStorage.setItem('outlet', data.outlet)

    // Redirect based on role
    if (data.role === 'admin') {
      window.location.href = 'admin.html'
    } else {
      window.location.href = 'index.html'
    }
  } else {
    loginStatus.style.color = 'red'
    loginStatus.textContent = 'Incorrect password'
  }
})

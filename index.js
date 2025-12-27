import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://qiudifulutsqyxaezsea.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpdWRpZnVsdXRzcXl4YWV6c2VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NDAzNzUsImV4cCI6MjA3OTIxNjM3NX0.2QKVBUp7JNn0KapauLT3Cllpyk1vtDW9JWb7bUJ0NwE'
const supabase = createClient(supabaseUrl, supabaseKey)

const outlet = localStorage.getItem('outlet')
const receiptList = document.getElementById('receiptList')
const status = document.getElementById('status')

async function loadReceipts() {
  const { data, error } = await supabase
    .from('receipts')   // replace with your table name
    .select('*')
    .eq('outlet', outlet)

  if (error) {
    status.textContent = 'Error loading receipts'
    console.error(error)
    return
  }

  if (!data || data.length === 0) {
    status.textContent = 'No receipts found'
    return
  }

  status.textContent = ''
  receiptList.innerHTML = ''

  data.forEach(r => {
    const li = document.createElement('li')
    li.textContent = `${r.item} - $${r.price} (${r.username})`
    receiptList.appendChild(li)
  })
}

loadReceipts()

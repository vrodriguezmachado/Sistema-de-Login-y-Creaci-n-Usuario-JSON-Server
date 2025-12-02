// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  const login = async (email, password) => {
    const res = await fetch(`http://localhost:3001/users?email=${email}`)
    const users = await res.json()
    const found = users.find(u => u.password === password)

    if (!found) throw new Error('Correo o contraseña incorrectos')

    user.value = { ...found }
    localStorage.setItem('user', JSON.stringify(user.value))
    return user.value
  }

  const register = async (data) => {
    const res = await fetch('http://localhost:3001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, role: 'user' })
    })
    return await res.json()
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('user')
  }

  const loadFromStorage = () => {
    const saved = localStorage.getItem('user')
    if (saved) user.value = JSON.parse(saved)
  }

  const isAuthenticated = () => !!user.value

  return { user, login, register, logout, loadFromStorage, isAuthenticated }
})
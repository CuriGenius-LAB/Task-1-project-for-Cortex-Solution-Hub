import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import MyProfile from './Components/MyProfile'
import MyHobbies from './Components/MyHobbies'
import Footer from './Components/Footer'

function App() {

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MyProfile />
        <MyHobbies />
      </main>
      <Footer />
    </div>
  )
}

export default App

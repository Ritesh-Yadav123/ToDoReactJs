import React from 'react'
import styles from './Input.module.css'

function Input() {
  return (
    <div className={`{flex gap-4 ${styles.iChild}`}>
      <input type="text" placeholder="Enter Todo Here">
      </input>
      <input type="date"></input>
      <button className="bg-green-400 p-1 rounded border w-24">Add</button>
    </div>
  )
}

export default Input

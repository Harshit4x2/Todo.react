import React, { useState } from 'react'

export default function Todo() {
  const [text, settext] = useState('')
  const [data, setdata] = useState([])
  const [editindex, seteditindex] = useState(null)

  function handlechange(e) {
    settext(e.target.value)
  }

  function handlesubmit(e) {
    e.preventDefault()

    if (editindex != null) {
      const updatedList = [...data]
      updatedList[editindex] = text
      setdata(updatedList)
      seteditindex(null)
    } else {
      setdata([...data, text])
    }
    settext('')
  }

  function Delete(id) {
    let ans = data.filter((el, i) => i != id)
    setdata(ans)
  }

  function Edit(id) {
    settext(data[id])
    seteditindex(id)
  }

  // Internal CSS styles
  const styles = {
    container: {
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial"
    },
    input: {
      padding: "10px",
      width: "200px",
      marginRight: "10px",
      borderRadius: "5px",
      border: "1px solid gray"
    },
    button: {
      padding: "8px 12px",
      margin: "5px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    },
    deleteBtn: {
      backgroundColor: "red",
      color: "white"
    },
    editBtn: {
      backgroundColor: "green",
      color: "white"
    },
    listItem: {
      listStyle: "none",
      marginTop: "10px",
      fontSize: "18px"
    }
  }

  return (
    <div style={styles.container}>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="enter name"
          value={text}
          onChange={handlechange}
          style={styles.input}
        />
        <input type="submit" style={styles.button} />
      </form>

      {
        data.map((el, i) => {
          return (
            <div key={i}>
              <li style={styles.listItem}>{el}</li>
              <button
                style={{ ...styles.button, ...styles.deleteBtn }}
                onClick={() => Delete(i)}
              >
                Delete
              </button>
              <button
                style={{ ...styles.button, ...styles.editBtn }}
                onClick={() => Edit(i)}
              >
                Edit
              </button>
            </div>
          )
        })
      }
    </div>
  )
}
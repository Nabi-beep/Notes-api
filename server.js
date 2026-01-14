const express = require('express')
const app = express()


let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  },
  {
    id : "4" ,
    content : "PUT and PATCH have same meaning",
    important : false
  },
  {
    id : "5" ,
    content : "make hay while the sun shine",
    important : true
  },
  {
    id : "6" ,
    content : "Normal running port for express is 3000",
    important : true
  }

]

app.get ('/', (req, res) => {
    res.send("<h1>Hello from Nabi!! </h1>")
});



app.get ('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const note = notes.find((note) => note.id === id);
  res.json(note)
})

app.get ('/api/notes', (req, res) => {
    res.json('notes')  
})

app.delete ('/api/notes', (req, res) => {
 const id = req.params.id;
 note = notes.filter((notes) => note.id !== id)
 res.status(204).end()
});

const PORT = 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 

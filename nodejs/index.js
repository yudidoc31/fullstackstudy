// $ npm run yudi-api (di run diterminal)
// const data = 'weekly'
// const coba = 'stan up'
// console.log(coba)

const express = require('express')
// express: ngambil dari module yg ada di folder node_module
const app = express()
const port = 3000
// http://localhost:3000
const bodyParser = require('body-parser')

app.use(bodyParser.json())
app.get('/hello', (req, res) => {
// garis miring setelah app.get didalam kurung. itu namanya Routes atau url atau endpoint kalo ditambah /hello berarti pemanggilannya  setelah localhost:3000/hello begini jadi localhost:3000 tetep induknya utama kita method GET & (re,res adalah callback) lalu ada arrow fuction => artinya
  res.send('Hello World!')
})

app.get('/aajaw', (req, res) => {
  res.send('coba dech')
})

app.get('/', (req, res) => {
  res.send('coba dong')
})

app.post('/login', (req, res) => {
  console.log({ requestFromeOutside: req.body }) 
  // tulisan body setelah req dan setelah ({requestFromeOutside: itu ada di postman dengan method POST isikan bodynya
  // si body ini nanti isikan dibody postman>Raw>JSON. dan pengisian body ini pasti undefined
    res.send('login coy')
  })
// kalo post, put, delete nanti hubungannya dengan database dan testnya harus pake postman

app.put('/username', (req, res) => {
  console.log("update berhasil")
  // lowbat co

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

//code masih berjalan disisi server, belum ke sisi server client sehingga pada network fetch belum masuk datanya.
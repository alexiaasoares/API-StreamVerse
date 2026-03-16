// Primeiro precisamos criar o app usando o express

const express = require("express")
const app = express()

app.use(express.json())

const filmes = [
    {
        id: 1,
        title: "Barbie",
        description: "Uma boneca vive aventuras no mundo real",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjj9EkD8-Z-7WtqBdzNXl5nEfW6KLCDwm9CEeGHlNNsPWYl9hJSwX5ddZY2L9bv-4xhQoDoAtxmkfrg1d3rz7vYLUnZSKkaAQ6c5loQKemb91U7fQLK5BMsWMT_bSCBsX4Y8tCSMnxOWkjMsGrGSXvVfT782YME9KfAVO7g51roue8AD6Djqb7Ri-KUf5k/s2100/barbie.webp",
        genre: "Comédia/Fantasia",
        releaseYear: 2023
    }
]

const series = [
    {
        id: 1,
        title: "Stranger Things",
        description: "Grupo de amigos enfrenta mistérios sobrenaturais",
        image: "https://wallpapercave.com/wp/wp15621881.jpg://upload.wikimedia.org/wikipedia/en/f/f7/Stranger_Things_season_4.jpg",
        genre: "Ficção Científica/Terror",
        releaseYear: 2016
    }
]




// FILMES



// listar filmes (com filtro por gênero)
app.get("/filmes", function (req, res) {

    const genre = req.query.genre

    if (!genre) {
        return res.json(filmes)
    }

    const filmesFiltrados = filmes.filter(f =>
        f.genre.toLowerCase().includes(genre.toLowerCase())
    )

    res.json(filmesFiltrados)

})



// criar novo filme
app.post("/filmes", function (req, res) {

    const title = req.body.title
    const description = req.body.description
    const image = req.body.image
    const genre = req.body.genre
    const releaseYear = req.body.releaseYear

    if (!title || !description || !image || !genre || !releaseYear) {
        return res.status(400).json("Todos os campos são obrigatórios")
    }

    if (title.length <= 1) {
        return res.status(400).json("O título deve ter mais de 1 caractere")
    }

    const novoFilme = {
        id: 2,
        title: title,
        description: description,
        image: image,
        genre: genre,
        releaseYear: releaseYear
    }

    filmes.push(novoFilme)

    return res.status(201).json(novoFilme)
})



// buscar filme por id
app.get("/filmes/:id", function (req, res) {

    const id = parseInt(req.params.id)

    const filme = filmes.find(f => f.id == id)

    if (!filme) {
        return res.status(404).json("Filme não encontrado")
    }

    return res.json(filme)
})













// SÉRIES



// listar series (com filtro por gênero)
app.get("/series", function (req, res) {

    const genre = req.query.genre

    if (!genre) {
        return res.json(series)
    }

    const seriesFiltradas = series.filter(s =>
        s.genre.toLowerCase().includes(genre.toLowerCase())
    )

    return res.json(seriesFiltradas)
})



// criar nova série
app.post("/series", function (req, res) {

    const title = req.body.title
    const description = req.body.description
    const image = req.body.image
    const genre = req.body.genre
    const releaseYear = req.body.releaseYear

    if (!title || !description || !image || !genre || !releaseYear) {
        return res.status(400).json("Todos os campos são obrigatórios")
    }

    if (title.length <= 1) {
        return res.status(400).json("O título deve ter mais de 1 caractere")
    }

    const novaSerie = {
        id: 2,
        title: title,
        description: description,
        image: image,
        genre: genre,
        releaseYear: releaseYear
    }

    series.push(novaSerie)

    return res.status(201).json(novaSerie)
})




// buscar serie por id
app.get("/series/:id", function (req, res) {

    const id = parseInt(req.params.id)

    const serie = series.find(s => s.id == id)

    if (!serie) {
        return res.status(404).json("Série não encontrada")
    }

    return res.json(serie)
})













































//Segundo passo, colocar o servidor para rodar

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})
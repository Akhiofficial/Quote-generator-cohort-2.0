

let main = document.querySelector('main')

let btn = document.querySelector('button')


let quotes = [
    'The only way to do great work is to love what you do.',
    'Innovation distinguishes between a leader and a follower.',
    'Life is what happens when you\'re busy making other plans.',
    'The future belongs to those who believe in the beauty of their dreams.',
    'It is during our darkest moments that we must focus to see the light.',
    'The only impossible journey is the one you never begin.',
    'In the middle of difficulty lies opportunity.'
]


btn.addEventListener('click', () => {

    h1 = document.createElement('h1')

    x = Math.random() * 90
    y = Math.random() * 100

    c1 = Math.random() * 256
    c2 = Math.random() * 256
    c3 = Math.random() * 256

    f = Math.random() * 1000

    rot = Math.floor(Math.random() * 360)



    h1.innerHTML = quotes[Math.floor(Math.random() * quotes.length)]
    h1.style.color = "white"
    h1.style.fontSize = f + '%'
    // h1.style.height = '200px'
    // h1.style.width = '200px'
    // h1.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    h1.style.position = 'absolute'
    h1.style.rotate = rot + "deg"
    h1.style.top = y + "%"
    h1.style.left = x + '%'

    main.appendChild(h1)

})
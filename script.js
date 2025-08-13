function gridCreation(){
    container.innerHTML = '';
    const size = prompt('Pick any number under 100: ');
    if (size <= 100){
        for (let i = 0; i < size*size; i++){
            const square = document.createElement('div');
            square.setAttribute('class', 'grid-cube');
            square.style.flex = `0 0 calc(100%/${size})`;
            container.appendChild(square);
            square.addEventListener('mouseenter', function coloring(){
                square.style.backgroundColor = colorGenerator();
            })
        }
    } else{
        alert('Sorry, this number is TOO big')
    }

}

function colorGenerator(){
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}
function removeColor(){
    const squares = document.querySelectorAll('.grid-cube');
    Array.from(squares).forEach((square) => {
        square.style.backgroundColor = 'black';
    })
}
const container = document.querySelector('.container');
const gridSize = document.querySelector('.size');
const restart = document.querySelector('.restart');
restart.addEventListener('click', removeColor)
gridSize.addEventListener('click', gridCreation);
for (let i = 0; i < 16*16; i++){
    const square = document.createElement('div');
        square.setAttribute('class', 'grid-cube');
        square.style.flex = `0 0 calc(100%/16)`;
        container.appendChild(square);
        square.addEventListener('mouseenter', function coloring(){
            square.style.backgroundColor = colorGenerator();
        })}

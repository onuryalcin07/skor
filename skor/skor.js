let totalSkor1 = 0;
let totalSkor2 = 0;
let totalSkor3 = 0;
let totalSkor4 = 0;

const skorList = [];
const button = document.getElementById('skorButton')

const playerOne = document.getElementById('skorsPlayerOne')
const playerTwo = document.getElementById('skorsPlayerTwo')
const playerThree = document.getElementById('skorsPlayerThree')
const playerFour = document.getElementById('skorsPlayerFour')



skorButton.addEventListener('click', function(){
    const inp1 = document.getElementById('input1')
    const inp2 = document.getElementById('input2')
    const inp3 = document.getElementById('input3')
    const inp4 = document.getElementById('input4')

    const skor1 = parseInt(inp1.value)
    const skor2 = parseInt(inp2.value)
    const skor3 = parseInt(inp3.value)
    const skor4 = parseInt(inp4.value)

    let skorlar = [skor1, skor2, skor3, skor4];
 
 
    totalSkor1 += skor1;
    totalSkor2 += skor2;
    totalSkor3 += skor3;
    totalSkor4 += skor4;

    // totalSkor1 = totalSkor1 + skor1;
    // totalSkor2 = totalSkor2 + skor2;
    // totalSkor3 = totalSkor3 + skor3;
    // totalSkor4 = totalSkor4 + skor4;

    skorList.push(skorlar);
    
    document.getElementById('totalSkor1').innerText = totalSkor1;
    document.getElementById('totalSkor2').innerText = totalSkor2;
    document.getElementById('totalSkor3').innerText = totalSkor3;
    document.getElementById('totalSkor4').innerText = totalSkor4;

    
    inp1.value = ''
    inp2.value = ''
    inp3.value = ''
    inp4.value = ''



        const p1 = document.createElement('p')
        p1.textContent = skor1
        playerOne.append(p1)
        p1.className = 'text-center p-2 shadow-md'

        const p2 = document.createElement('p')
        p2.textContent = skor2
        playerTwo.append(p2)
        p2.className = 'text-center p-2 shadow-md'

        const p3 = document.createElement('p')
        p3.textContent = skor3
        playerThree.append(p3)
        p3.className = 'text-center p-2 shadow-md'

        const p4 = document.createElement('p')
        p4.textContent = skor4
        playerFour.append(p4)
        p4.className = 'text-center p-2 shadow-md'
})    
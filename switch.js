const dayNumber = Number(prompt('Kérem adjon meg egy számot 1 és 7 között. (Hétnapja 1-Hétfő 7-Vasárnap)'));

function getDayOfWeek(dayNumber){

    switch (dayNumber){
        case 1:
            alert('A megadott nap a hétfő');
            console.log('A megadott nap a hétfő');
            break;
        case 2:
            alert('A megadott nap a kedd');
            console.log('A megadott nap a kedd');
            break;
        case 3: 
            alert('A megadott nap a szerda');
            console.log('A megadott nap a szerda');
            break;
        case 4:    
            alert('A megadott nap a csütörtök');
            console.log('A megadott nap a csütörtök');
            break;
        case 5:    
            alert('A megadott nap a péntek');
            console.log('A megadott nap a péntek');
            break;
        default:
            alert('A megadott nap hétvége (szombat-vasárnap)');
            console.log('A megadott nap hétvége (szombat-vasárnap)');
            break;
    }
}

getDayOfWeek(dayNumber);

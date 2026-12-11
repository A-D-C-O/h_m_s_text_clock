// BEGIN SCRIPTS FOR SCROLLING

let scrollLink = document.getElementById('hms-clock');
scrollLink.addEventListener('click', event => {
    let element = document.getElementById("scroll-destination");
    element.scrollIntoView({behavior: 'smooth'});
    event.preventDefault(); // avoid internal scroll to anchor
    }
);

// END SCRIPTS FOR SCROLLING
// BEGIN SCRIPTS FOR SHOWING AND HIDING ABOUT POPUP

var hmsClock = document.getElementById('download');
var about = document.getElementById('about');
var xOut = document.getElementById('x-out');

// add click to dowload button to display
hmsClock.addEventListener('click', function(){
    about.style.display = "block"
});
// add click to popup to hide again once shown
xOut.addEventListener('click', function(){
    about.style.display = "none"
}); 

// END SCRIPTS FOR SHOWING AND HIDING ABOUT POPUP
// BEGIN SCRIPTS FOR COPY BUTTON

// function copy(code_div) {
//     let css = "css code"
//     let js = "js code"

//     let cssCode = document.getElementById("css")
//     cssCode.innerHTML.select();
    
//     // if (code_div === "css") {ss
//     //     navigator.clipboard.writeText(css);
//     // } else {
//     //     navigator.clipboard.writeText(js);
//     // }
// }

function copy(a) {

    function select(b) {
        if (b === "css") {
            return `
            .seconds, .minutes, .hours {
                display: inline-block;
                transform-origin: 50% 55%;
                background-color: transparent;
                padding: 0px;
                margin: 0px;
            }`

        } else {
            return `function TextClocks() {

                let allTexts = 
                document.querySelectorAll(
                    "h1, h2, h3, h4, h5, h6, p, li, dt, dd"
                );
            
                for (let allText of allTexts) {
            
                    const list = {
                        "s" : "<span class="seconds">s<span>",
                        "m" : "<span class="seconds">m<span>",
                        "h" : "<span class="seconds">h<span>",
                    }
            
                allText.innerHTML = allText.innerText.replace(/[smh]/g, i => list[i]);
                }
            }
                
            function setRotation(hand, count) {
                function now() {
                    let date = new Date();
                    if (hand === "seconds") {
                        return date.getSeconds();
                    } else if (hand === "minutes") {
                        return date.getMinutes();
                    } else {
                        let currentHour = date.getHours();
                        if (currentHour > 12) {
                            return currentHour - 12;
                        } else {
                            return currentHour;
                        }       
                    }
                }
            
                let currentTime = now(); 
                let currentHand = document.getElementsByClassName(hand);
                let minimum = 0; 
                let maximum = count;
                let newMinimum = 0; 
                let newMaximum = 359; 
                let normalized = 
                (newMaximum - newMinimum) * [ (currentTime - minimum) / 
                (maximum - minimum) ] + newMinimum;
            
                for(i = 0; i &#60; currentHand.length; i++) {
                    currentHand[i].style.transform = \`rotate(\${normalized}deg)\`;
                }
            }
                
            TextClocks();
            setRotation();
            setInterval(function(){ 
                    setRotation("seconds", 60);
                    setRotation("minutes", 60);
                    setRotation("hours", 12); 
            }, 1000);`
        }
    }



    var copyText = select(a);
    var el = document.createElement('textarea');
    el.value = copyText;
    console.log(el.value);
    el.setAttribute('readonly', '');
    el.style = {
        position: 'absolute',
        left: '-9999px'
    };
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
}



// END SCRIPTS FOR COPY BUTTON
// BEGIN SCRIPTS FOR DRAWING CLOCKS

let clockArray = document.querySelectorAll(".clock-test");

for (clock of clockArray) {

    function drawHand(hand, color) {
        let newHand = document.createElement('canvas');
        newHand.classList.add("hand", hand);
        newHand.id = hand;
        let newHandCTX = newHand.getContext("2d");
        newHand.height = 2000;
        newHand.width = 2000;
        newHandCTX.font ='1800pt Arial';
        newHandCTX.textAlign = "center";
        newHandCTX.textBaseline = 'middle';
        newHandCTX.fillStyle = color;
        newHandCTX.fillText(hand, 1000, 1000);
        newHand.style.height = '100%';
        newHand.style.width = '100%';
        clock.appendChild(newHand);
        // if (hand === "h") {
        //     newHand.classList.add(hand, "hand");
        // } else if (hand === "m") {
        //     newHand.classList.add(hand, "hand");
        // } else {
        //     newHand.classList.add(hand, "hand");
        // }
    }

    drawHand("h", "white"); //#ffe100
    drawHand("s", "white");
    drawHand("m", "white");
}

// END SCRIPTS FOR DRAWING CLOCKS
// BEGIN SCRIPTS FOR ANIMATING BODY TEXT
//BEGIN Inject spans and classes into html

function TextClocks() {

    let allTexts = document.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li, dt, dd, a"); 

    for (let allText of allTexts) {

        const list = {
            // 's' : `<span class="hairspace"> </span><span class="seconds">s</span><span class="hairspace"> </span>`,
            // 'm' : `<span class="hairspace"> </span><span class="minutes">m</span><span class="hairspace"> </span>`,
            // 'h' : `<span class="hairspace"> </span><span class="hours">h</span><span class="hairspace"> </span>`
            's' : `<span class="seconds">s</span>`,
            'm' : `<span class="minutes">m</span>`,
            'h' : `<span class="hours">h</span>`
        }
        
        allText.innerHTML = allText.innerText.replace(/[smh]/g, i => list[i]);  
    }
}

//END Inject spans and classes into html
// BEGIN Create new Date object & return seconds/minutes/hours to currentTime
function now(hand) {
    let date = new Date();
    if(hand === "seconds" || hand === "s" ) {
        return date.getSeconds();
    } else if (hand === "minutes" || hand === "m") {
        return date.getMinutes();
    } else {
        let currentHour = date.getHours();
        if(currentHour > 12) {
            return currentHour - 12;
        } else {
            return currentHour;
        }  
    }
}
// END Create new Date object & return seconds/minutes/hours to currentTime
// BEGIN set correct count of divisions in 360 rotation
function count(hand) {
    if(hand === "seconds" || hand === "minutes" || hand === "s" || hand === "m") {
        return 60
    } else {
        return 12
    }
}
// END set correct count of divisions in 360 rotation
// BEGIN set time zone and return to nnormalizedAdjusted
function getTimeZone(hand, city) { 

    if (hand === "hours" || hand === "h") { // Only adjust rotation for hours
        // check classList of container and apply correct adjustment
        if (city.classList.contains("LONDON")) { 
            return 200
        } else if (city.classList.contains("TOKYO")){
                return -100
        } else if (city.classList.contains("AMSTERDAM")) {
            return 200
        } else {
            return 0
        }
    } else { //return minutes and seconds unaltered
        return 0
    }
}
// END set time zone and return to nnormalizedAdjusted
//BEGIN setting rotation of hands
function setRotation(hand) {
    let currentHand = document.querySelectorAll(`.${hand}`);// collect all elements based on clock hand
    let currentTime = now(hand); // call "now" function above get seconds/minutes/hours
    // Original value range to be normalized to a new range:
    let minimum = 0; // Midnight on a new day
    let maximum = count(hand); // The total number steps in full rotation for given hand
    //New value range:
    let newMinimum = 0; // zero degrees rotation
    let newMaximum = 359; // full circle rotation minus one
    //Normalized value:
    let normalized = (newMaximum - newMinimum) * [ (currentTime - minimum) / (maximum - minimum) ] + newMinimum;
    //for loop to iterate rotatable h/m/s elements
    for(i = 0; i < currentHand.length; i++) { 
        //get container of rotatable element (should have class "rotatable_elements")
        let sectionContainer = currentHand[i].closest(".rotatable_elements");
        //prevent error by ensuring non-null result
        if (sectionContainer != null) {
            //call getTimeZone to check city and make adjustment to "normalized"
            let normalizedAdjusted = normalized + getTimeZone(hand, sectionContainer);
            if (hand === "hours") {
            }
            //style rotatable element with returned result
            currentHand[i].style.transform = `rotate(${normalizedAdjusted}deg)`;
        } else {
            console.log("null");
        }
    }
}

TextClocks();
setRotation();
setInterval(function(){ 
        setRotation("seconds");
        setRotation("minutes");
        setRotation("hours"); 
        setRotation("s");
        setRotation("m");
        setRotation("h"); 
}, 1000);
//BEGIN setting rotation of hands
// END SCRIPTS FOR ANIMATING BODY TEXT
// BEGIN SCRIPTS FOR TRANSLATING TIME TO TEXT
function startTime() {
    var today = new Date();
    var h = today.getHours();
    var m = today.getMinutes();

    if (m === 0) {
        document.getElementById('time').innerHTML = convertHourToName(h) + " " + convertMeridiem(h);
    } else if (m < 11) {
        document.getElementById('time').innerHTML = convertNumberToName(m) + " past " + convertHourToName(h) + " " + convertMeridiem(h);
    } else {
        document.getElementById('time').innerHTML = convertHourToName(h) + " " + convertNumberToName(m) + " " + convertMeridiem(h);
    }
    
    setTimeout(startTime, 500);
}

function convertHourToName(num) {
    if (num > 12) {
        num -= 12;
    }
    return convertNumberToName(num);
}

function convertMeridiem(num) {
    if (num > 12) {
        return "PM"
    } else {
        return "AM"
    }

}

function convertNumberToName(num) {

    var lowNames = ["oh", "one", "two", "three", 
                "four", "five", "six", "seven", "eight", "nine", 
                "ten", "eleven", "twelve", "thirteen", "fourteen", 
                "fifteen", "sixteen", "seventeen", 
                "eighteen", "nineteen"];

    var tensNames = ["twenty", "thirty", "forty", "fifty", 
                "sixty", "seventy", "eighty", "ninety"];

    var tens, ones, result;

    if (num < lowNames.length) {
        result = lowNames[num];
    } else {
        tens = Math.floor(num / 10);
        ones = num % 10;
        if (tens <= 9) {
            result = tensNames[tens - 2];
            if (ones > 0) {
                result += "-" + lowNames[ones];
            } 
        } else {
            result = "unknown"
        }
    }
    return result;
}

startTime();

// END SCRIPTS FOR TRANSLATING TIME TO TEXT
// BEGIN SCRIPTS FOR ANIMATING ANALOG CLOCK
var inc = 1000;

function analogClock() {
    const date = new Date();

    const hours = ((date.getHours() + 11) % 12 + 1);
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    
    const hour = hours * 30;
    const minute = minutes * 6;
    const second = seconds * 6;
    
    document.querySelector('.analog-hour').style.transform = `rotate(${hour}deg)`
    document.querySelector('.analog-minute').style.transform = `rotate(${minute}deg)`
    document.querySelector('.analog-second').style.transform = `rotate(${second}deg)`
}

setInterval(analogClock, inc);

// END SCRIPTS FOR ANIMATING ANALOG CLOCK
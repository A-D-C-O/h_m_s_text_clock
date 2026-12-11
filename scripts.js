// BEGIN SCRIPTS FOR SHOWING AND HIDING ABOUT POPUP

var about = document.getElementById('about');
var xOut = document.getElementById('x-out');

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

//canvas text is baked in as pixels at draw time, so the custom font must
//finish loading first or the letters would be stuck on the fallback forever
document.fonts.ready.then(() => {
    for (clock of clockArray) {

        function drawHand(hand, color) {
            let newHand = document.createElement('canvas');
            newHand.classList.add("hand", hand);
            newHand.id = hand;
            let newHandCTX = newHand.getContext("2d");
            newHand.height = 2000;
            newHand.width = 2000;
            newHandCTX.font = "1800pt 'Suisse Int\\'l Book', Arial";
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

        drawHand("h", "white");
        drawHand("s", "white");
        drawHand("m", "white");
    }
    //canvases just got created, so give them correct rotation immediately
    //instead of waiting up to 1s for the next interval tick
    rotateAllHands();
});

// END SCRIPTS FOR DRAWING CLOCKS
// BEGIN SCRIPTS FOR ANIMATING BODY TEXT
//BEGIN Inject spans and classes into html

function TextClocks() {

    //excludes #hms-clock since it's an anchor wrapping an h1; without this,
    //the anchor is processed first and its innerHTML overwrite destroys the
    //nested h1 before the h1 ever gets its own turn
    let allTexts = document.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li, dt, dd, a:not(#hms-clock)"); 

    for (let allText of allTexts) {

        const list = {
            // 's' : `<span class="hairspace"> </span><span class="seconds">s</span><span class="hairspace"> </span>`,
            // 'm' : `<span class="hairspace"> </span><span class="minutes">m</span><span class="hairspace"> </span>`,
            // 'h' : `<span class="hairspace"> </span><span class="hours">h</span><span class="hairspace"> </span>`
            's' : `<span class="seconds">s</span>`,
            'm' : `<span class="minutes">m</span>`,
            'h' : `<span class="hours">h</span>`
        }

        //the rotating letters use display:inline-block (required for the
        //rotate transform to apply), but an inline-block can introduce a
        //line-break opportunity at its own edges even with no surrounding
        //whitespace, letting the browser wrap mid-word. Wrapping the whole
        //word in white-space:nowrap keeps it atomic so that can't happen,
        //while words without s/h/m are left alone and still wrap normally.
        allText.innerHTML = allText.innerText.replace(/\S+/g, word => {
            if (!/[smh]/.test(word)) return word;
            let wrapped = word.replace(/[smh]/g, i => list[i]);
            return `<span style="white-space:nowrap">${wrapped}</span>`;
        });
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
        } else if (city.classList.contains("NAIROBI")) {
            return 240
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
function rotateAllHands() {
        setRotation("seconds");
        setRotation("minutes");
        setRotation("hours");
        setRotation("s");
        setRotation("m");
        setRotation("h");
}
rotateAllHands();
setInterval(rotateAllHands, 1000);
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
// BEGIN SCRIPTS FOR ANIMATED FAVICON

const faviconCanvas = document.createElement('canvas');
faviconCanvas.width = 64;
faviconCanvas.height = 64;
const faviconCTX = faviconCanvas.getContext('2d');
const faviconLink = document.getElementById('favicon');

function drawFavicon() {
    const date = new Date();
    const hours = ((date.getHours() + 11) % 12 + 1);
    const minutes = date.getMinutes();
    const hourAngle = hours * 30 + minutes * 0.5;

    faviconCTX.clearRect(0, 0, 64, 64);

    faviconCTX.beginPath();
    faviconCTX.arc(32, 32, 30, 0, 2 * Math.PI);
    faviconCTX.fillStyle = 'black';
    faviconCTX.fill();

    faviconCTX.save();
    faviconCTX.translate(32, 32);
    faviconCTX.rotate(hourAngle * Math.PI / 180);
    faviconCTX.fillStyle = 'white';
    faviconCTX.font = "bold 48px 'Suisse Int\\'l Book', Arial";
    faviconCTX.textAlign = 'center';
    faviconCTX.textBaseline = 'middle';
    faviconCTX.fillText('h', 0, 0);
    faviconCTX.restore();

    faviconLink.href = faviconCanvas.toDataURL('image/png');
}

drawFavicon();
setInterval(drawFavicon, 1000);

// END SCRIPTS FOR ANIMATED FAVICON
// BEGIN SCRIPTS FOR TIME-OF-DAY COLOR TRANSITION

//one color for the whole site at a time, keyed to the real clock, cycling
//through these 4 stops every 24 hours, evenly spaced 6 hours apart
const dayColors = [
    { hour: 5.5,  r: 214, g: 173, b: 67 },  // #d6ad43 — 5:30 AM
    { hour: 11.5, r: 222, g: 90,  b: 51 },  // #de5a33 — 11:30 AM
    { hour: 17.5, r: 60,  g: 74,  b: 172 }, // #3c4aac — 5:30 PM
    { hour: 23.5, r: 74,  g: 100, b: 67 }   // #4a6443 — 11:30 PM
];

function lerpChannel(a, b, t) {
    return Math.round(a + (b - a) * t);
}

function updatePageColor() {
    const now = new Date();
    const currentHour = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;

    //shift anything before the first stop (e.g. 2 AM) past the last stop
    //instead, so the whole cycle can be walked as one increasing sequence
    const t = currentHour < dayColors[0].hour ? currentHour + 24 : currentHour;

    let i = 0;
    while (i < dayColors.length - 1 && t >= dayColors[i + 1].hour) i++;

    const prev = dayColors[i];
    const next = dayColors[(i + 1) % dayColors.length];
    const nextHour = i === dayColors.length - 1 ? dayColors[0].hour + 24 : dayColors[i + 1].hour;
    const progress = (t - prev.hour) / (nextHour - prev.hour);

    const color = {
        r: lerpChannel(prev.r, next.r, progress),
        g: lerpChannel(prev.g, next.g, progress),
        b: lerpChannel(prev.b, next.b, progress)
    };

    //set once here; body, the clock circles, and the top-menu gradient all
    //reference var(--page-bg) in the stylesheet, so this single line updates
    //all of them together
    document.documentElement.style.setProperty('--page-bg', `rgb(${color.r}, ${color.g}, ${color.b})`);
}

updatePageColor();
setInterval(updatePageColor, 1000);

// END SCRIPTS FOR TIME-OF-DAY COLOR TRANSITION
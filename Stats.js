const inputBox1 = document.getElementById("type");
const inputBox2 = document.getElementById("duration");
const inputBox3 = document.getElementById("calories");
const listContainer = document.getElementById("list-container");
const date = document.getElementById("date");
let type1 = ""; 
let duration1 = "";
let calories1 = "";
let dateHolder = "";

let workoutData = JSON.parse(localStorage.getItem("array") || "[]");
let favourite = JSON.parse(localStorage.getItem("fav") || "[]");


let button = document.getElementById("addButton");
button.addEventListener("click", addTask);




function addTask() {
    if (inputBox1.value === '' || inputBox2.value === '' || inputBox3.value === '' || date.value === '') {
        alert("You must enter an activity");
    } else {
        let li = document.createElement("li");
        li.innerHTML = `${inputBox1.value} &emsp;&emsp; ${inputBox2.value} 
                        &emsp;&emsp;&emsp;&emsp;${inputBox3.value} 
                        &emsp;&emsp;&emsp;&emsp;&emsp;${date.value}&emsp;`;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        let heart = document.createElement("button");
        heart.id = "heart";
        span.innerHTML = "&#10006"; // cross icon
        heart.innerHTML = "&#10084"; // heart icon
        li.appendChild(span);
        li.appendChild(heart);
        span.style.marginRight = "10px"; // Add space between the icons
    }

    type1 = inputBox1.value;
    duration1 = inputBox2.value;
    calories1 = inputBox3.value;
    dateHolder = date.value;

    // Convert duration and calories to numbers before storing
    workoutData.push({ 
        date: date.value, 
        duration: Number(inputBox2.value), 
        calories: Number(inputBox3.value) 
    });

    saveData();
    /* ClearData(); */
}

console.log(workoutData);


listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        let index = e.target.getAttribute("data-index");
        workoutData.splice(index, 1);
        favourite.splice(index, 1);
        //remove from the array 
        saveData();
        showtask();
        console.log(workoutData);
    } else if (e.target.tagName === "BUTTON") {
        console.log("heart clicked");
        
        favourite.push({ 
        date: dateHolder, type: type1,
        duration: Number(inputBox2.value), 
        calories: Number(inputBox3.value) 
        });    
        saveData(); 
        console.log(favourite); 
    }
}, false);

function saveFavourite(){
    console.log("heart clicked");
    saveData();
    
}


/* function loadFavourite(){
    let favourite = localStorage.getItem("Favourite");
    Favourite = JSON.parse(favourite);

    /* alert("Favourite loaded!"); */
/* } */

function displayFavourite(){
    document.getElementById("type").innerHTML = favourite.WorkoutType;
    document.getElementById("duration").innerHTML = favourite.WorkoutDuration;
    document.getElementById("calories").innerHTML = favourite.CaloriesBurned;
    document.getElementById("date").innerHTML = favourite.WorkoutDate;
}


function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
    localStorage.setItem("array", JSON.stringify(workoutData)); 
    localStorage.setItem("fav", JSON.stringify(favourite));
}

if(localStorage.getItem("Favourite") != null){
    loadFavourite();
    displayFavourite();
}

function showtask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
    workoutData = JSON.parse(localStorage.getItem("array") || "[]"); 
}

function ClearData() {
    inputBox1.value = "";
    inputBox2.value = "";
    inputBox3.value = "";
    date.value = '';
}



showtask();
console.log("gabi+marcus");

/* localStorage.clear(); */




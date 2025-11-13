

var display = document.getElementById("display");
var startBTN = document.getElementById("start");
var stopBTN = document.getElementById("stop");
var resetBTN = document.getElementById("reset");

 var hours = 0;
 var minutes = 0;
 var seconds = 0;
 
 var time = null;


function showTime(){
    var h = hours
    var m = minutes
    var s = seconds
    
    
    if(h < 10){
        h = "0" + h
    }
    
    if(m < 10){
        m = "0" + m
    }
    
    if(s < 10){
        s = "0" + s
    }

    display.textContent = h + ":" + m + ":" + s; 
    
}


function startTime(){
    if(time !== null){
        return
    }
     
    time = setInterval(function(){
        seconds++;

        if(seconds === 60){

            seconds = 0;
            minutes++;
        }


        if(minutes === 60){

            minutes = 0;
            hours++;
        }
      
        showTime();
    },
    1000
)
}

function stopTimer(){
    clearInterval(time)
    time = null;
}
 
    function resetTimer(){
    clearInterval(time);
    time = null;


    hours = 0;
    minutes = 0;
    seconds = 0;
    showTime();

}


console.log("first")


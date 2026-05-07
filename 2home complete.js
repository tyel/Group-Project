if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "2home complete.html";
}

var myTasks = JSON.parse(localStorage.getItem("deadlines") || "[]");
var currentFilter = "All";

window.onload = function() {
    setInterval(refreshDisplay, 1000);
    showSection("home");
};

function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("deadlines")
    window.location.href = "index.html";
}

function showSection(id) {
    var sections = ["home", "dashboard", "how-to"];
    sections.forEach(function(sec) {
        document.getElementById(sec + "-section").classList.add("hidden");
        document.getElementById("nav-" + sec).classList.remove("active");
    });
    document.getElementById(id + "-section").classList.remove("hidden");
    document.getElementById("nav-" + id).classList.add("active");
}

function addNewTask() {
    var taskTitle = document.getElementById("taskInput").value;
    var taskDate = document.getElementById("dateInput").value;
    var taskPrio = document.getElementById("priorityInput").value;

    if (!taskTitle || !taskDate) 
        return alert("Huy! Fill up-an mo muna lahat bago mo i-submit.");

    myTasks.push({ 
        id: Date.now(), 
        user: localStorage.getItem("currentUser"), 
        title: taskTitle, 
        deadlineDate: new Date(taskDate).getTime(), 
        priorityLevel: taskPrio 
    });

    localStorage.setItem("deadlines", JSON.stringify(myTasks));
    document.getElementById("taskInput").value = "";
    refreshDisplay();
}

function deleteTask(id) {
    if (confirm("Delete this task?")) {
        myTasks = myTasks.filter(function(t) {
            return t.id !== id; 
        });

        localStorage.setItem("deadlines", JSON.stringify(myTasks));
        refreshDisplay();
    }
}

function setFilter(current) { 
    currentFilter = current; 
    var pills = document.querySelectorAll(".pill");

    pills.forEach(function(pill) { 
        pill.classList.remove("active"); 
    });

    document.getElementById("filter-" + current).classList.add("active");
    refreshDisplay(); 
}

function refreshDisplay() {
    var container = document.getElementById("taskDisplay");
    if (!container) 
        return;
    
    container.innerHTML = ""; 

    var red = 0, yellow = 0, green = 0;
    var now = new Date().getTime();
    var user = localStorage.getItem("currentUser");

    myTasks.forEach(function(task) {
        if (task.user !== user) 
            return;
        
        var diff = task.deadlineDate - now;
        var hrs = diff / 3600000;
        var color = "#10b981", label = "SAFE";

        if (hrs <= 0) { 
            color = "#64748b"; 
            label = "EXPIRED"; 
        }
        else if (hrs <= 24) { 
            color = "#ef4444"; 
            label = "CRITICAL"; 
            red++; 
        }
        else if (hrs <= 72) {
            color = "#f59e0b"; 
            label = "WARNING"; 
            yellow++; 
        }
        else { 
            green++; 
        }

        if (currentFilter !== "All" && label !== currentFilter) 
            return;

        var timeStr = "00d 00h 00m 00s";
        if (diff > 0) {
            var d = Math.floor (diff / 86400000);
            var h = Math.floor ( (diff % 86400000) / 3600000);
            var m = Math.floor ( (diff % 3600000) / 60000);
            var s = Math.floor ( (diff % 60000) / 1000);
            timeStr = d + "d " + h + "h " + m + "m " + s + "s";
        }

        container.innerHTML += "<div class=\"task-card\" style=\"border-top-color: " + color + "\">" +
            "<button class=\"delete-btn\" onclick=\"deleteTask(" + task.id + ")\">✕</button>" +
            "<span class=\"card-status\" style=\"color: " + color + "\">" + label + "</span>" +
            "<div class=\"card-title\">" + task.title + "</div>" +
            "<div class=\"card-priority\">Priority: " + task.priorityLevel + "</div>" +
            "<div class=\"card-timer\" style=\"color: " + color + "\">" + timeStr + "</div>" +
        "</div>";
    });

    document.getElementById("red-total").innerText = red;
    document.getElementById("yellow-total").innerText = yellow;
    document.getElementById("green-total").innerText = green;
}


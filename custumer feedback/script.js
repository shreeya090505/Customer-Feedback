let users = [];
let feedbacks = [];

function showRegister() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

function register() {

    let username = document.getElementById("registerUsername").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;
    let confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm){
    alert("Password do not match");
    return;
    }

    users.push({
        username: username,
        email: email,
        password: password
    });


    alert("Register Successful");

    showLogin();
}

function login() {

    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    if(username === "admin" && password === "admin123"){

        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("adminPage").classList.remove("hidden");

        loadFeedbacks();

    }else{

        let validUser = users.find(
            user => user.username === username && user.password === password
        );

        if(validUser){

            document.getElementById("loginPage").classList.add("hidden");
            document.getElementById("feedbackPage").classList.remove("hidden");

        }else{
            alert("Invalid Username and Password");
        }
    }
}

function submitFeedback() {

    let feedbackText = document.getElementById("feedbackText").value;

    if (feedbackText === ""){
        alert("Please enter Feedback");
        return;
    }

    let feedback = {
        id: feedbacks.length + 1,
        message: feedbackText,
        date: new Date().toLocaleDateString()
    };

    feedbacks.push(feedback);

    alert("Feedback Submitted");

    document.getElementById("feedbackText").value = "";

    document.getElementById("feedbackPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

function loadFeedbacks() {

    let table = document.getElementById("feedbackTable");

    table.innerHTML = "";

    feedbacks.forEach((item) =>{

        table.innerHTML += `
        <tr>
            <td>${item.id}</td>
            <td>${item.message}</td>
            <td>${item.date}</td>
            <td>
                <button class="action-btn">View</button>
                <button class="action-btn">Edit</button>
                <button class="action-btn" onclick="deleteFeedback(${item.id})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteFeedback(id) {

    feedbacks = feedbacks.filter(item => item.id !== id);

    loadFeedbacks();
}

function logout() {
    document.getElementById("adminPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

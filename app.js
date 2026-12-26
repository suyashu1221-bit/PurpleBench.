// ===================================
// PURPLEBENCH - MAIN JAVASCRIPT
// ===================================


// 1. INITIALIZE LOCAL STORAGE

function initializeApp() {

    if (!localStorage.getItem("purplebench_users")) {

        const sampleUsers = [
            {
                id: 1,
                name: "Aarav",
                branch: "Computer Science",
                year: "2nd Year",
                interests: ["Coding", "Gaming", "Music"],
                lookingFor: "Friends"
            },
            {
                id: 2,
                name: "Ananya",
                branch: "Information Technology",
                year: "2nd Year",
                interests: ["Movies", "Music", "Reading"],
                lookingFor: "Study Partner"
            },
            {
                id: 3,
                name: "Rohan",
                branch: "Computer Science",
                year: "1st Year",
                interests: ["Coding", "Sports", "Gaming"],
                lookingFor: "Project Teammate"
            }
        ];

        localStorage.setItem(
            "purplebench_users",
            JSON.stringify(sampleUsers)
        );
    }

    if (!localStorage.getItem("purplebench_matches")) {
        localStorage.setItem("purplebench_matches", JSON.stringify([]));
    }

    if (!localStorage.getItem("purplebench_requests")) {
        localStorage.setItem("purplebench_requests", JSON.stringify([]));
    }
}


// 2. GET USERS

function getUsers() {
    return JSON.parse(
        localStorage.getItem("purplebench_users")
    ) || [];
}


// 3. SAVE USERS

function saveUsers(users) {
    localStorage.setItem(
        "purplebench_users",
        JSON.stringify(users)
    );
}


// 4. GET CURRENT USER

function getCurrentUser() {
    return JSON.parse(
        localStorage.getItem("purplebench_currentUser")
    );
}


// 5. SAVE CURRENT USER

function setCurrentUser(user) {
    localStorage.setItem(
        "purplebench_currentUser",
        JSON.stringify(user)
    );
}


// 6. GET MATCHES

function getMatches() {
    return JSON.parse(
        localStorage.getItem("purplebench_matches")
    ) || [];
}


// 7. COMMUNITY GUIDELINES

const communityGuidelines = [
    "Respect every student.",
    "Never share someone else's personal information.",
    "Do not send unwanted or inappropriate messages.",
    "Respect everyone's privacy and boundaries.",
    "Report suspicious or harmful behaviour."
];


// 8. SIGNUP AND LOGIN FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    initializeApp();

    console.log("PurpleBench initialized successfully!");

    const signupForm = document.getElementById("signupForm");
    const showLogin = document.getElementById("showLogin");
    const message = document.getElementById("message");

    if (!signupForm) return;

    let isLogin = false;


    // SWITCH BETWEEN SIGNUP AND LOGIN

    if (showLogin) {

        showLogin.addEventListener("click", function (e) {

            e.preventDefault();

            isLogin = !isLogin;

            if (isLogin) {

                signupForm.innerHTML = `
                    <label>Full Name</label>
                    <input type="text" id="name"
                    placeholder="Enter your full name" required>

                    <label>Password</label>
                    <input type="password" id="password"
                    placeholder="Enter password" required>

                    <button type="submit" class="primary-button">
                        Login
                    </button>
                `;

                showLogin.textContent = "Create Account";

            } else {

                signupForm.innerHTML = `
                    <label>Full Name</label>
                    <input type="text" id="name"
                    placeholder="Enter your full name" required>

                    <label>Password</label>
                    <input type="password" id="password"
                    placeholder="Create password"
                    required minlength="6">

                    <button type="submit" class="primary-button">
                        Create Account
                    </button>
                `;

                showLogin.textContent = "Login";
            }

            message.textContent = "";
        });
    }


    // HANDLE SIGNUP AND LOGIN

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const password = document.getElementById("password").value;

        let users = getUsers();


        // LOGIN

        if (isLogin) {

            const user = users.find(function (u) {

                return u.name &&
                    u.name.toLowerCase() === name.toLowerCase() &&
                    u.password === password;

            });

            if (user) {

                setCurrentUser(user);

                window.location.href = "profile.html";

            } else {

                message.textContent = "Invalid name or password.";
                message.style.color = "red";
            }
        }


        // SIGNUP

        else {

            const existingUser = users.find(function (u) {

                return u.name &&
                    u.name.toLowerCase() === name.toLowerCase();

            });

            if (existingUser) {

                message.textContent = "This name is already registered.";
                message.style.color = "red";

                return;
            }

            const newUser = {

                id: Date.now(),
                name: name,
                password: password,
                branch: "",
                year: "",
                interests: [],
                lookingFor: ""

            };

            users.push(newUser);

            saveUsers(users);

            setCurrentUser(newUser);

            window.location.href = "profile.html";
        }

    });

});


// 9. PROFILE FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    const profileForm = document.getElementById("profileForm");

    if (!profileForm) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {

        window.location.href = "signup.html";
        return;
    }


    // AUTOMATICALLY FILL NAME

    const profileName = document.getElementById("profileName");

    profileName.value = currentUser.name;
    profileName.readOnly = true;


    // FILL EXISTING PROFILE DETAILS

    document.getElementById("branch").value = currentUser.branch || "";
    document.getElementById("year").value = currentUser.year || "";
    document.getElementById("lookingFor").value = currentUser.lookingFor || "";

    document.querySelectorAll(".interest-options input").forEach(function (checkbox) {

        checkbox.checked = (currentUser.interests || []).includes(checkbox.value);

    });


    // SAVE PROFILE
profileForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Profile form is working!");

        const branch = document.getElementById("branch").value;
        const year = document.getElementById("year").value;
        const lookingFor = document.getElementById("lookingFor").value;

        const interests = Array.from(
            document.querySelectorAll(".interest-options input:checked")
        ).map(function (checkbox) {
            return checkbox.value;
        });


        const profileMessage = document.getElementById("profileMessage");


        // CHECK INTERESTS

        if (interests.length === 0) {

            profileMessage.textContent =
                "Please select at least one interest.";

            profileMessage.style.color = "red";

            return;
        }


        // UPDATE USER DETAILS

        currentUser.branch = branch;
        currentUser.year = year;
        currentUser.interests = interests;
        currentUser.lookingFor = lookingFor;


        // UPDATE EXISTING USER

        let users = getUsers();

        const index = users.findIndex(function (user) {

            return user.id === currentUser.id;

        });

        if (index !== -1) {

            users[index] = currentUser;

        } else {

            users.push(currentUser);

        }


        // SAVE UPDATED DATA

        saveUsers(users);

        setCurrentUser(currentUser);


        // SHOW SUCCESS MESSAGE

        profileMessage.textContent =
            "Your profile has been saved successfully! 💜";

        profileMessage.style.color = "#c5a0ff";
        profileMessage.style.marginTop = "20px";
        profileMessage.style.textAlign = "center";

    });

});


// ===================================
// 10. DISCOVER STUDENTS
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const discoverContainer = document.getElementById("discoverContainer");

    if (!discoverContainer) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.location.href = "signup.html";
        return;
    }

    const users = getUsers();

    const otherUsers = users.filter(function (user) {
        return user.id !== currentUser.id;
    });

    if (otherUsers.length === 0) {
        discoverContainer.innerHTML = "<p>No students found yet.</p>";
        return;
    }

    otherUsers.forEach(function (user) {

        const commonInterests = user.interests.filter(function (interest) {
            return currentUser.interests.includes(interest);
        });

        const card = document.createElement("div");
        card.className = "student-card";

        card.innerHTML = `
            <div class="student-avatar">💜</div>

            <h2>${user.name}</h2>

            <p>${user.branch} | ${user.year}</p>

            <p>Looking for: ${user.lookingFor}</p>

            <p>Common Interests:</p>

            <div>
                ${commonInterests.length > 0
                    ? commonInterests.map(i => `<span class="interest-tag">${i}</span>`).join("")
                    : "<span class='interest-tag'>Explore new interests</span>"
                }
            </div>

            <div class="student-actions">
                <button class="skip-button">Skip</button>
                <button class="hi-button">Say Hi 💜</button>
            </div>
        `;

        const skipButton = card.querySelector(".skip-button");
        const hiButton = card.querySelector(".hi-button");

        skipButton.addEventListener("click", function () {
            card.remove();
        });

        hiButton.addEventListener("click", function () {

            let requests = JSON.parse(
                localStorage.getItem("purplebench_requests")
            ) || [];

            const alreadySent = requests.some(function (request) {
                return request.from === currentUser.id &&
                    request.to === user.id;
            });

            if (alreadySent) {
                alert("You have already sent a request!");
                return;
            }

            requests.push({
                from: currentUser.id,
                to: user.id
            });

            localStorage.setItem(
                "purplebench_requests",
                JSON.stringify(requests)
            );

            alert("Friend request sent! 💜");

            card.remove();
        });

        discoverContainer.appendChild(card);

    });

});

// ===================================
// 11. MATCHES AND CHAT FUNCTIONALITY
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const matchesContainer = document.getElementById("matchesContainer");

    if (!matchesContainer) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.location.href = "signup.html";
        return;
    }


    // DISPLAY REQUESTS AND MATCHES

    function displayMatches() {

        matchesContainer.innerHTML = "";

        const users = getUsers();

        let requests = JSON.parse(
            localStorage.getItem("purplebench_requests")
        ) || [];

        let matches = getMatches();


        // INCOMING REQUESTS

        const incomingRequests = requests.filter(function (request) {
            return request.to === currentUser.id;
        });

        const requestHeading = document.createElement("h2");
        requestHeading.textContent = "Friend Requests 💌";
        matchesContainer.appendChild(requestHeading);


        if (incomingRequests.length === 0) {

            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No new friend requests yet.";
            matchesContainer.appendChild(emptyMessage);

        }


        incomingRequests.forEach(function (request) {

            const sender = users.find(function (user) {
                return user.id === request.from;
            });

            if (!sender) return;

            const card = document.createElement("div");
            card.className = "match-card";

            const info = document.createElement("div");
            info.className = "match-info";

            const name = document.createElement("h2");
            name.textContent = sender.name;

            const description = document.createElement("p");
            description.textContent = "Wants to connect with you!";

            const acceptButton = document.createElement("button");
            acceptButton.className = "chat-button";
            acceptButton.textContent = "Accept 💜";

            info.appendChild(name);
            info.appendChild(description);

            card.appendChild(info);
            card.appendChild(acceptButton);

            matchesContainer.appendChild(card);


            // ACCEPT REQUEST

            acceptButton.addEventListener("click", function () {

                let allMatches = getMatches();

                allMatches.push({
                    user1: currentUser.id,
                    user2: sender.id
                });

                localStorage.setItem(
                    "purplebench_matches",
                    JSON.stringify(allMatches)
                );

                requests = requests.filter(function (item) {
                    return !(
                        item.from === sender.id &&
                        item.to === currentUser.id
                    );
                });

                localStorage.setItem(
                    "purplebench_requests",
                    JSON.stringify(requests)
                );

                alert("You are now connected! 💜");

                displayMatches();

            });

        });


        // DISPLAY MATCHED STUDENTS

        const matchHeading = document.createElement("h2");
        matchHeading.textContent = "Your Matches 💜";
        matchHeading.style.marginTop = "35px";

        matchesContainer.appendChild(matchHeading);


        const myMatches = matches.filter(function (match) {

            return match.user1 === currentUser.id ||
                match.user2 === currentUser.id;

        });


        if (myMatches.length === 0) {

            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "Your matches will appear here.";
            matchesContainer.appendChild(emptyMessage);

        }


        myMatches.forEach(function (match) {

            const otherId = match.user1 === currentUser.id
                ? match.user2
                : match.user1;

            const otherUser = users.find(function (user) {
                return user.id === otherId;
            });

            if (!otherUser) return;

            const card = document.createElement("div");
            card.className = "match-card";

            const info = document.createElement("div");
            info.className = "match-info";

            const name = document.createElement("h2");
            name.textContent = otherUser.name;

            const description = document.createElement("p");
            description.textContent = "You are connected!";

            const chatButton = document.createElement("button");
            chatButton.className = "chat-button";
            chatButton.textContent = "Chat 💬";

            info.appendChild(name);
            info.appendChild(description);

            card.appendChild(info);
            card.appendChild(chatButton);

            matchesContainer.appendChild(card);


            // OPEN CHAT

            chatButton.addEventListener("click", function () {

                openChat(otherUser);

            });

        });

    }


    // CHAT FUNCTION

    function openChat(otherUser) {

        const oldChat = document.getElementById("activeChat");

        if (oldChat) {
            oldChat.remove();
        }

        const chatBox = document.createElement("div");
        chatBox.id = "activeChat";
        chatBox.className = "chat-box";
        chatBox.style.display = "block";

        const heading = document.createElement("h2");
        heading.textContent = "Chat with " + otherUser.name;

        const messages = document.createElement("div");
        messages.className = "chat-messages";

        const inputArea = document.createElement("div");
        inputArea.className = "chat-input-area";

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Write a message...";

        const sendButton = document.createElement("button");
        sendButton.textContent = "Send";

        inputArea.appendChild(input);
        inputArea.appendChild(sendButton);

        chatBox.appendChild(heading);
        chatBox.appendChild(messages);
        chatBox.appendChild(inputArea);

        matchesContainer.appendChild(chatBox);


        // DISPLAY SAVED MESSAGES

        const chatKey = "chat_" + [
            currentUser.id,
            otherUser.id
        ].sort().join("_");

        function displayMessages() {

            messages.innerHTML = "";

            const savedMessages = JSON.parse(
                localStorage.getItem(chatKey)
            ) || [];

            savedMessages.forEach(function (msg) {

                const message = document.createElement("div");
                message.className = "chat-message";

                message.textContent =
                    msg.sender + ": " + msg.text;

                messages.appendChild(message);

            });

            messages.scrollTop = messages.scrollHeight;
        }

        displayMessages();


        // SEND MESSAGE

        function sendMessage() {

            const text = input.value.trim();

            if (text === "") return;

            const savedMessages = JSON.parse(
                localStorage.getItem(chatKey)
            ) || [];

            savedMessages.push({
                sender: currentUser.name,
                text: text
            });

            localStorage.setItem(
                chatKey,
                JSON.stringify(savedMessages)
            );

            input.value = "";

            displayMessages();

        }

        sendButton.addEventListener("click", sendMessage);

        input.addEventListener("keypress", function (e) {

            if (e.key === "Enter") {
                sendMessage();
            }

        });

    }


    // INITIAL DISPLAY

    displayMatches();

});

// 12. INTEREST GROUPS FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    const groupsContainer = document.getElementById("groupsContainer");

    if (!groupsContainer) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.location.href = "signup.html";
        return;
    }

    let joinedGroups = JSON.parse(
        localStorage.getItem("purplebench_groups_" + currentUser.id)
    ) || [];

    const buttons = document.querySelectorAll(".join-group");
    const myGroups = document.getElementById("myGroups");

    function updateGroups() {

        buttons.forEach(function (button) {

            const groupName = button.dataset.group;

            if (joinedGroups.includes(groupName)) {
                button.textContent = "Joined ✓";
                button.classList.add("joined");
            } else {
                button.textContent = "Join Group";
                button.classList.remove("joined");
            }

        });

        if (joinedGroups.length === 0) {
            myGroups.textContent = "You haven't joined any groups yet.";
        } else {
            myGroups.textContent = joinedGroups.join(" 💜 ");
        }

    }

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const groupName = button.dataset.group;

            if (joinedGroups.includes(groupName)) {

                joinedGroups = joinedGroups.filter(function (group) {
                    return group !== groupName;
                });

            } else {

                joinedGroups.push(groupName);

            }

            localStorage.setItem(
                "purplebench_groups_" + currentUser.id,
                JSON.stringify(joinedGroups)
            );

            updateGroups();

        });

    });

    updateGroups();

});


// 13. SETTINGS FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    const settingsSection = document.querySelector(".settings-section");

    if (!settingsSection) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.location.href = "signup.html";
        return;
    }

    // PROFILE VISIBILITY

    const visibilityButton = document.getElementById("visibilityButton");

    let isHidden = currentUser.isHidden || false;

    function updateVisibility() {
        visibilityButton.textContent = isHidden
            ? "Show My Profile"
            : "Hide My Profile";
    }

    visibilityButton.addEventListener("click", function () {

        isHidden = !isHidden;
        currentUser.isHidden = isHidden;

        setCurrentUser(currentUser);

        const users = getUsers();
        const index = users.findIndex(user => user.id === currentUser.id);

        if (index !== -1) {
            users[index].isHidden = isHidden;
            saveUsers(users);
        }

        updateVisibility();

        alert(isHidden
            ? "Your profile is now hidden."
            : "Your profile is now visible.");

    });

    updateVisibility();


    // BLOCK USERS

    const blockButton = document.getElementById("blockButton");
    const blockedUsersText = document.getElementById("blockedUsers");

    let blockedUsers = JSON.parse(
        localStorage.getItem("purplebench_blocked_" + currentUser.id)
    ) || [];

   function updateBlockedUsers() {

    if (blockedUsers.length === 0) {
        blockedUsersText.textContent = "No users blocked.";
        return;
    }

    const users = getUsers();

    const names = blockedUsers.map(function (id) {
        const user = users.find(user => user.id === id);
        return user ? user.name : "Unknown User";
    });

    blockedUsersText.textContent = "Blocked: " + names.join(", ");
}

    blockButton.addEventListener("click", function () {

        const name = prompt("Enter the full name of the student you want to block:");

        if (!name) return;

        const users = getUsers();

        const selectedUser = users.find(user =>
            user.name.toLowerCase() === name.trim().toLowerCase() &&
            user.id !== currentUser.id
        );

        if (!selectedUser) {
            alert("Student not found.");
            return;
        }

        if (blockedUsers.includes(selectedUser.id)) {
            alert("This student is already blocked.");
            return;
        }

        blockedUsers.push(selectedUser.id);

        localStorage.setItem(
            "purplebench_blocked_" + currentUser.id,
            JSON.stringify(blockedUsers)
        );

        updateBlockedUsers();
        alert("User blocked successfully.");

    });

    updateBlockedUsers();


    // COMMUNITY GUIDELINES

    const guidelinesButton = document.getElementById("guidelinesButton");
    const guidelinesContent = document.getElementById("guidelinesContent");

    guidelinesButton.addEventListener("click", function () {

        guidelinesContent.innerHTML = "";

        communityGuidelines.forEach(function (rule) {
            const paragraph = document.createElement("p");
            paragraph.textContent = "💜 " + rule;
            guidelinesContent.appendChild(paragraph);
        });

    });


    // LOGOUT

    document.getElementById("logoutButton").addEventListener("click", function () {

        if (confirm("Are you sure you want to logout?")) {
            setCurrentUser(null);
            window.location.href = "index.html";
        }

    });


    // DELETE ACCOUNT

    document.getElementById("deleteButton").addEventListener("click", function () {

        const confirmation = confirm(
            "Are you sure? Your account will be permanently deleted from this browser."
        );

        if (!confirmation) return;

        const users = getUsers().filter(user => user.id !== currentUser.id);
        saveUsers(users);

        localStorage.removeItem("purplebench_currentUser");
        localStorage.removeItem("purplebench_groups_" + currentUser.id);
        localStorage.removeItem("purplebench_blocked_" + currentUser.id);

        const requests = JSON.parse(
            localStorage.getItem("purplebench_requests")
        ) || [];

        localStorage.setItem(
            "purplebench_requests",
            JSON.stringify(requests.filter(request =>
                request.from !== currentUser.id &&
                request.to !== currentUser.id
            ))
        );

        alert("Your account has been deleted.");

        window.location.href = "index.html";

    });

});
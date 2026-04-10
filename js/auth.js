(function () {
    var USERS_KEY = "electroStoreUsers";
    var CURRENT_USER_KEY = "electroStoreCurrentUser";

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch (error) {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
        } catch (error) {
            return null;
        }
    }

    function setCurrentUser(user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }

    function clearCurrentUser() {
        localStorage.removeItem(CURRENT_USER_KEY);
    }

    function showMessage(container, message, isSuccess) {
        if (!container) {
            return;
        }

        container.textContent = message;
        container.classList.remove("success", "error");
        container.classList.add(isSuccess ? "success" : "error");
    }

    function normalizeEmail(email) {
        return email.trim().toLowerCase();
    }

    function renderAuthControls() {
        var authContainers = document.querySelectorAll("[data-auth-controls]");
        var currentUser = getCurrentUser();

        authContainers.forEach(function (container) {
            if (!currentUser) {
                container.innerHTML = '<a href="login.html">login<i class="bi bi-box-arrow-in-right"></i></a><a href="register.html">sign up<i class="bi bi-person-fill-add"></i></a>';
                return;
            }

            container.innerHTML = '<span class="user-chip">Hi, ' + currentUser.name + '</span><button type="button" class="logout-btn">logout<i class="bi bi-box-arrow-right"></i></button>';
            var logoutButton = container.querySelector(".logout-btn");

            logoutButton.addEventListener("click", function () {
                clearCurrentUser();
                renderAuthControls();

                if (window.location.pathname.toLowerCase().indexOf("login.html") !== -1 || window.location.pathname.toLowerCase().indexOf("register.html") !== -1) {
                    window.location.href = "index.html";
                }
            });
        });
    }

    function setupMenuToggle() {
        var toggleButton = document.querySelector("[data-menu-toggle]");
        var menuPanel = document.querySelector("[data-menu-panel]");

        if (!toggleButton || !menuPanel) {
            return;
        }

        toggleButton.addEventListener("click", function () {
            var isOpen = menuPanel.classList.toggle("open");
            toggleButton.setAttribute("aria-expanded", String(isOpen));
        });
    }

    function setupPasswordToggles() {
        var buttons = document.querySelectorAll("[data-toggle-password]");

        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                var fieldId = button.getAttribute("data-toggle-password");
                var input = document.getElementById(fieldId);
                var icon = button.querySelector("i");

                if (!input) {
                    return;
                }

                var isPassword = input.getAttribute("type") === "password";
                input.setAttribute("type", isPassword ? "text" : "password");

                if (icon) {
                    icon.className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
                }
            });
        });
    }

    function setupRegisterForm() {
        var form = document.getElementById("registerForm");
        if (!form) {
            return;
        }

        var messageBox = document.querySelector("[data-auth-message]");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var name = form.name.value.trim();
            var email = normalizeEmail(form.email.value);
            var password = form.password.value;
            var confirmPassword = form.confirmPassword.value;

            if (!name || !email || !password || !confirmPassword) {
                showMessage(messageBox, "Please fill in every required field.", false);
                return;
            }

            if (password.length < 6) {
                showMessage(messageBox, "Password must be at least 6 characters long.", false);
                return;
            }

            if (password !== confirmPassword) {
                showMessage(messageBox, "Passwords do not match. Please try again.", false);
                return;
            }

            var users = getUsers();
            var userExists = users.some(function (user) {
                return user.email === email;
            });

            if (userExists) {
                showMessage(messageBox, "An account with that email already exists.", false);
                return;
            }

            var newUser = {
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);
            saveUsers(users);
            setCurrentUser({
                name: newUser.name,
                email: newUser.email
            });

            showMessage(messageBox, "Registration successful. Redirecting to the homepage...", true);

            window.setTimeout(function () {
                window.location.href = "index.html";
            }, 1200);
        });
    }

    function setupLoginForm() {
        var form = document.getElementById("loginForm");
        if (!form) {
            return;
        }

        var messageBox = document.querySelector("[data-auth-message]");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var email = normalizeEmail(form.email.value);
            var password = form.password.value;

            if (!email || !password) {
                showMessage(messageBox, "Enter your email and password to continue.", false);
                return;
            }

            var users = getUsers();
            var matchedUser = users.find(function (user) {
                return user.email === email && user.password === password;
            });

            if (!matchedUser) {
                showMessage(messageBox, "Invalid email or password. Please try again.", false);
                return;
            }

            setCurrentUser({
                name: matchedUser.name,
                email: matchedUser.email
            });

            showMessage(messageBox, "Login successful. Redirecting to the homepage...", true);

            window.setTimeout(function () {
                window.location.href = "index.html";
            }, 1200);
        });
    }

    setupMenuToggle();
    setupPasswordToggles();
    setupRegisterForm();
    setupLoginForm();
    renderAuthControls();
})();

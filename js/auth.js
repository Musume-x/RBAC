const USERS = [
  { username: "admin", password: "admin123", role: "admin", name: "Admin User" },
  { username: "staff", password: "staff123", role: "staff", name: "Staff User" },
  { username: "student", password: "student123", role: "student", name: "Student User" }
];

const DASHBOARDS = {
  admin: "dashboard/admin-dashboard.html",
  staff: "dashboard/staff-dashboard.html",
  student: "dashboard/student-dashboard.html"
};

function login(username, password) {
  const user = USERS.find(function (account) {
    return account.username === username && account.password === password;
  });

  if (!user) {
    return null;
  }

  const session = {
    username: user.username,
    role: user.role,
    name: user.name
  };

  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && DASHBOARDS[session.role]) {
      return session;
    }
  } catch (error) {
    sessionStorage.removeItem("session");
  }

  return null;
}

function dashboardForRole(role, fromDashboard) {
  const path = DASHBOARDS[role];
  if (!path) {
    return null;
  }

  return fromDashboard ? "../" + path : path;
}

function redirectToDashboard(role, fromDashboard) {
  const destination = dashboardForRole(role, fromDashboard);
  if (destination) {
    window.location.href = destination;
  }
}

function requireRole(role) {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
    return null;
  }

  if (session.role !== role) {
    redirectToDashboard(session.role, true);
    return null;
  }

  return session;
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}

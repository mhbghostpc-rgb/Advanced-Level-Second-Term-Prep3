(function (window) {
  const LOGIN_PATH = "login.html";

  function hideProtectedContent() {
    if (window.document?.documentElement) {
      window.document.documentElement.style.visibility = "hidden";
    }
  }

  function revealProtectedContent() {
    if (window.document?.documentElement) {
      window.document.documentElement.style.visibility = "visible";
    }
  }

  function redirectToLogin() {
    window.location.replace(LOGIN_PATH);
  }

  function hasAuth() {
    return !!window.Auth;
  }

  function guardMainPage() {
    if (!hasAuth() || typeof window.Auth.guardMainPage !== "function") {
      redirectToLogin();
      return;
    }

    hideProtectedContent();
    window.Auth.guardMainPage(revealProtectedContent);
  }

  function guardAdminPage() {
    if (!hasAuth() || typeof window.Auth.guardAdminPage !== "function") {
      redirectToLogin();
      return;
    }

    hideProtectedContent();
    window.Auth.guardAdminPage(revealProtectedContent);
  }

  async function ensureMainAccess() {
    if (!hasAuth() || typeof window.Auth.checkAccess !== "function") {
      redirectToLogin();
      return false;
    }

    const result = await window.Auth.checkAccess({ requireAdmin: false });
    if (!result.allowed) {
      redirectToLogin();
      return false;
    }

    revealProtectedContent();

    return true;
  }

  async function ensureAdminAccess() {
    if (!hasAuth() || typeof window.Auth.checkAccess !== "function") {
      redirectToLogin();
      return false;
    }

    const result = await window.Auth.checkAccess({ requireAdmin: true });
    if (!result.allowed) {
      redirectToLogin();
      return false;
    }

    revealProtectedContent();

    return true;
  }

  window.PageGuard = {
    redirectToLogin,
    guardMainPage,
    guardAdminPage,
    ensureMainAccess,
    ensureAdminAccess,
  };
})(window);

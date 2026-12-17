
package controller;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import database.DBConnection;
import security.PasswordUtil;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        String username = request.getParameter("username");
        String password = request.getParameter("password");
        String loginType = request.getParameter("loginType");

        // ADMIN LOGIN
        if ("ADMIN".equals(loginType)) {

            if ("admin".equals(username) &&
                "Admin@123".equals(password)) {

                HttpSession session = request.getSession();
                session.setAttribute("username", username);
                session.setAttribute("role", "ADMIN");

                response.sendRedirect(
                    request.getContextPath() + "/dashboard.jsp");

            } else {
                response.sendRedirect(
                    request.getContextPath() +
                    "/admin-login.jsp?error=invalid");
            }

            return;
        }

        // EMPLOYEE LOGIN
        if ("EMPLOYEE".equals(loginType)) {

            String sql =
                "SELECT user_id, username, password, role " +
                "FROM users WHERE username = ? AND role = 'EMPLOYEE'";

            try (Connection connection = DBConnection.getConnection()) {

                if (connection == null) {
                    response.sendRedirect(
                        request.getContextPath() +
                        "/login.jsp?error=database");
                    return;
                }

                try (PreparedStatement statement =
                         connection.prepareStatement(sql)) {

                    statement.setString(1, username);

                    try (ResultSet result = statement.executeQuery()) {

                        if (result.next()) {

                            String storedPassword =
                                result.getString("password");

                            if (PasswordUtil.verifyPassword(
                                    password, storedPassword)) {

                                HttpSession session = request.getSession();
                                session.setAttribute("user_id",
                                    result.getInt("user_id"));
                                session.setAttribute("username",
                                    result.getString("username"));
                                session.setAttribute("role", "EMPLOYEE");

                                response.sendRedirect(
                                    request.getContextPath() +
                                    "/employee-dashboard.jsp");

                                return;
                            }
                        }
                    }
                }

            } catch (SQLException e) {
                e.printStackTrace();

                response.sendRedirect(
                    request.getContextPath() +
                    "/login.jsp?error=database");
                return;
            }

            response.sendRedirect(
                request.getContextPath() + "/login.jsp?error=invalid");
            return;
        }

        response.sendRedirect(
            request.getContextPath() + "/login.jsp?error=invalid");
    }
}

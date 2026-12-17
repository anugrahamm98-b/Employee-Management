
package controller;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import database.DBConnection;
import security.PasswordUtil;

@WebServlet("/register")
public class RegisterServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        String username = request.getParameter("username");
        String password = request.getParameter("password");

        if (username == null || password == null ||
            username.trim().isEmpty() || password.isEmpty()) {

            response.sendRedirect(
                request.getContextPath() + "/register.jsp?error=empty");
            return;
        }

        // Hash the password before saving
        String hashedPassword = PasswordUtil.hashPassword(password);

        String sql = "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";

        try (Connection connection = DBConnection.getConnection()) {

            if (connection == null) {
                response.sendRedirect(
                    request.getContextPath() + "/register.jsp?error=database");
                return;
            }

            try (PreparedStatement statement =
                     connection.prepareStatement(sql)) {

                statement.setString(1, username.trim());
                statement.setString(2, hashedPassword);
                statement.setString(3, "EMPLOYEE");

                statement.executeUpdate();

                response.sendRedirect(
                    request.getContextPath() + "/login.jsp?registered=success");
            }

        } catch (SQLException e) {

            e.printStackTrace();

            response.sendRedirect(
                request.getContextPath() + "/register.jsp?error=registration");
        }
    }
}

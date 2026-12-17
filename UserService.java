package service;

import model.User;
import interfaces.UserOperations;
import exception.InvalidInputException;

public class UserService implements UserOperations {

    private User[] users = new User[20];

    private int userCount = 0;


    // Registration
    @Override
    public boolean registerUser(
            String username,
            String password,
            String role) {

        try {

            // Username validation
            if (username == null ||
                    username.trim().isEmpty()) {

                throw new InvalidInputException(
                        "Username cannot be empty."
                );
            }


            // Password validation
            if (password == null ||
                    password.trim().isEmpty()) {

                throw new InvalidInputException(
                        "Password cannot be empty."
                );
            }


            // Role validation
            if (role == null ||
                    role.trim().isEmpty()) {

                throw new InvalidInputException(
                        "Role cannot be empty."
                );
            }


            // Role validation
            if (!role.equals("ADMIN") &&
                    !role.equals("EMPLOYEE")) {

                throw new InvalidInputException(
                        "Role must be ADMIN or EMPLOYEE."
                );
            }


            // Create user
            users[userCount] =
                    new User(
                            username,
                            password,
                            role
                    );

            userCount++;


            System.out.println(
                    "User registered successfully."
            );

            return true;


        } catch (InvalidInputException e) {

            System.out.println(
                    "Registration Error: "
                    + e.getMessage()
            );

            return false;
        }
    }


    // Login
    @Override
    public User login(
            String username,
            String password) {

        try {

            if (username == null ||
                    username.trim().isEmpty()) {

                throw new InvalidInputException(
                        "Username cannot be empty."
                );
            }


            if (password == null ||
                    password.trim().isEmpty()) {

                throw new InvalidInputException(
                        "Password cannot be empty."
                );
            }


            for (int i = 0; i < userCount; i++) {

                if (users[i].getUsername()
                        .equals(username)
                        &&
                    users[i].getPassword()
                        .equals(password)) {

                    System.out.println(
                            "Login successful."
                    );

                    return users[i];
                }
            }


            throw new InvalidInputException(
                    "Invalid username or password."
            );


        } catch (InvalidInputException e) {

            System.out.println(
                    "Login Error: "
                    + e.getMessage()
            );

            return null;
        }
    }
}
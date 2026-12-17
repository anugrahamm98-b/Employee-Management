package interfaces;

import model.User;

public interface UserOperations {

    boolean registerUser(
            String username,
            String password,
            String role
    );

    User login(
            String username,
            String password
    );
}
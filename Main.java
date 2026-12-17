import model.User;
import model.Employee;
import model.Department;

import service.UserService;
import service.EmployeeService;
import service.DepartmentService;

public class Main {

    public static void main(String[] args) {

        System.out.println(
                "================================="
        );

        System.out.println(
                "  EMPLOYEE MANAGEMENT SYSTEM"
        );

        System.out.println(
                "================================="
        );


        // Create services

        UserService userService =
                new UserService();

        EmployeeService employeeService =
                new EmployeeService();

        DepartmentService departmentService =
                new DepartmentService();


        // =============================
        // USER REGISTRATION
        // =============================

        System.out.println(
                "\n--- USER REGISTRATION ---"
        );


        userService.registerUser(
                "admin",
                "admin123",
                "ADMIN"
        );


        userService.registerUser(
                "anu",
                "12345",
                "EMPLOYEE"
        );


        // =============================
        // INVALID INPUT TEST
        // =============================

        System.out.println(
                "\n--- INVALID INPUT TEST ---"
        );


        userService.registerUser(
                "",
                "12345",
                "EMPLOYEE"
        );


        userService.registerUser(
                "test",
                "",
                "EMPLOYEE"
        );


        userService.registerUser(
                "test",
                "12345",
                "MANAGER"
        );


        // =============================
        // LOGIN
        // =============================

        System.out.println(
                "\n--- LOGIN ---"
        );


        User user =
                userService.login(
                        "admin",
                        "admin123"
                );


        if (user != null) {

            System.out.println(
                    "Logged in user:"
            );

            user.displayUser();
        }


        // =============================
        // INVALID LOGIN TEST
        // =============================

        System.out.println(
                "\n--- INVALID LOGIN TEST ---"
        );


        userService.login(
                "wronguser",
                "wrongpassword"
        );


        // =============================
        // DEPARTMENT
        // =============================

        System.out.println(
                "\n--- DEPARTMENT ---"
        );


        Department department =
                new Department(
                        1,
                        "Human Resources"
                );


        departmentService.addDepartment(
                department
        );


        // =============================
        // EMPLOYEE
        // =============================

        System.out.println(
                "\n--- EMPLOYEE ---"
        );


        Employee employee =
                new Employee(
                        101,
                        "Anu",
                        "anu@gmail.com",
                        "9876543210",
                        "Human Resources"
                );


        employeeService.addEmployee(
                employee
        );


        employeeService.displayEmployees();


        departmentService.displayDepartments();
    }
}
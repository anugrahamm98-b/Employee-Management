package service;

import model.Employee;

public class EmployeeService {

    private Employee[] employees = new Employee[50];
    private int employeeCount = 0;

    // Add employee
    public boolean addEmployee(Employee employee) {

        if (employee == null) {
            System.out.println("Employee details cannot be empty.");
            return false;
        }

        employees[employeeCount] = employee;
        employeeCount++;

        System.out.println("Employee added successfully.");

        return true;
    }

    // Display employees
    public void displayEmployees() {

        if (employeeCount == 0) {
            System.out.println("No employees available.");
            return;
        }

        for (int i = 0; i < employeeCount; i++) {

            employees[i].displayEmployee();

            System.out.println("----------------------");
        }
    }
}
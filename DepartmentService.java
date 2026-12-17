package service;

import model.Department;

public class DepartmentService {

    private Department[] departments = new Department[20];
    private int departmentCount = 0;

    // Add department
    public boolean addDepartment(Department department) {

        if (department == null) {
            System.out.println("Department cannot be empty.");
            return false;
        }

        departments[departmentCount] = department;
        departmentCount++;

        System.out.println("Department added successfully.");

        return true;
    }

    // Display departments
    public void displayDepartments() {

        if (departmentCount == 0) {
            System.out.println("No departments available.");
            return;
        }

        for (int i = 0; i < departmentCount; i++) {

            departments[i].displayDepartment();

            System.out.println("----------------------");
        }
    }
}

import React, { useState } from "react";

//useSate for login
//

function TaskDashboar() {
  const [isLoggedin, setIsloggedin] = useState(true);
  const [role, setRole] = useState("admin");

  const employees = [
    {
      id: 1,
      name: "Amina Yusuf",
      title: "Software Engineer",
      salary: 85000,
      department: "Engineering",
      email: "amina.yusuf@company.com",
    },
    {
      id: 2,
      name: "Mohamed Ali",
      title: "Project Manager",
      salary: 95000,
      department: "Management",
      email: "mohamed.ali@company.com",
    },
    {
      id: 3,
      name: "Fatima Noor",
      title: "UI/UX Designer",
      salary: 72000,
      department: "Design",
      email: "fatima.noor@company.com",
    },
    {
      id: 3,
      name: "James Kariuki",
      title: "Data Analyst",
      salary: 68000,
      department: "Analytics",
      email: "james.kariuki@company.com",
    },
    {
      id: 4,
      name: "Sophia Ahmed",
      title: "HR Specialist",
      salary: 60000,
      department: "Human Resources",
      email: "sophia.ahmed@company.com",
    },
    {
      id: 5,
      name: "David Mwangi",
      title: "DevOps Engineer",
      salary: 88000,
      department: "Engineering",
      email: "david.mwangi@company.com",
    },
    {
      id: 6,
      name: "Grace Wanjiru",
      title: "Marketing Coordinator",
      salary: 55000,
      department: "Marketing",
      email: "grace.wanjiru@company.com",
    },
    {
      id: 7,
      name: "Hassan Ibrahim",
      title: "QA Tester",
      salary: 62000,
      department: "Quality Assurance",
      email: "hassan.ibrahim@company.com",
    },
    {
      id: 8,
      name: "Linda Otieno",
      title: "Finance Officer",
      salary: 70000,
      department: "Finance",
      email: "linda.otieno@company.com",
    },
    {
      id: 9,
      name: "Peter Njoroge",
      title: "Backend Developer",
      salary: 80000,
      department: "Engineering",
      email: "peter.njoroge@company.com",
    },
    {
      id: 10,
      name: "Mary Wambui",
      title: "Frontend Developer",
      salary: 78000,
      department: "Engineering",
      email: "mary.wambui@company.com",
    },
    {
      id: 11,
      name: "Ali Hussein",
      title: "System Administrator",
      salary: 72000,
      department: "IT Support",
      email: "ali.hussein@company.com",
    },
    {
      id: 12,
      name: "Esther Chebet",
      title: "Content Writer",
      salary: 50000,
      department: "Marketing",
      email: "esther.chebet@company.com",
    },
    {
      id: 14,
      name: "John Kamau",
      title: "Business Analyst",
      salary: 75000,
      department: "Business",
      email: "john.kamau@company.com",
    },
    {
      id: 15,
      name: "Zainab Mohamed",
      title: "Product Manager",
      salary: 98000,
      department: "Product",
      email: "zainab.mohamed@company.com",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      inStock: true,
      price: 25.99,
      description: "Ergonomic wireless mouse with long battery life",
      category: "Electronics",
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      inStock: false,
      price: 89.5,
      description: "RGB backlit mechanical keyboard with blue switches",
      category: "Electronics",
    },
    {
      id: 3,
      name: "Noise Cancelling Headphones",
      inStock: true,
      price: 199.99,
      description: "Over-ear headphones with active noise cancellation",
      category: "Audio",
    },
    {
      id: 4,
      name: "Smartphone Stand",
      inStock: true,
      price: 15.0,
      description: "Adjustable aluminum stand for smartphones and tablets",
      category: "Accessories",
    },
    {
      id: 5,
      name: "Portable Charger",
      inStock: true,
      price: 45.75,
      description: "10,000mAh power bank with fast charging",
      category: "Electronics",
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      inStock: false,
      price: 60.0,
      description: "Compact speaker with deep bass and waterproof design",
      category: "Audio",
    },
    {
      id: 7,
      name: "Gaming Chair",
      inStock: true,
      price: 250.0,
      description: "Ergonomic chair with lumbar support and adjustable height",
      category: "Furniture",
    },
    {
      id: 8,
      name: "LED Desk Lamp",
      inStock: true,
      price: 35.2,
      description: "Energy-saving LED lamp with adjustable brightness",
      category: "Home",
    },
    {
      id: 9,
      name: "Smartwatch",
      inStock: true,
      price: 150.0,
      description: "Fitness tracking smartwatch with heart rate monitor",
      category: "Wearables",
    },
    {
      id: 10,
      name: "External Hard Drive",
      inStock: false,
      price: 120.0,
      description: "2TB portable hard drive with USB 3.0",
      category: "Storage",
    },
    {
      id: 11,
      name: "Laptop Backpack",
      inStock: true,
      price: 55.0,
      description: "Water-resistant backpack with padded laptop compartment",
      category: "Accessories",
    },
    {
      id: 12,
      name: "Coffee Maker",
      inStock: true,
      price: 80.0,
      description: "Programmable coffee maker with 12-cup capacity",
      category: "Kitchen",
    },
    {
      id: 13,
      name: "Electric Kettle",
      inStock: true,
      price: 40.0,
      description: "Fast-boiling stainless steel electric kettle",
      category: "Kitchen",
    },
    {
      id: 14,
      name: "Fitness Dumbbells",
      inStock: true,
      price: 65.0,
      description: "Set of adjustable dumbbells for home workouts",
      category: "Fitness",
    },
    {
      id: 15,
      name: "Yoga Mat",
      inStock: true,
      price: 30.0,
      description: "Non-slip yoga mat with extra cushioning",
      category: "Fitness",
    },
  ];

  const checkUserRole = (e) => {
    setRole(e.target.value);
  };

  const weclomMsg = () => {
    if (isLoggedin) {
      switch (role) {
        case "admin":
          return (
            <p>Welcome To Admin Dashboard</p> && (
              <div>
                {employees.map((empolyee) => (
                  <div key={empolyee.id}>
                    <strong>{empolyee.name}</strong> {empolyee.department}
                  </div>
                ))}
              </div>
            )
          );
        case "employees":
          return (
            <p>Welcome To Employee Dashboard</p> && (
              <div className=" flex flex-col  shadow-md">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="card p-4 shadow-md flex flex-col m-4 justify-center"
                  >
                    <h2>
                      <b>{product.category}</b>
                    </h2>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <span className="block">
                      <strong> KSH: {product.price}</strong>
                    </span>
                    <span>
                      {product.inStock ? (
                        <p className="bg-green-300 text-black w-fit px-4 py-2 font-semibold  rounded-md m-4">
                          Available
                        </p>
                      ) : (
                        <p className="bg-red-300 text-black w-fit px-4 py-2 font-semibold  rounded-md m-4">
                          Out Of Stock
                        </p>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            )
          );
        case "customer":
          return(
             <p>Welcome To Customer Dashboard</p> &&
          
          );
      }
    }
    return <p>WelcomBak Soon</p>;
  };

  return (
    <>
      <div className="bg-gray-200 mx-auto p-8 ">
        <select value={role} onChange={checkUserRole} name="role" id="role">
          <option value="admin">Admin</option>
          <option value="employees">Employee</option>
          <option value="customer">Customer</option>
        </select>

        <button onClick={() => setIsloggedin(!isLoggedin)}>
          {isLoggedin ? "Logout" : "Login"}
        </button>

        {weclomMsg()}

        {/* <select
          value={category}
          onChange={chooseCategory}
          name="role"
          id="role"
        >
          <option value="electronics">Electronics</option>
          <option value="audio">Audio</option>
          <option value="accessories">Accessories</option>

        </select> */}
      </div>
    </>
  );
}

export default TaskDashboar;

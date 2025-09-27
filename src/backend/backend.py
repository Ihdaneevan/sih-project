from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(
    app,
    resources={r"/*": {"origins": "http://localhost:5173"}},  # React dev server
    supports_credentials=True,
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"]
)
# ---------------- Database Config ----------------
# Using MySQL database named `student_db`
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:1417@localhost/student_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ---------------- Employee Model ----------------
class Employee(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    phone = db.Column(db.String(20))
    company = db.Column(db.String(150))
    role = db.Column(db.String(100))
    location = db.Column(db.String(150))
    experience = db.Column(db.String(100))

    def __repr__(self):
        return f"<Employee {self.email}>"

# ---------------- Create Tables ----------------
with app.app_context():
    db.create_all()

# ---------------- Registration Endpoint ----------------
@app.route("/employee-register", methods=["POST"])
def register_employee():
    try:
        data = request.get_json()
        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        phone = data.get("phone")
        company = data.get("company")
        role = data.get("role")
        location = data.get("location")
        experience = data.get("experience")

        # Validation
        if not name or not email or not password:
            return jsonify({"message": "Name, Email, and Password are required"}), 400

        # Check if email already exists
        if Employee.query.filter_by(email=email).first():
            return jsonify({"message": "Email already registered. Please login."}), 400

        hashed_password = generate_password_hash(password)
        employee = Employee(
            name=name,
            email=email,
            password=hashed_password,
            phone=phone,
            company=company,
            role=role,
            location=location,
            experience=experience
        )

        db.session.add(employee)
        db.session.commit()

        return jsonify({"message": "Registration successful. Please login."}), 200

    except Exception as e:
        return jsonify({"message": f"Registration failed: {str(e)}"}), 500

# ---------------- Login Endpoint ----------------
@app.route("/employee-login", methods=["POST"])
def login_employee():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({"message": "Email and Password are required"}), 400

        employee = Employee.query.filter_by(email=email).first()
        if not employee:
            return jsonify({"message": "Email not registered."}), 404

        if check_password_hash(employee.password, password):
            return jsonify({"message": "Login successful"}), 200
        else:
            return jsonify({"message": "Incorrect password"}), 401

    except Exception as e:
        return jsonify({"message": f"Login failed: {str(e)}"}), 500

# ---------------- Get All Employees (Optional) ----------------
@app.route("/employees", methods=["GET"])
def get_employees():
    try:
        employees = Employee.query.all()
        result = [
            {
                "id": emp.id,
                "name": emp.name,
                "email": emp.email,
                "phone": emp.phone,
                "company": emp.company,
                "role": emp.role,
                "location": emp.location,
                "experience": emp.experience
            } for emp in employees
        ]
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"message": f"Failed to fetch employees: {str(e)}"}), 500
@app.route("/post-internship", methods=["POST"])
def post_internship():
    try:
        data = request.get_json()
        # Example: Save internship to DB (your logic here)
        print("Received internship:", data)
        return jsonify({"message": "Internship posted successfully"}), 200
    except Exception as e:
        return jsonify({"message": f"Failed to post internship: {str(e)}"}), 500

# ---------------- Run Server ----------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)

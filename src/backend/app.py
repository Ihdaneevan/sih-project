from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import os

app = Flask(__name__)



# ---------------- CORS Setup ----------------
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}}, supports_credentials=True)

# ---------------- Database Config ----------------
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:1417@localhost/student_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)  # <-- Only one instance

# ---------------- Upload Folder ----------------
UPLOAD_FOLDER = 'uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ---------------- Models ----------------
class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    phone = db.Column(db.String(20))
    education = db.Column(db.String(150))
    location = db.Column(db.String(100))
    interested_field = db.Column(db.String(150))
    skills = db.Column(db.String(500))
    resume = db.Column(db.String(200))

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

class Internship(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=False)
    duration = db.Column(db.String(50))
    stipend = db.Column(db.String(50))
    skills = db.Column(db.String(200))
    posted_by = db.Column(db.Integer, db.ForeignKey('employee.id'))
    poster = db.relationship('Employee', backref=db.backref('internships', lazy=True))

# ---------------- Create Tables ----------------
with app.app_context():
    db.create_all()

# ---------------- Student Registration ----------------
@app.route("/register", methods=["POST"])
def register_student():
    try:
        data = request.get_json()
        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        phone = data.get("phone")
        education = data.get("education")
        location = data.get("location")
        skills = data.get("skills")  # array

        if Student.query.filter_by(email=email).first():
            return jsonify({"message": "Email already registered."}), 400

        hashed_password = generate_password_hash(password)
        student = Student(
            name=name,
            email=email,
            password=hashed_password,
            phone=phone,
            education=education,
            location=location,
            skills=",".join(skills) if skills else ""
        )
        db.session.add(student)
        db.session.commit()
        return jsonify({"message": "Registration successful!"}), 200
    except Exception as e:
        return jsonify({"message": f"Registration failed: {str(e)}"}), 500

# ---------------- Student Login ----------------
@app.route("/login", methods=["POST"])
def login_student():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        student = Student.query.filter_by(email=email).first()
        if not student:
            return jsonify({"message": "Email not registered."}), 404

        if check_password_hash(student.password, password):
            return jsonify({"message": "Login successful"}), 200
        else:
            return jsonify({"message": "Incorrect password"}), 401
    except Exception as e:
        return jsonify({"message": f"Login failed: {str(e)}"}), 500

# ---------------- Employee Registration ----------------
@app.route("/employee-register", methods=["POST"])
def register_employee():
    try:
        data = request.get_json()
        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if Employee.query.filter_by(email=email).first():
            return jsonify({"message": "Email already registered."}), 400

        hashed_password = generate_password_hash(password)
        employee = Employee(
            name=name,
            email=email,
            password=hashed_password,
            phone=data.get("phone"),
            company=data.get("company"),
            role=data.get("role"),
            location=data.get("location"),
            experience=data.get("experience")
        )
        db.session.add(employee)
        db.session.commit()
        return jsonify({"message": "Employee registered successfully!"}), 200
    except Exception as e:
        return jsonify({"message": f"Employee registration failed: {str(e)}"}), 500

# ---------------- Employee Login ----------------
@app.route("/employee-login", methods=["POST"])
def login_employee():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        employee = Employee.query.filter_by(email=email).first()
        if not employee:
            return jsonify({"message": "Email not registered."}), 404

        if check_password_hash(employee.password, password):
            return jsonify({"message": "Login successful"}), 200
        else:
            return jsonify({"message": "Incorrect password"}), 401
    except Exception as e:
        return jsonify({"message": f"Login failed: {str(e)}"}), 500

# ---------------- Post Internship ----------------
@app.route("/post-internship", methods=["POST"])
def post_internship():
    try:
        data = request.get_json()
        internship = Internship(
            title=data.get("title"),
            description=data.get("description"),
            duration=data.get("duration"),
            stipend=data.get("stipend"),
            skills=data.get("skills"),
            posted_by=data.get("posted_by")
        )
        db.session.add(internship)
        db.session.commit()
        return jsonify({"message": "Internship posted successfully"}), 200
    except Exception as e:
        return jsonify({"message": f"Failed to post internship: {str(e)}"}), 500

# ---------------- Get Employees ----------------
@app.route("/employees", methods=["GET"])
def get_employees():
    try:
        employees = Employee.query.all()
        result = [
            {
                "id": e.id,
                "name": e.name,
                "email": e.email,
                "phone": e.phone,
                "company": e.company,
                "role": e.role,
                "location": e.location,
                "experience": e.experience
            } for e in employees
        ]
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"message": f"Failed to fetch employees: {str(e)}"}), 500



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

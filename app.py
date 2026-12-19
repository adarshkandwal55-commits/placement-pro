"""
PlacementPro v2 — Flask Backend
Fully synced with placementpro_enhanced.html
Routes: landing, auth, dashboard, applications, preparation,
        practice, interviews, reminders, profile, export API
"""

from flask import (Flask, render_template, request, redirect,
                   url_for, session, jsonify, Response)
from werkzeug.security import generate_password_hash, check_password_hash
from functools import wraps
import os, json, csv, io
from config import Config

app = Flask(__name__)
app.config.from_object(Config)


# ── Auth decorator ─────────────────────────────────────────────────────
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user_email" not in session:
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


# ══════════════════════════════════════════════════════════════════════
# PUBLIC ROUTES
# ══════════════════════════════════════════════════════════════════════

@app.route("/")
def index():
    if "user_email" in session:
        return redirect(url_for("dashboard"))
    return render_template("index.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if "user_email" in session:
        return redirect(url_for("dashboard"))

    if request.method == "POST":
        data     = request.get_json(silent=True) or request.form.to_dict()
        name     = str(data.get("name", "")).strip()
        email    = str(data.get("email", "")).strip().lower()
        password = str(data.get("password", ""))
        college  = str(data.get("college", "")).strip()
        branch   = str(data.get("branch", "")).strip()
        year     = str(data.get("graduation_year", "")).strip()

        errors = []
        if not all([name, email, password, college, branch, year]):
            errors.append("All fields are required.")
        if "@" not in email or "." not in email.split("@")[-1]:
            errors.append("Please enter a valid email address.")
        if password and len(password) < 6:
            errors.append("Password must be at least 6 characters.")

        if errors:
            if request.is_json:
                return jsonify({"success": False, "errors": errors}), 400
            return render_template("register.html", errors=errors, form=data)

        password_hash = generate_password_hash(password)
        session["user_email"] = email
        session["user_name"]  = name

        user_payload = {
            "name": name, "email": email,
            "password_hash": password_hash,
            "college": college, "branch": branch,
            "graduation_year": year,
        }

        if request.is_json:
            return jsonify({"success": True, "user": user_payload})

        session["pending_user"] = user_payload
        return redirect(url_for("dashboard"))

    return render_template("register.html", errors=[], form={})


@app.route("/login", methods=["GET", "POST"])
def login():
    if "user_email" in session:
        return redirect(url_for("dashboard"))

    if request.method == "POST":
        data          = request.get_json(silent=True) or request.form.to_dict()
        email         = str(data.get("email", "")).strip().lower()
        password      = str(data.get("password", ""))
        password_hash = str(data.get("password_hash", ""))
        name          = str(data.get("name", "")).strip()

        errors = []
        if not email or not password:
            errors.append("Please fill in all fields.")

        if errors:
            if request.is_json:
                return jsonify({"success": False, "errors": errors}), 400
            return render_template("login.html", errors=errors)

        # Verify password against stored Werkzeug hash
        if password_hash:
            if not check_password_hash(password_hash, password):
                if request.is_json:
                    return jsonify({"success": False, "errors": ["Invalid email or password."]}), 401
                return render_template("login.html", errors=["Invalid email or password."])

        session["user_email"] = email
        session["user_name"]  = name or email.split("@")[0].title()

        if request.is_json:
            return jsonify({"success": True, "email": email, "name": session["user_name"]})

        return redirect(url_for("dashboard"))

    return render_template("login.html", errors=[])


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


# ══════════════════════════════════════════════════════════════════════
# PROTECTED ROUTES
# ══════════════════════════════════════════════════════════════════════

@app.route("/dashboard")
@login_required
def dashboard():
    pending_user = session.pop("pending_user", None)
    return render_template("dashboard.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="dashboard",
        pending_user=json.dumps(pending_user) if pending_user else "null",
    )


@app.route("/applications")
@login_required
def applications():
    return render_template("applications.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="applications",
    )


@app.route("/preparation")
@login_required
def preparation():
    return render_template("preparation.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="preparation",
    )


@app.route("/practice")
@login_required
def practice():
    return render_template("practice.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="practice",
    )


@app.route("/interviews")
@login_required
def interviews():
    return render_template("interviews.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="interviews",
    )


@app.route("/reminders")
@login_required
def reminders():
    return render_template("reminders.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="reminders",
    )


@app.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    if request.method == "POST":
        data = request.get_json(silent=True) or request.form.to_dict()
        name = str(data.get("name", "")).strip()
        if name:
            session["user_name"] = name
        if request.is_json:
            return jsonify({"success": True, "name": session["user_name"]})
        return redirect(url_for("profile"))

    return render_template("profile.html",
        user_email=session["user_email"],
        user_name=session["user_name"],
        active_tab="profile",
    )


# ══════════════════════════════════════════════════════════════════════
# API ENDPOINTS
# ══════════════════════════════════════════════════════════════════════

@app.route("/api/hash-password", methods=["POST"])
def hash_password_api():
    """Hash a plain-text password server-side using Werkzeug."""
    data     = request.get_json(silent=True) or {}
    password = str(data.get("password", ""))
    if not password:
        return jsonify({"error": "password required"}), 400
    return jsonify({"hash": generate_password_hash(password)})


@app.route("/api/verify-password", methods=["POST"])
def verify_password_api():
    """Verify a plain password against a Werkzeug hash."""
    data          = request.get_json(silent=True) or {}
    password      = str(data.get("password", ""))
    password_hash = str(data.get("hash", ""))
    if not password or not password_hash:
        return jsonify({"error": "password and hash required"}), 400
    return jsonify({"valid": check_password_hash(password_hash, password)})


@app.route("/api/session")
def session_info():
    """Return current session state for JS sync."""
    if "user_email" in session:
        return jsonify({
            "authenticated": True,
            "email": session["user_email"],
            "name":  session["user_name"],
        })
    return jsonify({"authenticated": False})


@app.route("/api/export")
@login_required
def export_data():
    """
    Export all user data as JSON or CSV.
    Usage: /api/export?format=json  or  /api/export?format=csv
    Data is passed from the client in request body (since it lives in localStorage).
    """
    fmt = request.args.get("format", "json").lower()

    # Client sends data in POST body — but for GET we instruct JS to use fetch POST
    data = request.get_json(silent=True) or {}

    if fmt == "csv":
        output = io.StringIO()
        writer = csv.writer(output)

        # Applications
        writer.writerow(["=== APPLICATIONS ==="])
        writer.writerow(["Company", "Role", "Date", "Status"])
        for a in data.get("apps", []):
            writer.writerow([a.get("company"), a.get("role"), a.get("date"), a.get("status")])

        writer.writerow([])
        writer.writerow(["=== PREPARATION LOGS ==="])
        writer.writerow(["Category", "Topic", "Score", "Date"])
        for p in data.get("prep", []):
            writer.writerow([p.get("category"), p.get("topic"), p.get("score"), p.get("date")])

        writer.writerow([])
        writer.writerow(["=== INTERVIEWS ==="])
        writer.writerow(["Company", "Round", "Result"])
        for i in data.get("interviews", []):
            writer.writerow([i.get("company"), i.get("round"), i.get("result")])

        writer.writerow([])
        writer.writerow(["=== PRACTICE TEST HISTORY ==="])
        writer.writerow(["Type", "Score %", "Correct", "Total", "Time", "Date"])
        for h in data.get("ptHistory", []):
            writer.writerow([h.get("type"), h.get("score"), h.get("correct"), h.get("total"), h.get("timeTaken"), h.get("date")])

        return Response(
            output.getvalue(),
            mimetype="text/csv",
            headers={"Content-Disposition": "attachment; filename=placementpro_data.csv"}
        )

    # Default: JSON
    return Response(
        json.dumps(data, indent=2),
        mimetype="application/json",
        headers={"Content-Disposition": "attachment; filename=placementpro_data.json"}
    )


# ══════════════════════════════════════════════════════════════════════
# ERROR HANDLERS
# ══════════════════════════════════════════════════════════════════════

@app.errorhandler(404)
def not_found(e):
    return render_template("404.html"), 404

@app.errorhandler(500)
def server_error(e):
    return render_template("500.html"), 500


# ══════════════════════════════════════════════════════════════════════
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)

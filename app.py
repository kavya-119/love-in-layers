from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)
app.secret_key = "supersecretkey"  # Required for flash messages


@app.route('/')
def index():
    return render_template('index.html')
def login():
    return render_template('login.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('userEmail')
        password = request.form.get('userPassword')

        # Demo login (no database yet)
        print(f"Login Attempt: {email}")
        flash("Successfully logged in!")
        return redirect(url_for('index'))

    return render_template('login.html')


@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        name = request.form.get('fullName')
        email = request.form.get('userEmail')
        password = request.form.get('userPassword')
        confirm = request.form.get('confirmPassword')

        if password != confirm:
            flash("Passwords do not match!")
            return redirect(url_for('signup'))

        flash(f"Welcome, {name}! Your account was created.")
        return redirect(url_for('login'))

    return render_template('signup.html')


if __name__ == '__main__':
    app.run(debug=True)
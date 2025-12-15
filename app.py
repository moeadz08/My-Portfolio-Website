from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__) 
app.secret_key = "secret"
semua_pesan = []

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/projects')
def projects():
    return render_template('projects.html')

@app.route("/bukutamu", methods=["GET","POST"])
def bukutamu():
    if request.method == 'POST':

        email = request.form.get('email_post')
        pesan = request.form.get('pesan_post')
        
        if not email or not pesan:
            flash("Isi yang bener!", "error")
            return redirect(url_for('home'))
        
        semua_pesan.append({'Email': email,'Pesan': pesan})
        
        flash('Data anda berhasil disimpan!', 'success')
        return redirect(url_for('home'))
    
    return render_template('bukutamu.html', daftar_pesan=semua_pesan)

if __name__ == "__main__":
    app.run(debug=True) 
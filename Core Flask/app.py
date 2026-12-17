from flask import (
    Flask, render_template, request, redirect,
    g, abort, make_response, url_for
)
from functools import wraps
import jwt
import os
from pymongo import MongoClient
from datetime import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = 'hybrid_secret_key_99'


MONGO_URI = os.environ.get(
    "MONGO_URI",
    "mongodb://localhost:27017/hybrid_todo"
)

client = MongoClient(MONGO_URI)
db = client['hybrid_todo']
todos_col = db.todos

def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.cookies.get('token')

        if not token:
            return redirect("http://localhost:3000/login")

        try:
            payload = jwt.decode(
                token,
                app.config['SECRET_KEY'],
                algorithms=['HS256']
            )
            g.user_id = payload.get('sub')
            g.username = payload.get('username')
        except Exception:
            resp = make_response(
                redirect("http://localhost:3000/login")
            )
            resp.delete_cookie('token')
            return resp

        return f(*args, **kwargs)
    return decorated


@app.route('/', methods=['GET', 'POST'])
@login_required
def index():
    if request.method == 'POST':
        title = request.form.get('title')
        desc = request.form.get('desc')

        if title and desc:
            last = todos_col.find_one(
                {'user_id': g.user_id},
                sort=[('Sno', -1)]
            )

            sno = last['Sno'] + 1 if last else 1

            todos_col.insert_one({
                'Sno': sno,
                'title': title,
                'desc': desc,
                'user_id': g.user_id,

                'date_created': datetime.now().strftime(
                    '%d-%m-%Y %I:%M %p'
                )
            })

        return redirect(url_for('index'))

    todos = list(
        todos_col.find({'user_id': g.user_id}).sort('Sno', 1)
    )

    return render_template(
        'index.html',
        todo_list=todos,
        username=g.username
    )


@app.route('/update/<int:Sno>', methods=['GET', 'POST'])
@login_required
def update(Sno):
    todo = todos_col.find_one({
        'Sno': Sno,
        'user_id': g.user_id
    })

    if not todo:
        abort(404)

    if request.method == 'POST':
        todos_col.update_one(
            {'Sno': Sno, 'user_id': g.user_id},
            {'$set': {
                'title': request.form['title'],
                'desc': request.form['desc']
            }}
        )
        return redirect(url_for('index'))

    return render_template('update.html', todo=todo)


@app.route('/delete/<int:Sno>')
@login_required
def delete(Sno):
    todos_col.delete_one({
        'Sno': Sno,
        'user_id': g.user_id
    })
    return redirect(url_for('index'))


@app.route('/signout')
def signout():
    resp = make_response(
        redirect("http://localhost:3000/login")
    )
    resp.delete_cookie('token')
    return resp

@app.route('/logout')
def logout():
    return redirect(url_for('signout'))

@app.route('/about')
def about():
    return render_template('about.html')


if __name__ == "__main__":
    app.run(debug=True)

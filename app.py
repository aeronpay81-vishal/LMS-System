from flask import Flask, g, session, redirect, render_template, request, jsonify, Response
from markupsafe import escape
from flask_cors import CORS
from Misc.functions import *

app = Flask(__name__)
app.secret_key = '#$ab9&^BB00_.'
CORS(app, supports_credentials=True, origins=['http://localhost:5174'])

# Setting DAO Class
from Models.DAO import DAO

DAO = DAO(app)

# Registering blueprints
from routes.user import user_view
from routes.book import book_view
from routes.admin import admin_view
from routes.api import api

# Registering custom functions to be used within templates
app.jinja_env.globals.update(
    ago=ago,
    str=str,
)

app.register_blueprint(user_view)
app.register_blueprint(book_view)
app.register_blueprint(admin_view)
app.register_blueprint(api)
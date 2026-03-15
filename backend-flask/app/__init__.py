from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    # Solo acepta peticiones del backend Node (no del navegador directo)
    CORS(app, origins=['http://localhost:3000'])

    from .routes.meteorologia import meteo_bp
    from .routes.prediccion   import prediccion_bp
    from .routes.suelo        import suelo_bp

    app.register_blueprint(meteo_bp,      url_prefix='/api/meteorologia')
    app.register_blueprint(prediccion_bp, url_prefix='/api/prediccion')
    app.register_blueprint(suelo_bp,      url_prefix='/api/suelo')

    return app

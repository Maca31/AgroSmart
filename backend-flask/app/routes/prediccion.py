from flask import Blueprint, jsonify
# from ..services.ml_service import predecir  # <-- conecta tu código existente aquí

prediccion_bp = Blueprint('prediccion', __name__)

@prediccion_bp.route('/<parcela_id>')
def get_prediccion(parcela_id):
    # Reemplaza este mock con tu lógica ML real
    return jsonify({
        'parcela_id':  parcela_id,
        'indice_riesgo': 42,
        'riego':         'Regar el martes antes de las 10h',
        'tratamiento':   'Sin tratamiento esta semana',
        'cosecha':       'Óptima en 12-15 días',
        'confianza':     0.87
    })

from flask import Blueprint, jsonify

suelo_bp = Blueprint('suelo', __name__)

@suelo_bp.route('/<parcela_id>')
def get_suelo(parcela_id):
    # Reemplaza con tus datos reales de IGME
    return jsonify({
        'parcela_id':          parcela_id,
        'ph':                  6.8,
        'materia_organica':    2.3,
        'textura':             'Franco-arcillosa',
        'capacidad_hidrica':   'Media-alta',
        'recomendacion_cultivo': 'Óptimo para olivar y almendro'
    })

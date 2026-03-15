from flask import Blueprint, jsonify
import os
# import requests  # Para llamar a AEMET/RIA

meteo_bp = Blueprint('meteorologia', __name__)

@meteo_bp.route('/<parcela_id>')
def get_meteorologia(parcela_id):
    # Reemplaza con tu llamada real a AEMET
    # aemet_key = os.getenv('AEMET_API_KEY')
    return jsonify({
        'parcela_id':          parcela_id,
        'temperatura':         24,
        'humedad':             65,
        'viento_kmh':          12,
        'lluvia_proximos_dias': False,
        'alerta':              None,
        'pronostico_7dias':    []
    })

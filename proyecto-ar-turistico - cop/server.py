import http.server
import socketserver

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

print(f'Iniciando servidor en http://localhost:{PORT}')
print('Para acceder desde otros dispositivos en la red local, usa tu dirección IP')
print('Por ejemplo: http://192.168.1.X:8000')
print('(Reemplaza X con tu número de IP local)')
print('\nPresiona Ctrl+C para detener el servidor')

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"\nServidor corriendo en puerto {PORT}")
    httpd.serve_forever()
<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

class DatabaseSimulator {
    private $config = [
        'host' => 'localhost',
        'database' => 'turismo_ar_la_paz',
        'username' => 'turismo_user',
        'password' => 'password_seguro',
        'charset' => 'utf8mb4'
    ];
    
    private $Data;
    
    public function __construct() {
        $this->Data = [
            'status' => 'simulation_mode',
            'message' => 'Base de datos en modo simulación - Conexión configurada pero no activa',
            'database_info' => $this->config,
            'timestamp' => date('Y-m-d H:i:s')
        ];
    }
    
    public function getLugares() {
        $lugares = [
            [
                'id' => 1,
                'nombre' => 'Plaza Murillo',
                'descripcion_corta' => 'Corazón histórico y político de Bolivia',
                'icono' => '🏛️',
                'imagen_url' => '/img/plaza-murillo.jpg',
                'marker_url' => '/assets/marcadores/plaza-murillo.patt',
                'historia' => 'Esta plaza debe su nombre a Pedro Domingo Murillo, mártir de la Revolución del 16 de julio de 1809...',
                'era' => 'Colonial y republicana',
                'dato_curioso' => 'La estatua central de Murillo fue colocada en 1909, centenario de la revolución paceña.',
                'color_hex' => '#3498db',
                'activo' => true
            ],
            [
                'id' => 2,
                'nombre' => 'Calle Linares',
                'descripcion_corta' => 'El cielo de los paraguas multicolores',
                'icono' => '🌂',
                'imagen_url' => '/img/calle-linares.jpg',
                'marker_url' => '/assets/marcadores/calle-linares.patt',
                'historia' => 'Esta callejuela del casco antiguo se ha transformado en un ícono fotográfico...',
                'era' => 'Intervención contemporánea (2010+)',
                'dato_curioso' => 'Los paraguas se cambian según la época del año: brillantes en verano, cálidos en invierno.',
                'color_hex' => '#e74c3c',
                'activo' => true
            ]
        ];
        
        return array_merge($this->Data, [
            'action' => 'get_lugares',
            'data' => $lugares,
            'count' => count($lugares)
        ]);
    }
    
    public function getLugar($id) {
        $lugares = [
            1 => [
                'id' => 1,
                'nombre' => 'Plaza Murillo',
                'informacion' => [
                    'historia' => 'Esta plaza debe su nombre a Pedro Domingo Murillo, mártir de la Revolución del 16 de julio de 1809...',
                    'epoca' => 'Colonial y republicana',
                    'dato_curioso' => 'La estatua central de Murillo fue colocada en 1909, centenario de la revolución paceña.'
                ]
            ],
            2 => [
                'id' => 2,
                'nombre' => 'Calle Linares',
                'informacion' => [
                    'historia' => 'Esta callejuela del casco antiguo se ha transformado en un ícono fotográfico...',
                    'epoca' => 'Intervención contemporánea (2010+)',
                    'dato_curioso' => 'Los paraguas se cambian según la época del año...'
                ]
            ]
        ];
        
        $lugar = isset($lugares[$id]) ? $lugares[$id] : null;
        
        return array_merge($this->Data, [
            'action' => 'get_lugar',
            'lugar_id' => $id,
            'data' => $lugar,
            'found' => $lugar !== null
        ]);
    }
    
    public function logConnection($lugarId, $action) {
        return array_merge($this->Data, [
            'action' => 'log_connection',
            'logged' => true,
            'lugar_id' => $lugarId,
            'action_type' => $action,
            'simulated_log_id' => rand(1000, 9999)
        ]);
    }
}

// Procesar la solicitud
$db = new DatabaseSimulator();
$response = [];

$method = $_SERVER['REQUEST_METHOD'];
$request = $_GET['action'] ?? '';

try {
    switch($request) {
        case 'get_lugares':
            $response = $db->getLugares();
            break;
            
        case 'get_lugar':
            $id = $_GET['id'] ?? 1;
            $response = $db->getLugar(intval($id));
            break;
            
        case 'log_connection':
            $lugarId = $_GET['lugar_id'] ?? 1;
            $action = $_GET['action_type'] ?? 'vista_previa';
            $response = $db->logConnection($lugarId, $action);
            break;
            
        default:
            $response = array_merge(/*$db->Data,*/ [
                'available_actions' => [
                    'get_lugares' => 'Obtener lista de lugares',
                    'get_lugar' => 'Obtener información específica de un lugar',
                    'log_connection' => 'Registrar conexión'
                ],
                'usage_examples' => [
                    '?action=get_lugares',
                    '?action=get_lugar&id=1',
                    '?action=log_connection&lugar_id=1&action_type=vista_previa'
                ]
            ]);
    }
    
    http_response_code(200);
    
} catch (Exception $e) {
    http_response_code(500);
    $response = [
        'status' => 'error',
        'message' => 'Error en simulación: ' . $e->getMessage(),
        'timestamp' => date('Y-m-d H:i:s')
    ];
}

echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>
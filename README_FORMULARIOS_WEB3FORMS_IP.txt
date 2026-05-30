FORMULARIOS DE DIAGNÓSTICO - CONFIGURACIÓN ACTUALIZADA

Se ajustaron los formularios diagnóstico-pace.html y diagnostico-integridad.html para usar la misma configuración del formulario de contacto principal:

- Acción de envío: https://api.web3forms.com/submit
- Access Key: misma llave usada en el formulario de contacto actual
- Redirect: https://www.coachcca.com/gracias-diagnostico.html
- Captura técnica: user_agent, submitted_at, source_page e ip_publica
- Captura de IP pública: mediante el mismo script.js, usando https://api.ipify.org?format=json
- Campo anti-spam: botcheck

IMPORTANTE:
La captura de IP pública depende de que el navegador pueda consultar api.ipify.org. Si el usuario bloquea esa consulta, el campo puede llegar vacío. Web3Forms también puede registrar metadatos propios del envío según su plataforma.

Archivos modificados:
- diagnostico-pace.html
- diagnostico-integridad.html
- styles.css

Subir estos archivos a /public_html y reemplazar.

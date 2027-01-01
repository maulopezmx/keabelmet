# Panel de reservas

**https://www.keabelmet.com/panel-reservas** (privado, no aparece en Google)

Sirve para ver disponibilidad, cupos y logística de todas las reservas:

- **Calendario del mes:** cada día muestra las expediciones con personas. Si se pasa del cupo por salida, también muestra 🚤 con el número de salidas, y ⚠ si es fuera de temporada.
- **Ficha del día:** por expedición se ven las personas, cuántas salidas hacen falta (cupo de `lib/expedition-seasons.ts`), los lugares libres, los capitanes asignados y quién pidió transporte.
- **Lista:** las mismas columnas del Excel (pago completo, anticipo, liquidado, por liquidar, guía, capitán, transporte).
- **Descargar Excel:** el mismo formato del archivo del equipo, 3 meses a partir del mes que estás viendo.

## Checklist por reserva

Pensado para que lo use alguien nuevo: los pasos van numerados, "Sigue esto" lleva a lo que falta y la pestaña tiene una guía ("¿Cómo se usa?").

Cada reserva tiene su checklist, con un icono por paso (verde = listo, coral = falta, gris = no aplica); al tocarlo se abren sus datos. Se abre desde la pestaña **Checklist**, la ficha del día o la lista, y se guarda solo.

- **¿Quién va?** Tres opciones (la lista de equipo de cada tour está en `lib/gear.ts`):
  - *Vamos nosotros:* conseguimos todo y uno de nosotros guía y transporta. Abre la lista de equipo.
  - *Alguien los lleva:* conseguimos todo, pero pagamos guía y transporte. Abre la misma lista.
  - *Otro operador:* todo incluido, pagamos su lugar (y a veces transporte). No pide equipo ni guía.
- **Chalecos en safaris** (La Ventana y Sardine Run): pregunta cuántos niños y cuántos no saben nadar. Los niños de 12 años o menos del formulario se cuentan solos. Si van con otro operador, recuerda pedírselos. En los demás tours la lancha siempre trae.
- **Equipo por día** (pestaña Checklist): suma el equipo de las salidas de los próximos 14 días. Si en Inventario hay menos piezas en buen estado de las que se ocupan ese día, avisa "Hay N".
- Si después se suma gente a la reserva, el equipo ya marcado vuelve a salir como pendiente.
- **Se marca solo** lo que el panel ya sabe: capitán y guía escritos, horario puesto, tallas completas que llenó el cliente, saldo en ceros y proveedores pagados.
- **Lugares apartados** (con otro operador): se anota cuántos y con quién. Si pasan de las personas de la reserva, pide confirmar y deja una alerta; si cambia la cantidad de gente, también avisa.
- **¿Ya saben todo?** Un aviso para el cliente y uno por cada persona del equipo (operador, capitán, guía). Pasos: poner hora, lugar y quién recibe → copiar el mensaje → "Ya le avisé" → "Ya me confirmó". Solo queda en verde cuando confirma. Si después cambia la fecha, hora, lugar, gente o tallas, vuelve a pedir el aviso. El panel no manda mensajes.
- **Salida lista:** aparece cuando la operación está completa, aunque falte dinero (eso se ve aparte).
- **Horas, lugar y contacto:** se piden check-in y salida por separado. Los lugares guardados llevan su Google Maps (`PLACES` en `lib/comms.ts`); para otro lugar se pega el link. Los horarios fijos (`SLOTS`) son los mismos que da el bot: si cambian, cambiar los dos.
- **Contactos ya usados:** salen solos de las reservas anteriores, con el último teléfono de cada nombre.
- **Revisa esto primero** (pestaña Checklist): lugares que no cuadran, y salidas de hoy o mañana donde alguien no ha confirmado.
- **Cliente:** muestra cuánto falta. "Ya me pagó el resto" pone la reserva como liquidada.
- **Proveedores:** un renglón por lugar con operador, lancha, capitán, guía, transporte, comida y bebidas u otro, con monto y si ya se pagó. Si no hay desglose, usa el **Costo** de la reserva. Si el desglose no coincide con el costo, un botón lo pasa a Finanzas.
- **Pestaña Checklist:** próximas salidas en orden con lo que falta, y las que ya pasaron (últimos 60 días) con dinero pendiente.
- Al reimportar el Excel, el checklist sigue a su reserva por actividad, nombre y fecha. Si hay dos iguales no adivina y ese checklist queda en blanco.

## Finanzas e inventario

- **Costo por reserva:** cada reserva lleva **Costo** (lo que se le paga al proveedor o capitán). La lista muestra costo y utilidad.
- **Pestaña Finanzas** (por año):
  - Ventas, pagado a proveedores, utilidad, margen, gastos de equipo, por cobrar y ticket promedio.
  - Tabla mes por mes.
  - Reparto de utilidades con porcentajes editables.
  - Avance de la meta (pickup) y escenarios.
  - Lista de gastos: agregar, editar y borrar.
  - La utilidad solo cuenta reservas con costo capturado; las que no lo tienen se avisan aparte.
- **Pestaña Inventario:** artículos con categoría, cantidad, estado, ubicación y descripción. Avisa de lo que está en mantenimiento o crítico.
- **Importar el libro "Presupuesto Keabelmet 20XX":** con el mismo botón "Importar Excel", sin cambiarle nada al archivo.
  - Las ventas de Ingresos anteriores a la primera reserva del panel entran como historial, con su costo y proveedor.
  - Las que ya están en el panel no se duplican: solo les pone el costo y el proveedor.
  - También trae los gastos, el inventario y los % de reparto y la meta.
  - Volver a importar reemplaza solo lo que vino del libro.

## Cómo entran las reservas

- **Pagadas en la página:** entran solas. El webhook de Stripe las guarda al confirmarse el pago. Además, el panel revisa Stripe al abrirse (máximo cada 5 min, o con "Revisar pagos") por si alguna se escapó.
  - Reserva de una actividad: un renglón pagado completo.
  - Carrito con anticipo: un renglón por actividad; el anticipo y el saldo van en el primero.
  - Deal personalizado: un renglón con el título y las líneas del deal en notas. Ahí hay que ajustar fechas y personas a mano.
- **Efectivo, WhatsApp, amigos:** "+ Nueva reserva".
- **Cambios de fecha, personas o capitán:** se editan en el panel. La revisión de Stripe nunca sobrescribe lo editado, solo agrega pagos nuevos.
- **Recordatorios por correo:** salen solos 7 y 1 día antes al cliente (y 7, 2 y 1 al equipo), uno por actividad, para tours sueltos, carrito y links. Usan la fecha y el correo del panel: si mueves una reserva, el aviso sale con la fecha nueva; si la cancelas, no sale. Las reservas capturadas a mano no los reciben.
- **Cancelar:** una reserva de la página se marca como cancelada (no reembolsa nada en Stripe); una manual se borra.

## Configuración (una sola vez)

1. **Base de datos:** si ya conectaste Upstash para el bot de WhatsApp, no hay que hacer nada. Si no: Vercel → Storage → Marketplace → Upstash for Redis → conectar al proyecto → redeploy.
2. **Contraseña:** es `DEAL_ADMIN_KEY`, la misma de /arma-deal. Para una distinta, define `RESERVAS_PANEL_KEY` en Vercel.
   - Acceso sin pantalla de entrada (para Claude): la API acepta `Authorization: Bearer <llave>`. La llave es `RESERVAS_API_KEY` si está definida en Vercel; si no, la misma contraseña del panel. Para cortar el acceso, define o cambia `RESERVAS_API_KEY`.
3. **Importar el Excel:** entra al panel e importa el Excel de actividades.
   - Los pagos de la página anteriores a la última vez que guardaste el archivo se toman del Excel; los posteriores entran desde Stripe.
   - Volver a importar reemplaza solo lo importado antes.

## Archivos

| Archivo | Qué hace |
|---|---|
| `lib/bookings.ts` | Modelo, Redis, conversión de pagos de Stripe y sincronización |
| `lib/bookings-excel.ts` | Importar y exportar el Excel con el formato del equipo |
| `lib/comms.ts`, `components/PanelComms.tsx` | Avisos al cliente y al equipo, lugares apartados |
| `lib/checklist.ts`, `components/PanelChecklist.tsx` | Checklist de cada reserva |
| `lib/kv.ts` | Cliente REST de Upstash |
| `lib/reservas-auth.ts` | Contraseña y cookie del panel |
| `app/api/reservas/*` | API del panel (lista y edición, importar, descargar Excel) |
| `components/ReservasPanel.tsx` | Interfaz |
| `app/api/stripe-webhook/route.ts` | Registra cada pago en el panel |

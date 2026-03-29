# Directrices de Desarrollo Backend (fin-opt-backend)

- Todo el desarrollo debe guiarse por los contratos en `./specs/openapi.yaml`.
- La lógica de negocio es agnóstica a la base de datos. Se usará MongoDB Atlas, pero el dominio no debe tener dependencias de Mongoose o del driver de Mongo.
- Para cálculos financieros, es OBLIGATORIO el uso de librerías como `decimal.js` o `big.js`.

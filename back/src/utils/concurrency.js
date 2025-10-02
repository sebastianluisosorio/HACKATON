// concurrency.js - ejemplifica uso de Promise.all para concurrencia
async function fakeIoTask(item, ms = 500) {
return new Promise(resolve => setTimeout(() => resolve({ ok: true, item }), ms));
}


async function doParallelTasks(items = []) {
// Ejecuta tareas concurrentemente y espera todas con Promise.all
const promises = items.map((it, i) => fakeIoTask(it, 300 + i*100));
const results = await Promise.all(promises);
return results;
}


module.exports = { doParallelTasks };
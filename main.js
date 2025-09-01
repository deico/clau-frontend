import { createApp, ref, onMounted } from "vue";

const App = {
  setup() {
    const items = ref([]);
    const nuevo = ref("");
    const API_URL = "https://TU_API.onrender.com"; // 👈 cambia por tu API en Render

    const cargarItems = async () => {
      try {
        const res = await fetch(`${API_URL}/items`);
        items.value = await res.json();
      } catch (err) {
        console.error("Error cargando items:", err);
      }
    };

    const agregarItem = async () => {
      if (!nuevo.value.trim()) return;
      const res = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nuevo.value }),
      });
      const data = await res.json();
      items.value.push(data);
      nuevo.value = "";
    };

    onMounted(cargarItems);

    return { items, nuevo, agregarItem };
  },
  template: `
    <div style="font-family: sans-serif; padding: 20px;">
      <h1>Mis Items 📋</h1>
      <ul>
        <li v-for="(i, idx) in items" :key="idx">{{ i.name }}</li>
      </ul>
      <input v-model="nuevo" placeholder="Nuevo item" />
      <button @click="agregarItem">Agregar</button>
    </div>
  `
};

createApp(App).mount("#app");
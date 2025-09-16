document.getElementById("genForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    rich_text_json: document.getElementById("json").value,
    seed: parseInt(document.getElementById("seed").value),
    inject_background: parseFloat(document.getElementById("bg").value),
    inject_selfattn: parseFloat(document.getElementById("attn").value),
    num_segments: parseInt(document.getElementById("segments").value)
  };

  // 🔗 URL de tu backend (ej: local http://127.0.0.1:8000 o deploy en HuggingFace/Render)
  const API_URL = "http://127.0.0.1:8000/generate";

  document.getElementById("finalImg").src = "";
  document.getElementById("finalImg").alt = "Generando...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error("Error en backend");

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    document.getElementById("finalImg").src = url;
    document.getElementById("finalImg").alt = "Imagen generada";
  } catch (err) {
    alert("Fallo: " + err.message);
  }
});

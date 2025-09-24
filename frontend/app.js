document.getElementById("plan-btn").onclick = async () =
  const res = await fetch("http://127.0.0.1:8000/plan", {method: "POST"});
  const data = await res.json();
  document.getElementById("output").textContent = JSON.stringify(data, null, 2);
};

const form = document.querySelector("#report-form");
const message = document.querySelector("#report-msg");
form.addEventListener("submit", (event) => { event.preventDefault(); const reports = JSON.parse(localStorage.getItem("wib_reports") || "[]"); reports.push({ postId: document.querySelector("#post-id").value.trim(), reason: document.querySelector("#reason").value, createdAt: new Date().toISOString() }); localStorage.setItem("wib_reports", JSON.stringify(reports)); message.textContent = "Laporan disimpan lokal untuk pengujian."; form.reset(); });

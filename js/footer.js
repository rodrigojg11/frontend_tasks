const foot = document.querySelector(".app-footer")
export async function footer() {
  const response = await fetch("../components/footer.html")
  const html = await response.text()
  foot.innerHTML = html
}

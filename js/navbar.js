const header = document.querySelector(".app-header")
export async function navbar() {
  const response = await fetch("../components/navbar.html")
  const html = await response.text()
  header.innerHTML = html
}

const input = document.querySelector("#search");
const results = document.querySelector("#results");
const statusLine = document.querySelector("#search-status");

async function startSearch() {
  let posts;
  try {
    const response = await fetch(input.dataset.index);
    if (!response.ok) throw new Error("Index unavailable");
    posts = await response.json();
  } catch {
    statusLine.textContent = "Could not load the posts. Refresh to try again.";
    return;
  }
  function update() {
    results.replaceChildren();
    const query = input.value.trim().toLowerCase();
    statusLine.textContent = "";
    if (!query) return;
    const words = query.split(/\s+/);
    const matches = posts.filter(post => {
      const text = `${post.title} ${post.content}`.toLowerCase();
      return words.every(word => text.includes(word));
    });
    matches.sort((a, b) => Number(b.title.toLowerCase().includes(query)) - Number(a.title.toLowerCase().includes(query)));
    for (const post of matches) {
      const link = document.createElement("a");
      link.href = post.permalink;
      link.textContent = post.title;
      const item = document.createElement("li");
      item.append(link);
      results.append(item);
    }
    statusLine.textContent = matches.length ? `${matches.length} results` : "No matching posts.";
  }
  input.addEventListener("input", update);
  update();
}
startSearch();

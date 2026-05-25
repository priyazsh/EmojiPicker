const container =
  document.getElementById("emoji-container");

const searchInput =
  document.getElementById("search");

let allEmojis = [];

async function loadEmojis() {

  try {

    const response =
      await fetch("./emoji-test.txt");

    const text =
      await response.text();

    const lines =
      text.split("\n");

    const emojis = [];

    for (const line of lines) {

      if (
        line.startsWith("#") ||
        line.trim() === ""
      ) {
        continue;
      }

      if (
        !line.includes("fully-qualified")
      ) {
        continue;
      }

      try {

        const hashIndex =
          line.indexOf("#");

        if (hashIndex === -1)
          continue;

        const afterHash =
          line
            .substring(hashIndex + 1)
            .trim();

        const firstSpace =
          afterHash.indexOf(" ");

        if (firstSpace === -1)
          continue;

        const emoji =
          afterHash.substring(
            0,
            firstSpace
          );

        const name =
          afterHash
            .substring(firstSpace)
            .replace(/E\d+\.\d+/g, "")
            .trim();

        emojis.push({
          emoji,
          name
        });

      } catch (err) {

        console.log(
          "parse error",
          err
        );
      }
    }

    console.log(
      "loaded emojis:",
      emojis.length
    );

    allEmojis = emojis;

    renderEmojis(emojis);

  } catch (err) {

    console.log(
      "load failed",
      err
    );
  }
}

function renderEmojis(emojis) {

  container.innerHTML = "";

  emojis.forEach(item => {

    const btn =
      document.createElement("button");

    btn.className =
      "emoji-btn";

    btn.textContent =
      item.emoji;

    btn.title =
      item.name;

    btn.addEventListener(
      "click",
      async () => {

        await navigator.clipboard
          .writeText(item.emoji);

        btn.style.background =
          "#16a34a";

        setTimeout(() => {

          btn.style.background =
            "#1e293b";

        }, 200);
      }
    );

    container.appendChild(btn);
  });
}

searchInput.addEventListener(
  "input",
  e => {

    const query =
      e.target.value
        .toLowerCase();

    const filtered =
      allEmojis.filter(item =>
        item.name
          .toLowerCase()
          .includes(query)
      );

    renderEmojis(filtered);
  }
);

loadEmojis();
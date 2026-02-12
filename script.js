const API_KEY = "58|LmdLOrSyprVtGgmQR1KWyMMAmaniX9HcJqRYUy6nd617981b";
const outputEl = document.getElementById("output");

function setOutput(text) {
  if (outputEl) outputEl.textContent = text;
}

async function fetchCams() {
  try {
    const res = await fetch(
      "https://openwebcamdb.com/api/v1/webcams?query=levi&per_page=5",
      {
        headers: {
          Authorization: "Bearer " + API_KEY,
        },
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    console.log(data);

    if (!data.webcams || !Array.isArray(data.webcams) || data.webcams.length === 0) {
      setOutput("No webcams found for query \"levi\".");
      return;
    }

    let text = "";

    data.webcams.forEach((cam) => {
      text += "NAME: " + cam.title + "\n";
      text += "ID: " + cam.id + "\n";
      text += "------------------------\n";
    });

    setOutput(text.trimEnd());
  } catch (err) {
    console.error(err);
    setOutput("Error loading webcams.\n\n" + err);
  }
}

fetchCams();
      let data = JSON.parse(localStorage.getItem("students")) || [];

  function displayData() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach((item, index) => {
      list.innerHTML += `
        <div class="item">
          <span>${item.name} - ${item.roll}</span>
          <button onclick="deleteData(${index})">Delete</button>
        </div>
      `;
    });
  }

  function addData() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();

    if (name === "" || roll === "") {
      alert("Please fill all fields");
      return;
    }

    // 🔴 Duplicate Roll Number Check
    let exists = data.some(item => item.roll === roll);
    if (exists) {
      alert("Wrong Roll Number");
      return;
    }

    data.push({ name, roll });
    localStorage.setItem("students", JSON.stringify(data));

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";

    displayData();
  }

  function deleteData(index) {
    data.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(data));
    displayData();
  }

  displayData();

var form = document.getElementById("form");
var table = document.getElementById("stu_table");


form.addEventListener("submit", function(e) {
    e.preventDefault(); 


    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var gender = document.querySelector('input[name="gender"]:checked').value;
    var course = document.getElementById("course").value;
    var email = document.getElementById("email").value;

    var row = document.createElement("tr");

    
    function createCell(text) {
        var cell = document.createElement("td");
        cell.textContent = text;
        return cell;
    }
    
    row.appendChild(createCell(name));
    row.appendChild(createCell(age));
    row.appendChild(createCell(gender));
    row.appendChild(createCell(course));
    row.appendChild(createCell(email));


    var actionCell = document.createElement("td");
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.color = "red";

    delBtn.addEventListener("click", function() {
        table.removeChild(row);
    });

    actionCell.appendChild(delBtn);

var updateBtn = document.createElement("button");
updateBtn.textContent = "Update";
updateBtn.style.color = "blue";
updateBtn.style.marginLeft = "10px";

updateBtn.addEventListener("click", function() {
    
    document.getElementById("name").value = row.cells[0].textContent;
    document.getElementById("age").value = row.cells[1].textContent;
    document.querySelector(`input[name="gender"][value="${row.cells[2].textContent}"]`).checked = true;
    document.getElementById("course").value = row.cells[3].textContent;
    document.getElementById("email").value = row.cells[4].textContent;

    
    table.removeChild(row);
});


actionCell.appendChild(updateBtn);

    row.appendChild(actionCell);

    table.appendChild(row);

    form.reset();
});





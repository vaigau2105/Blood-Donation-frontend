function myFunction(colNum) {
    var input, filter, table, tr, td, i, j;
    input = document.getElementById("myInput" + colNum);
    filter = input.value.toUpperCase();
    table = document.getElementById("myTable");
    tr = table.getElementsByTagName("tr");
    for (i = 0; i < tr.length; i++) {
      td = tr[i].getElementsByTagName("td")[colNum - 1];
      if (td) {
        if (td.innerHTML.toUpperCase().indexOf(filter) > -1) {
          tr[i].style.display = "";
        } else {
          tr[i].style.display = "none";
        }
      }
    }
  }
  function searchAvailability(colNum) {
    var input, filter, table, tr, td, i, j;
    if (colNum === 2) {
      input = document.getElementById("mySelect2");
      filter = input.value.toUpperCase();
    } else if (colNum === 3) {
      input = document.getElementById("mySelect");
      filter = input.value.toUpperCase();
    } else {
      input = document.getElementById("myInput" + colNum);
      filter = input.value.toUpperCase();
    }
    table = document.getElementById("myTable");
    tr = table.getElementsByTagName("tr");
    for (i = 0; i < tr.length; i++) {
      td = tr[i].getElementsByTagName("td")[colNum - 1];
      if (td) {
        if (td.innerHTML.toUpperCase().indexOf(filter) > -1) {
          tr[i].style.display = "";
        } else {
          tr[i].style.display = "none";
        }
      }
    }
  }
  function searchFunction(colNum) {
    var input, filter, table, tr, td, i, j;
    if (colNum === 3) {
      input = document.getElementById("mySelect");
      filter = input.value.toUpperCase();
    } else {
      input = document.getElementById("myInput" + colNum);
      filter = input.value.toUpperCase();
    }
    table = document.getElementById("myTable");
    tr = table.getElementsByTagName("tr");
    for (i = 0; i < tr.length; i++) {
      td = tr[i].getElementsByTagName("td")[colNum - 1];
      if (td) {
        if (td.innerHTML.toUpperCase().indexOf(filter) > -1) {
          tr[i].style.display = "";
        } else {
          tr[i].style.display = "none";
        }
      }
    }
  }
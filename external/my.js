function show() {

  var na = document.getElementById("nm").value;
  localStorage.setItem("na",na);
  var ch = na.match(/^[a-zA-Z\s]+$/); 

  if (!ch) {
    alert(na + " is an Invalid Name!!");
    return;
  }
  

  var number = document.getElementById("num").value;
  localStorage.setItem("number",number);
  var nam = number.match(/^[0-9]+$/);

  if (!nam) {
    alert(number + " is an Invalid Number!!");
    return;
  }
  

  alert("Login successful");
}

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  if(name && email && message){
    formMessage.style.color = "green";
    formMessage.innerText = "Message Sent Successfully ||";
    this.reset();
  } else {
    formMessage.style.color = "red";
    formMessage.innerText = "** Please fill all fields ";
  }
});

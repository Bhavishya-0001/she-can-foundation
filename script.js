import {
  db,
  collection,
  addDoc
} from "./firebase.js";

const form = document.getElementById("contactForm");

const success = document.getElementById("success");

const themeBtn = document.getElementById("themeBtn");

form.addEventListener("submit", async function(e){

  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  document.getElementById("nameError").innerText = "";

  document.getElementById("emailError").innerText = "";

  document.getElementById("messageError").innerText = "";

  if(name === ""){

    document.getElementById("nameError").innerText =
    "Name is required";

    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(!email.match(emailPattern)){

    document.getElementById("emailError").innerText =
    "Enter valid email";

    isValid = false;
  }

  if(message === ""){

    document.getElementById("messageError").innerText =
    "Message is required";

    isValid = false;
  }

  if(isValid){

    try{

      await addDoc(
        collection(db, "users"),
        {
          name: name,
          email: email,
          message: message,
          createdAt: new Date()
        }
      );

      success.style.display = "block";

      form.reset();

    }

    catch(error){

      console.log(error);

      alert("Error saving data");

    }

  }

});

themeBtn.addEventListener("click", ()=>{

  document.body.classList.toggle("dark");

});
const input = document.getElementById("input");
const getStarted = document.getElementById("get-started-btn");

getStarted.addEventListener("click", () => {
  if (input.value.includes("@")) {
    alert("Thank you, your info has been submitted");
  } else {
    alert("Please enter a valid email with @");
  }
});

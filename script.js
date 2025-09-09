function calculateAge() {
    const dob = document.getElementById("dob").value;
    const result = document.getElementById("result");
  
    if (dob === "") {
      result.innerHTML = "⚠️ Please select your date of birth!";
      return;
    }
  
    const birthDate = new Date(dob);
    const today = new Date();
  
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
  
    // Agar current month/day birth se chhota ho, adjust karo
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
  
    if (months < 0) {
      years--;
      months += 12;
    }
  
    result.innerHTML = `🎉 Your Age is: <br> ${years} Years, ${months} Months, and ${days} Days.`;
  }
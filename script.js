function calculateGrade() {
    let subject1= parseInt(prompt("Enter mark for subject 1:"));
    let subject2= parseInt(prompt("Enter mark for subject 2:"));
    let subject3= parseInt(prompt("Enter mark for subject 3:"));
    let subject4= parseInt(prompt("Enter mark for subject 4:"));
    let subject5= parseInt(prompt("Enter mark for subject 5:"));

 
    let total=subject1 + subject2 + subject3 + subject4 + subject5;
    let average = total /5;

     let grade;
     if (average>= 90) {
        grade ="A+";
     } 
     else if(average >= 80){
        grade="A";
     }
           else if(average >= 70){
        grade="B";
     }
     else if(average >= 60){
        grade="C";
     }
     else if(average >= 50){
        grade="D";
     }
     else {
        grade="F";
     }


       alert("Total Mark: "+total +
        "\nAverage:"+ average +
        "\nGrade:" +grade );













}
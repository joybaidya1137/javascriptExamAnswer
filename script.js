
// Task1
function joyage(age) {
    return typeof age === 'number' && age >= 0 && age <= 120;
    
}
console.log(joyage(25) ); 
console.log(joyage(-5) );
console.log(joyage("130") );
console.log(joyage("twenty") );



//task2
function joyemail(email) {
    if (typeof email !== 'string') {
        return "Invalid input: not a string";
    }
    if (new Set(email).size !== email.length) {
        return "Email contains duplicate characters";
    }
    if (!email.includes('@') || !email.includes('.')) {
        return "Email must contain '@' and '.'";
    }
    return "Valid email";
}
console.log(joyemail("J@b.com"));
console.log(joyemail("jo@.com"));
console.log(joyemail("J@b.comm"));
console.log(joyemail("J@bcom"));






//task3
function checkLogin(username,password){
    const validUsername = "JOY123";
    const validpassword = "password123";
    if(username === validUsername && password === validpassword){
        return "login successful";
    }   

    return "login failed";
}

console.log(checkLogin("JOY123","password123") );
console.log(checkLogin("JOY123","wrongpassword") );
console.log(checkLogin("invaliduser","password123") );



//Task4
function countTestResult(results){
    return results.reduce((acc, result) => {
        if(result === "pass"){
            acc.pass += 1;
        } else if(result === "fail"){
            acc.fail += 1;
        }
        return acc;
    }, { pass: 0, fail: 0 });
}

console.log(countTestResult(["pass", "fail", "pass", "pass", "fail"]) );
console.log(countTestResult(["fail", "fail", "fail"]) );
console.log(countTestResult(["pass", "pass", "pass"]) );





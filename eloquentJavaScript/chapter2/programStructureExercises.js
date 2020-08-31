// Looping a Triangle

function triangleLoop(n) {
  let string = ""
  for (let i = 0; i < n; i++) {
    string += '#';
    console.log(string)
  }
}

triangleLoop(15)
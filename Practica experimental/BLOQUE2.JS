// 11. Fibonacci para cada número
for (let j = 0; j < numeros.length; j++) {
  n = numeros[j];
  a = 0;
  b = 1;
  fib = a + ", " + b + ", ";
  for (let i = 2; i < n; i++) {
    let c = a + b;
    fib += c + (i < n - 1 ? ", " : "");
    a = b;
    b = c;
  }
  console.log("11. Fibonacci para", n + ":", fib);
}

// 12. Divisores de cada número
let nums = [6, 10, 15];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  divisores = "";
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      divisores += i + ", ";
    }
  }
  console.log("12. Divisores de", num + ":", divisores.slice(0, -2));
}

// 13. Suma de divisores de varios numeros
nums = [6, 12, 28];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  suma = 0;
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      suma += i;
    }
  }
  console.log("13. Suma divisores de", num + ":", suma);
}

// 14. Verificar números perfectos en una lista
nums = [6, 10, 28, 30];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  suma = 0;
  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      suma += i;
    }
  }
  if (suma === num) {
    console.log("14.", num, "es número perfecto");
  }
}

// 15. Verificar primos en una lista
nums = [5, 6, 7, 8, 11];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  esPrimo = true;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      esPrimo = false;
    }
  }
  if (esPrimo) {
    console.log("15.", num, "es primo");
  }
}

// 16. Invertir cada número 
nums = [123, 456, 780];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  invertido = 0;
  while (num > 0) {
    invertido = invertido * 10 + num % 10;
    num = Math.floor(num / 10);
  }
  console.log("16. Invertido de número:", invertido);
}

// 17. Contar dígitos de varios numeros
nums = [45, 678, 12345];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  contador = 0;
  while (num > 0) {
    num = Math.floor(num / 10);
    contador++;
  }
  console.log("17. Dígitos:", contador);
}

// 18. Factorial para cada número
nums = [3, 4, 5];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  factorial = 1;
  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }
  console.log("18. Factorial de", num + ":", factorial);
}

// 19. Suma sucesiva en una lista
nums = [2, 3, 4];
veces = 4;
for (let j = 0; j < nums.length; j++) {
  suma = 0;
  for (let i = 0; i < veces; i++) {
    suma += nums[j];
  }
  console.log("19. Suma sucesiva de", nums[j] + "*4:", suma);
}

// 20. Resta sucesiva en una lista
nums = [15, 22, 30];
valor = 4;
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  while (num >= valor) {
    num -= valor;
  }
  console.log("20. Resta sucesiva de", nums[j] + ":", num);
}
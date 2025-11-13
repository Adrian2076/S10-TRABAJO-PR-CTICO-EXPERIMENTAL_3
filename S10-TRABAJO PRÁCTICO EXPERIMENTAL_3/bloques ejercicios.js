// CLASE CON BLOQUE 1 Y BLOQUE 2
debugger

class Ejercicios {
    
   
    // BLOQUE 1: Ejercicios con Objetos Individuales
    
    // 1. Serie de Fibonacci de un objeto número
    fibonacci(objeto) {
        let n = objeto.numero;
        let resultado = "";
        let anterior = 0;
        let actual = 1;
        
        if (n >= 1) {
            resultado += anterior;
        }
        if (n >= 2) {
            resultado += ", " + actual;
        }
        
        let i = 2;
        while (i < n) {
            let nuevo = anterior + actual;
            resultado += ", " + nuevo;
            anterior = actual;
            actual = nuevo;
            i++;
        }
        
        console.log(`Serie de Fibonacci (${n} términos): ${resultado}`);
    }

    // 2. Divisores de un número (objeto)
    divisores(objeto) {
        let num = objeto.numero;
        let resultado = "";
        
        for (let i = 1; i <= num; i++) {
            if (num % i === 0) {
                if (resultado === "") {
                    resultado += i;
                } else {
                    resultado += ", " + i;
                }
            }
        }
        
        console.log(`Divisores de ${num}: ${resultado}`);
    }

    // 3. Suma de los divisores de un número
    sumaDivisores(objeto) {
        let num = objeto.numero;
        let suma = 0;
        
        for (let i = 1; i <= num; i++) {
            if (num % i === 0) {
                suma += i;
            }
        }
        
        console.log(`Suma de divisores: ${suma}`);
    }

    // 4. Verificar si el número de un objeto es perfecto
    esPerfecto(objeto) {
        let num = objeto.numero;
        let suma = 0;
        
        for (let i = 1; i < num; i++) {
            if (num % i === 0) {
                suma += i;
            }
        }
        
        if (suma === num) {
            console.log(`El número ${num} es perfecto.`);
        } else {
            console.log(`El número ${num} NO es perfecto.`);
        }
    }

    // 5. Verificar si el número es primo
    esPrimo(objeto) {
        let num = objeto.numero;
        
        if (num <= 1) {
            console.log(`El número ${num} NO es primo.`);
            return;
        }
        
        let esPrimoFlag = true;
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                esPrimoFlag = false;
                break;
            }
        }
        
        if (esPrimoFlag) {
            console.log(`El número ${num} es primo.`);
        } else {
            console.log(`El número ${num} NO es primo.`);
        }
    }

    // 6. Invertir los dígitos de un número
    invertirNumero(objeto) {
        let num = objeto.numero;
        let invertido = 0;
        let temporal = num;
        
        while (temporal > 0) {
            let digito = temporal % 10;
            invertido = invertido * 10 + digito;
            temporal = parseInt(temporal / 10);
        }
        
        console.log(`Número invertido: ${invertido}`);
    }

    // 7. Contar dígitos de un número
    contarDigitos(objeto) {
        let num = objeto.numero;
        let contador = 0;
        let temporal = num;
        
        if (temporal === 0) {
            contador = 1;
        } else {
            while (temporal > 0) {
                temporal = parseInt(temporal / 10);
                contador++;
            }
        }
        
        console.log(`El número ${num} tiene ${contador} dígitos.`);
    }

    // 8. Factorial de un número
    factorial(objeto) {
        let num = objeto.numero;
        let fact = 1;
        
        for (let i = 1; i <= num; i++) {
            fact = fact * i;
        }
        
        console.log(`Factorial de ${num} = ${fact}`);
    }

    // 9. Sumas sucesivas
    sumasSucesivas(objeto) {
        let num = objeto.numero;
        let veces = objeto.veces;
        let resultado = 0;
        
        for (let i = 0; i < veces; i++) {
            resultado += num;
        }
        
        console.log(`Resultado: ${resultado}`);
    }

    // 10. Restas sucesivas
    restasSucesivas(objeto) {
        let num = objeto.numero;
        let num2 = objeto.numero2;
        
        while (num >= num2) {
            num = num - num2;
        }
        
        console.log(`Resultado final: ${num}`);
    }


    // BLOQUE 2: Colección de Objetos

    
    // 1. Serie de Fibonacci para varios objetos
    fibonacciLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.fibonacci(numeros[i]);
        }
    }

    // 2. Divisores de varios objetos
    divisoresLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.divisores(numeros[i]);
        }
    }

    // 3. Suma de divisores de varios objetos
    sumaDivisoresLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.sumaDivisores(numeros[i]);
        }
    }

    // 4. Detectar números perfectos
    numerosPerfectos(numeros) {
        let perfectos = "";
        
        for (let i = 0; i < numeros.length; i++) {
            let num = numeros[i].numero;
            let suma = 0;
            
            for (let j = 1; j < num; j++) {
                if (num % j === 0) {
                    suma += j;
                }
            }
            
            if (suma === num) {
                if (perfectos === "") {
                    perfectos += num;
                } else {
                    perfectos += ", " + num;
                }
            }
        }
        
        console.log(`Números perfectos: ${perfectos}`);
    }

    // 5. Números primos en una lista de objetos
    numerosPrimos(numeros) {
        let primos = "";
        
        for (let i = 0; i < numeros.length; i++) {
            let num = numeros[i].numero;
            
            if (num > 1) {
                let esPrimoFlag = true;
                
                for (let j = 2; j < num; j++) {
                    if (num % j === 0) {
                        esPrimoFlag = false;
                        break;
                    }
                }
                
                if (esPrimoFlag) {
                    if (primos === "") {
                        primos += num;
                    } else {
                        primos += ", " + num;
                    }
                }
            }
        }
        
        console.log(`Primos: ${primos}`);
    }

    // 6. Invertir los números de varios objetos
    invertirNumerosLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.invertirNumero(numeros[i]);
        }
    }

    // 7. Contar dígitos de varios objetos
    contarDigitosLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.contarDigitos(numeros[i]);
        }
    }

    // 8. Factorial de varios objetos
    factorialLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.factorial(numeros[i]);
        }
    }

    // 9. Sumas sucesivas en varios objetos
    sumasSucesivasLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.sumasSucesivas(numeros[i]);
        }
    }

    // 10. Restas sucesivas en varios objetos
    restasSucesivasLista(numeros) {
        for (let i = 0; i < numeros.length; i++) {
            this.restasSucesivas(numeros[i]);
        }
    }
}


// PRUEBAS BLOQUE 1


const ejercicios = new Ejercicios();

console.log("EJERCICIO 1");
ejercicios.fibonacci({"numero": 8});

console.log("\nEJERCICIO 2");
ejercicios.divisores({"numero": 12});

console.log("\nEJERCICIO 3");
ejercicios.sumaDivisores({"numero": 12});

console.log("\nEJERCICIO 4");
ejercicios.esPerfecto({"numero": 6});
ejercicios.esPerfecto({"numero": 10});

console.log("\nEJERCICIO 5");
ejercicios.esPrimo({"numero": 11});
ejercicios.esPrimo({"numero": 12});

console.log("\nEJERCICIO 6");
ejercicios.invertirNumero({"numero": 1234});

console.log("\nEJERCICIO 7");
ejercicios.contarDigitos({"numero": 9876});

console.log("\nEJERCICIO 8");
ejercicios.factorial({"numero": 5});

console.log("\nEJERCICIO 9");
ejercicios.sumasSucesivas({"numero": 3, "veces": 4});

console.log("\nEJERCICIO 10");
ejercicios.restasSucesivas({"numero": 15, "numero2": 4});


// PRUEBAS BLOQUE 2

console.log("\n\n= BLOQUE 2 =\n");

console.log("EJERCICIO 1");
ejercicios.fibonacciLista([{"numero": 5}, {"numero": 8}, {"numero": 10}]);

console.log("\nEJERCICIO 2");
ejercicios.divisoresLista([{"numero": 6}, {"numero": 10}, {"numero": 15}]);

console.log("\nEJERCICIO 3");
ejercicios.sumaDivisoresLista([{"numero": 6}, {"numero": 12}, {"numero": 28}]);

console.log("\nEJERCICIO 4");
ejercicios.numerosPerfectos([{"numero": 6}, {"numero": 10}, {"numero": 28}, {"numero": 30}]);

console.log("\nEJERCICIO 5");
ejercicios.numerosPrimos([{"numero": 5}, {"numero": 6}, {"numero": 7}, {"numero": 8}, {"numero": 11}]);

console.log("\nEJERCICIO 6");
ejercicios.invertirNumerosLista([{"numero": 123}, {"numero": 456}, {"numero": 780}]);

console.log("\nEJERCICIO 7");
ejercicios.contarDigitosLista([{"numero": 45}, {"numero": 678}, {"numero": 12345}]);

console.log("\nEJERCICIO 8");
ejercicios.factorialLista([{"numero": 3}, {"numero": 4}, {"numero": 5}]);

console.log("\nEJERCICIO 9");
ejercicios.sumasSucesivasLista([
    {"numero": 2, "veces": 4},
    {"numero": 3, "veces": 4},
    {"numero": 4, "veces": 4}
]);

console.log("\nEJERCICIO 10");
ejercicios.restasSucesivasLista([
    {"numero": 15, "numero2": 4},
    {"numero": 22, "numero2": 4},
    {"numero": 30, "numero2": 4}
]);
const calculate = (a, b) => {
    const add = a+b;
    const subtract = a-b;
    const multiply = 24;
    const divide = a/b;

    return [add, subtract, multiply, divide];

}

const [add, subtract, multiply, divide] = calculate(6, 8);

document.write(`${6} * ${8} = ${multiply}`);

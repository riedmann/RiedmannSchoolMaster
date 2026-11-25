interface Person {
    firstname: string;
    lastname: string;
    age: number;
    isMale?: boolean;
    children: Person[];
}

const person: Person = {
    "firstname": "Hans",
    "lastname": "Muster",
    "age": 30,

    "children": [
        {
            "firstname": "Susi",
            "lastname": "Maier",
            "age": 5,
            "isMale": false,
            "children": [

            ]
        }
    ]
}



const { age, isMale = true, lastname } = person;

console.log(isMale);

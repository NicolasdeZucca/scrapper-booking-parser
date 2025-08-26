import readline from 'readline';

function ask(question) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    return new Promise(resolve => rl.question(question, answer => {
        rl.close();
        resolve(answer);
    }));
}

export async function getData() {

    let destination = await ask('Ingrese su destino: ');
    let checkin = await ask('Ingrese su fecha de checkin (YYYY-MM-DD): ');
    let checkout = await ask('Ingrese su fecha de checkout (YYYY-MM-DD): ');
    let numberPeople = await ask('Ingrese su cantidad de gente: ');
    let numberRooms = await ask('Numero de habitaciones: ');
    let numberChildren = await ask('Numero de menores: ');

    return { destination, checkin, checkout, numberPeople, numberRooms, numberChildren };

}




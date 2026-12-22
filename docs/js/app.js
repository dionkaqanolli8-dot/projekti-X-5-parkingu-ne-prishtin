
// Lista e parkingjeve 
let parkingjet = JSON.parse(
    localStorage.getItem("parkingjet")
) || [
    

    {
        id: 1,
        emri: "Parking Qendra",
        zona: "Qendra",
        vende: 50,
        lira: 20,
        cmimi: 1
    },
    {
        id: 2,
        emri: "Parking Ulpiana",
        zona: "Ulpianë",
        vende: 40,
        lira: 15,
        cmimi: 0.80
    },
    {
        id: 3,
        emri: "Parking Dardania",
        zona: "Dardani",
        vende: 30,
        lira: 8,
        cmimi: 0.70
    },
    {
        id: 4,
        emri: "Parking Arbëria",
        zona: "Arbëri",
        vende: 25,
        lira: 0,
        cmimi: 0.60
    },


    {
        id: 5,
        emri: "038 Parking Center",
        zona: "Qendra - Xhorxh Bush",
        vende: 100,
        lira: 35,
        cmimi: 1
    },
    {
        id: 6,
        emri: "Parking Qafa",
        zona: "Qendra - Qafa",
        vende: 40,
        lira: 15,
        cmimi: 1
    },
    {
        id: 7,
        emri: "Parking Bazaar",
        zona: "Lidhja e Prizrenit",
        vende: 35,
        lira: 12,
        cmimi: 1
    },
    {
        id: 8,
        emri: "Parking Pallati i Rinise",
        zona: "Garibaldi",
        vende: 100,
        lira: 40,
        cmimi: 1
    },
    {
        id: 9,
        emri: "Garage -1 -2 C/3",
        zona: "Pejton",
        vende: 50,
        lira: 20,
        cmimi: 1
    },
    {
        id: 10,
        emri: "City Parking",
        zona: "Vace Zela",
        vende: 30,
        lira: 10,
        cmimi: 1
    },
    {
        id: 11,
        emri: "Icon Parking",
        zona: "Icon Tower - Lakrishte",
        vende: 45,
        lira: 18,
        cmimi: 1
    },
    {
        id: 12,
        emri: "Auto Parking Lumi",
        zona: "Prishtine",
        vende: 30,
        lira: 12,
        cmimi: 1
    },
    {
        id: 12,
        emri: "Parking Garibaldi",
        zona: "Garibaldi",
        vende: 45,
        lira: 15,
        cmimi: 1
    },
    {
        id: 13,
        emri: "Parking Zeki Shulemaja",
        zona: "Qendra",
        vende: 25,
        lira: 10,
        cmimi: 1
    },
    {
        id: 14,
        emri: "Parking Agim Ramadani",
        zona: "Agim Ramadani",
        vende: 30,
        lira: 12,
        cmimi: 1
    },
    {
        id: 15,
        emri: "Parking Kalabria",
        zona: "Kalabri",
        vende: 40,
        lira: 15,
        cmimi: 1
    },
    {
        id: 16,
        emri: "Parking Stacioni i Autobuseve",
        zona: "Stacioni i Autobuseve",
        vende: 60,
        lira: 25,
        cmimi: 1
    },
    {
        id: 17,
        emri: "Parking Rruga B",
        zona: "Rruga B",
        vende: 35,
        lira: 14,
        cmimi: 1
    },
    {
        id: 18,
        emri: "Parking Bekim Fehmiu",
        zona: "Qendra",
        vende: 30,
        lira: 12,
        cmimi: 1
    },
    {
        id: 18,
        emri: "Parking Robert Doll",
        zona: "Qendra",
        vende: 25,
        lira: 10,
        cmimi: 1
    },
    {
        id: 19,
        emri: "Parking Fehmi Agani",
        zona: "Qendra",
        vende: 25,
        lira: 10,
        cmimi: 1
    },
    {
        id: 20,
        emri: "Parking Rexhep Luci",
        zona: "Qendra",
        vende: 30,
        lira: 12,
        cmimi: 1
    },
    {
        id: 21,
        emri: "Parking Enver Zymberi",
        zona: "Qendra",
        vende: 20,
        lira: 8,
        cmimi: 1
    },
    {
        id: 22,
        emri: "Parking Tringe Smajli",
        zona: "Qendra",
        vende: 20,
        lira: 8,
        cmimi: 1
    },
    {
        id: 23,
        emri: "Parking Nurije Zeka",
        zona: "Qendra",
        vende: 20,
        lira: 8,
        cmimi: 1
    },
    {
        id: 24,
        emri: "Parking Simon Shiroka",
        zona: "Qendra",
        vende: 20,
        lira: 8,
        cmimi: 1
    },
    {
        id: 25,
        emri: "Parking Sylejman Vokshi",
        zona: "Qendra",
        vende: 20,
        lira: 8,
        cmimi: 1
    },
    {
        id: 26,
        emri: "Parking Ulpiana",
        zona: "Ulpiane",
        vende: 40,
        lira: 15,
        cmimi: 1
    },
    {
        id: 27,
        emri: "Parking Dardania",
        zona: "Dardani",
        vende: 40,
        lira: 15,
        cmimi: 1
    },
    {
        id: 28,
        emri: "Parking Bregu i Diellit",
        zona: "Bregu i Diellit",
        vende: 35,
        lira: 12,
        cmimi: 1
    }
];
//Ruajtja e parkingjeve
function ruajParkingjet() {
    localStorage.setItem(
        "parkingjet",
        JSON.stringify(parkingjet)
    );
}

shfaqParkingjet();

// Leximi i rezervimeve
let rezervimet = JSON.parse(
    localStorage.getItem("rezervimet")
) || [];

// Shfaqja e parkingjeve
function shfaqParkingjet(lista) {
    const container = document.getElementById("parking-list");
    container.replaceChildren();

    lista.forEach(parking => {
        const card = document.createElement("article");
        card.className = "parking-card";

        const title = document.createElement("h3");
        title.textContent = parking.emri;

        const zone = document.createElement("p");
        zone.textContent = "Zona: " + parking.zona;

        const free = document.createElement("p");
        free.textContent = "Vende të lira: " + parking.lira;

        const price = document.createElement("p");
        price.textContent = "Çmimi: " + parking.cmimi + " € / orë";

        const status = document.createElement("p");
        status.textContent = parking.lira > 0
            ? "Ka vende të lira"
            : "Nuk ka vende të lira";

        status.className = parking.lira > 0
            ? "available" : "full";

        const button = document.createElement("button");
        button.textContent = "Zgjedh parkingun";

        button.disabled = parking.lira === 0;

        button.addEventListener("click", () => {
            document.getElementById("parking-choice").value =
                String(parking.id);

            document.getElementById("rezervimi")
                .scrollIntoView({ behavior: "smooth" });
        });

        card.append(title, zone, free, price, status, button);
        container.appendChild(card);
    });

    if (lista.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Nuk u gjet asnjë parking.";
        container.appendChild(empty);
    }
    
    if (!emri || !zona || cmimi <= 0) {
    mesazhi.textContent =
        "Ju lutem plotësoni të gjitha fushat saktë.";
    return;
}
}

// Përditësimi i statistikave
function statistikat() {
    document.getElementById("total").textContent =
        parkingjet.length;

    document.getElementById("free").textContent =
        parkingjet.reduce((sum, p) => sum + p.lira, 0);

    document.getElementById("occupied").textContent =
        parkingjet.reduce((sum, p) => sum + p.vende - p.lira, 0);
}

// Mbushja e listës për rezervim
function mbushZgjedhjen() {
    const select = document.getElementById("parking-choice");

    parkingjet.forEach(p => {
        if (p.lira > 0) {
            const option = document.createElement("option");
            option.value = String(p.id);
            option.textContent = p.emri;
            select.appendChild(option);
        }
    });
}
function fshiRezervimin(id) {
    rezervimet = rezervimet.filter(
        r => r.id !== id
    );

    localStorage.setItem(
        "rezervimet",
        JSON.stringify(rezervimet)
    );
}

// Kërkimi i parkingjeve

function filtroParkingjet() {
    const fjala = document
        .getElementById("search")
        .value.toLowerCase();

    const zona = document
        .getElementById("zone-filter")
        .value;

    const rezultatet = parkingjet.filter(p => {

        const kerko =
            p.emri.toLowerCase().includes(fjala) ||
            p.zona.toLowerCase().includes(fjala);

        const filtroZona =
            zona === "" || p.zona.includes(zona);

        return kerko && filtroZona;
    });

    shfaqParkingjet(rezultatet);
}
 // Ndryshimi i parkingjeve

function ndryshoParking(id, emriRi, cmimiRi) {
    const parking = parkingjet.find(p => p.id === id);

    if (!parking) return;

    parking.emri = emriRi;
    parking.cmimi = cmimiRi;

    ruajParkingjet();
    shfaqParkingjet();
}

// Kërkimi sipas emrit
document.getElementById("search")
.addEventListener("input", filtroParkingjet);

// Filtrimi sipas zonës se parkingjeve
document.getElementById("zone-filter")
.addEventListener("change", filtroParkingjet);


// Rezervimi i parkingut
document.getElementById("booking-form")
.addEventListener("submit", e => {
    e.preventDefault();

    const emri = document.getElementById("name").value.trim();
    const id = Number(document.getElementById("parking-choice").value);
    const data = document.getElementById("date").value;
    const ore = Number(document.getElementById("hours").value);

    const parking = parkingjet.find(p => p.id === id);
    const sot = new Date().toLocaleDateString("en-CA");

    const message = document.getElementById("message");

    if (!emri || !parking || !data ||
        !Number.isInteger(ore) || ore < 1 || ore > 24) {
        message.textContent = "Ju lutem plotësoni të gjitha fushat saktë.";
        return;
    }

    if (data < sot) {
        message.textContent = "Zgjidhni një datë të ardhshme ose të sotme.";
        return;
    }

    if (parking.lira <= 0) {
        message.textContent = "Ky parking nuk ka vende të lira.";
        return;
    }

    const rezervimi = {
        id: Date.now(),
        emri: emri,
        parkingu: parking.emri,
        data: data,
        ore: ore,
        totali: ore * parking.cmimi
    };

    rezervimet.push(rezervimi);

    parking.lira--;

    localStorage.setItem(
        "rezervimet",
        JSON.stringify(rezervimet)
    );

    message.textContent =
        "Rezervimi u krye! Totali: " +
        rezervimi.totali.toFixed(2) + " €";

    e.target.reset();

    shfaqParkingjet(parkingjet);
    statistikat();
});

// Nisja e aplikacionit
mbushZgjedhjen();
shfaqParkingjet(parkingjet);
statistikat();


parkingjet = JSON.parse(
    localStorage.getItem("parkingjet")
) || parkingjet;


localStorage.setItem(
    "parkingjet",
    JSON.stringify(parkingjet)
);
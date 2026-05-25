
let db = JSON.parse(localStorage.getItem("erp")) || {
    estimates: [],
    invoices: [],
    proforma: [],
    customers: []
};

function save(){
    localStorage.setItem("erp", JSON.stringify(db));
}

function show(type){
    let app = document.getElementById("app");
    app.innerHTML = "";

    if(type === 'est'){
        app.innerHTML = `
        <h2>Estimates</h2>
        <input id="ecust" placeholder="Customer">
        <button onclick="addEstimate()">Add</button>
        ` + db.estimates.map(e => `
        <div class='card'>
        ${e.id} | ${e.customer} | ${e.status}
        ${e.status !== 'locked' ? `<button onclick="convert(${e.id})">Convert to Invoice</button>` : ''}
        </div>`).join('');
    }

    if(type === 'inv'){
        app.innerHTML = `<h2>Invoices</h2>` + db.invoices.map(i=>`
        <div class='card'>${i.id} | ${i.customer} | LOCKED</div>`).join('');
    }

    if(type === 'pro'){
        app.innerHTML = `<h2>Proforma</h2>` + db.proforma.map(p=>`
        <div class='card'>${p.id} | ${p.customer} | LOCKED</div>`).join('');
    }

    if(type === 'cus'){
        app.innerHTML = `
        <h2>Customers</h2>
        <input id="cname" placeholder="Name">
        <button onclick="addCustomer()">Add</button>
        ` + db.customers.map(c=>`
        <div class='card'>${c.name}</div>`).join('');
    }
}

function addCustomer(){
    let name = document.getElementById("cname").value;
    db.customers.push({name});
    save(); show('cus');
}

function addEstimate(){
    let cust = document.getElementById("ecust").value;
    let id = "EST"+(db.estimates.length+1);
    db.estimates.push({id, customer:cust, status:"open"});
    save(); show('est');
}

function convert(id){
    let est = db.estimates.find(e=>e.id===id);
    if(!est) return;

    let inv = {id:"INV"+(db.invoices.length+1), customer:est.customer};

    db.invoices.push(inv);
    est.status = "locked";

    save();
    alert("Converted to Invoice (LOCKED)");
    show('est');
}

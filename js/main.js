const inicializarAccount = () => {
  if (localStorage.getItem("totalAccount") === null) {
    localStorage.setItem("totalAccount", 0);
  }
  if (localStorage.getItem("accountMovement") === null) {
    localStorage.setItem("accountMovement", "[]");
  }
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 2
  }).format(value);
};

const updateAccount = (value, type = "deposit") => {
  const amount = document.getElementById("amount");
  let total = getAccountTotal();
  
  if (value<100 ) {
    alert("El monto mínimo  para retirar o depositar es de 100");
    amount.focus();
    return;
  }
  if (value > total && type !== "deposit") {
    alert("No se puede retirar ese monto, favor intenta con otro valor");
    amount.value=0;
    amount.focus();
    return;
  }
  let message='';
  if (type === "deposit") {
    total += value;
    message='Deposito exitoso';
  } else {
    total -= value;
    message='Retiro exitoso';
  }
  accountMovement(value, type);
  localStorage.setItem("totalAccount", total);
  alert(message);
  return total;
};

const accountMovement = (value, type) => {
  let movements = getAccountMovement();
  let movement = { value, type, date: new Date().toISOString() };
  movements.push(movement);
  localStorage.setItem("accountMovement", JSON.stringify(movements));
  return movements;
};

const getAccountTotal = () => {
  return parseFloat(localStorage.getItem("totalAccount")) || 0;
};
const getAccountMovement = () => {
  return JSON.parse(localStorage.getItem("accountMovement")) || [];
};

const fillTableMovement = () => {
  const tbody = document.getElementById("tbodyMovement");
  const tfoot = document.getElementById("tfootMovement");
   tbody.innerHTML = "";
  tfoot.innerHTML = "";
  const tr = document.createElement("tr");
  const thTotal = document.createElement("th");
  const movements = getAccountMovement();
  let total=0;
  movements.forEach((movement) => {
    const tr = document.createElement("tr");
    const tdDate = document.createElement("td");
    tdDate.textContent = movement.date;
    tdDate.className = "py-2 px-3 ";
    const tdType = document.createElement("td");
    tdType.textContent = movement.type;
    tdType.className = "py-2 px-3 ";
    const tdValue = document.createElement("td");
    tdValue.textContent = formatCurrency(movement.value);
    tdValue.className = "py-2 px-3 text-right font-semibold "+ (movement.type === "deposit" ? "text-green-600" : "text-red-600");
    if (movement.type === "deposit") {
      total+=parseFloat(movement.value)
    }else{
      total-=parseFloat(movement.value)
    }

    tr.appendChild(tdDate);
    tr.appendChild(tdType);
    tr.appendChild(tdValue);
    tbody.appendChild(tr);
  });
  thTotal.setAttribute("colspan", "3");
  thTotal.textContent = "Saldo: " + formatCurrency(total);
  thTotal.className = "py-2 px-3 text-right";
  tr.appendChild(thTotal);
  tfoot.appendChild(tr);
};
const main = () => {
  inicializarAccount();
  const totalBalance = document.getElementById("totalBalance");
  totalBalance.textContent = `$${getAccountTotal()}`;

  fillTableMovement();

  
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const amountInput = document.getElementById("amount");
    const typeSelect = document.getElementById("type");

    const value = parseFloat(amountInput.value);
    const type = typeSelect.value;

    if (!isNaN(value) && value > 0) {
      const newTotal = updateAccount(value, type);
      totalBalance.textContent = `$${newTotal.toFixed(2)}`;      
      fillTableMovement();      
      amountInput.value = "";
    }else{
      alert("por favor ingrese un monto mayor a cero");
    }
  });
};

main();

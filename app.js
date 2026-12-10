const btn = document.getElementById("btnRegistrar");
const errBox = document.getElementById("cajaError");
const resBox = document.getElementById("cajaResultado");

function validar(cli, prod, cant, prec) {
    if (cli === "" || prod === "") {
        throw new Error("Complete cliente y producto.");
    }
    if (isNaN(cant) || cant <= 0) {
        throw new Error("Cantidad debe ser mayor a 0.");
    }
    if (isNaN(prec) || prec <= 0) {
        throw new Error("Precio debe ser mayor a 0.");
    }
}

function calcular(cant, prec) {
    const sub = cant * prec;
    const igv = sub * 0.18;
    let tot = sub + igv;
    let desc = 0;

    if (tot > 200) {
        desc = tot * 0.10;
        tot = tot - desc;
    }

    return {
        sub: Number(sub.toFixed(2)),
        igv: Number(igv.toFixed(2)),
        desc: Number(desc.toFixed(2)),
        tot: Number(tot.toFixed(2))
    };
}

function registrar() {
    errBox.style.display = "none";
    resBox.style.display = "none";

    try {
        const cli = document.getElementById("cliente").value.trim();
        const prod = document.getElementById("producto").value.trim();
        const cant = parseFloat(document.getElementById("cantidad").value);
        const prec = parseFloat(document.getElementById("precio").value);

        validar(cli, prod, cant, prec);
        const calc = calcular(cant, prec);

        const pedido = {
            cliente: cli,
            producto: prod,
            cantidad: cant,
            precioUnitario: prec,
            subtotal: calc.sub,
            igv: calc.igv,
            descuento: calc.desc,
            total: calc.tot
        };

        console.log(JSON.stringify(pedido, null, 2));

        let descHtml = "<p>Descuento: S/ 0.00</p>";
        if (calc.desc > 0) {
            descHtml = `<p>Descuento (10%): -S/ ${calc.desc.toFixed(2)}</p>`;
        }

        resBox.innerHTML = `
      <h3>Pedido</h3>
      <p>Cliente: ${cli}</p>
      <p>Producto: ${prod} (${cant})</p>
      <p>Precio unit.: S/ ${prec.toFixed(2)}</p>
      <p>Subtotal: S/ ${calc.sub.toFixed(2)}</p>
      <p>IGV (18%): S/ ${calc.igv.toFixed(2)}</p>
      ${descHtml}
      <p class="total-final">Total: S/ ${calc.tot.toFixed(2)}</p>
    `;
        resBox.style.display = "block";
    } catch (e) {
        console.error(e.message);
        errBox.textContent = e.message;
        errBox.style.display = "block";
    }
}
btn.addEventListener("click", registrar);
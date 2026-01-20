// --- DADOS TERRA PLAST ---
const rawData = [
    // BALDES S/ PEGADOR
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-401", desc: "Balde s/ pegador 12 Lts. - Preto", emb: 12, ipi: 0.0325, price: 6.43 },
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-402", desc: "Balde s/ pegador 12 Lts. - Vermelho", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-403", desc: "Balde s/ pegador 12 Lts. - Verde", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-404", desc: "Balde s/ pegador 12 Lts. - Amarelo", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-406", desc: "Balde s/ pegador 12 Lts. - Azul", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES S/ PEGADOR 12L", ref: "TSW-405", desc: "Balde s/ pegador 12 Lts. - Branco", emb: 12, ipi: 0.0325, price: 9.65 },

    // BALDES C/ PEGADOR
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-400", desc: "Balde c/ pegador 12 Lts. - Preto", emb: 12, ipi: 0.0325, price: 6.43 },
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-409", desc: "Balde c/ pegador 12 Lts. - Vermelho", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-050", desc: "Balde c/ pegador 12 Lts. - Verde", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-408", desc: "Balde c/ pegador 12 Lts. - Amarelo", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-051", desc: "Balde c/ pegador 12 Lts. - Azul", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES C/ PEGADOR 12L", ref: "TSW-407", desc: "Balde c/ pegador 12 Lts. - Branco", emb: 12, ipi: 0.0325, price: 9.65 },

    // BALDES S/ PEGADOR (ALÇA PLÁSTICA)
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-061", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Preto", emb: 12, ipi: 0.0325, price: 6.43 },
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-062", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Vermelho", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-063", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Verde", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-064", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Amarelo", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-066", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Azul", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (S/ PEGADOR)", ref: "TSW-065", desc: "Balde s/ pegador 12 Lts. Alça Plástica - Branco", emb: 12, ipi: 0.0325, price: 9.65 },

    // BALDES C/ PEGADOR (ALÇA PLÁSTICA)
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-060", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Preto", emb: 12, ipi: 0.0325, price: 6.43 },
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-069", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Vermelho", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-071", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Verde", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-068", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Amarelo", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-070", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Azul", emb: 12, ipi: 0.0325, price: 7.44 },
    { cat: "BALDES ALÇA PLÁSTICA (C/ PEGADOR)", ref: "TSW-067", desc: "Balde c/ pegador 12 Lts. Alça Plástica - Branco", emb: 12, ipi: 0.0325, price: 9.65 },

    // BALDES EXTRA REFORÇADOS
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-040", desc: "Balde Extra Reforçado 12 Lts. - Preto", emb: 12, ipi: 0.0325, price: 7.49 },
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-043", desc: "Balde Extra Reforçado 12 Lts. - Vermelho", emb: 12, ipi: 0.0325, price: 9.06 },
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-044", desc: "Balde Extra Reforçado 12 Lts. - Verde", emb: 12, ipi: 0.0325, price: 9.06 },
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-042", desc: "Balde Extra Reforçado 12 Lts. - Amarelo", emb: 12, ipi: 0.0325, price: 9.06 },
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-045", desc: "Balde Extra Reforçado 12 Lts. - Azul", emb: 12, ipi: 0.0325, price: 9.06 },
    { cat: "BALDES EXTRA REFORÇADOS 12L", ref: "TSW-041", desc: "Balde Extra Reforçado 12 Lts. - Branco", emb: 12, ipi: 0.0325, price: 10.86 },

    // CAIXAS PARA MASSA
    { cat: "CONSTRUÇÃO / PINTURA", ref: "TSW-010", desc: "Caixa para Massa - Preto", emb: 12, ipi: 0.0325, price: 8.30 },
    { cat: "CONSTRUÇÃO / PINTURA", ref: "TSW-014", desc: "Caixa para Massa - Amarelo", emb: 12, ipi: 0.0325, price: 10.31 },
    { cat: "CONSTRUÇÃO / PINTURA", ref: "TSW-011", desc: "Caixa para Massa - Branco", emb: 12, ipi: 0.0325, price: 13.32 },
    { cat: "CONSTRUÇÃO / PINTURA", ref: "TSW-301", desc: "Bandeja para Pintura (34 x 26,5 x 7cm) - Preto", emb: 12, ipi: 0.0325, price: 4.45 },

    // SUPORTES
    { cat: "SUPORTES", ref: "TSW-600", desc: "Suporte Trok Pratic p/ Garrafão - Branco", emb: 6, ipi: 0.065, price: 27.66 },
    { cat: "SUPORTES", ref: "TSW-601", desc: "Suporte Trok Pratic p/ Garrafão - Marmore", emb: 6, ipi: 0.065, price: 24.75 },

    // BACIAS GIGANTES 30L
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-515", desc: "Bacia Gigante Extra Reforçada 30L - Preta", emb: 12, ipi: 0.065, price: 13.67 },
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-511", desc: "Bacia Gigante Extra Reforçada 30L - Amarela", emb: 12, ipi: 0.065, price: 15.49 },
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-512", desc: "Bacia Gigante Extra Reforçada 30L - Azul", emb: 12, ipi: 0.065, price: 15.49 },
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-513", desc: "Bacia Gigante Extra Reforçada 30L - Verde", emb: 12, ipi: 0.065, price: 15.49 },
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-514", desc: "Bacia Gigante Extra Reforçada 30L - Vermelha", emb: 12, ipi: 0.065, price: 15.49 },
    { cat: "BACIAS GIGANTES 30L", ref: "TSW-510", desc: "Bacia Gigante Extra Reforçada 30L - Branca", emb: 12, ipi: 0.065, price: 20.83 },

    // BACIAS 20L
    { cat: "BACIAS EXTRA 20L", ref: "TSW-525", desc: "Bacia Extra Reforçada 20L - Preta", emb: 12, ipi: 0.065, price: 10.45 },
    { cat: "BACIAS EXTRA 20L", ref: "TSW-521", desc: "Bacia Extra Reforçada 20L - Amarela", emb: 12, ipi: 0.065, price: 12.08 },
    { cat: "BACIAS EXTRA 20L", ref: "TSW-522", desc: "Bacia Extra Reforçada 20L - Azul", emb: 12, ipi: 0.065, price: 12.08 },
    { cat: "BACIAS EXTRA 20L", ref: "TSW-523", desc: "Bacia Extra Reforçada 20L - Verde", emb: 12, ipi: 0.065, price: 12.08 },
    { cat: "BACIAS EXTRA 20L", ref: "TSW-524", desc: "Bacia Extra Reforçada 20L - Vermelha", emb: 12, ipi: 0.065, price: 12.08 },
    { cat: "BACIAS EXTRA 20L", ref: "TSW-520", desc: "Bacia Extra Reforçada 20L - Branca", emb: 12, ipi: 0.065, price: 16.89 },

    // BACIAS 10L
    { cat: "BACIAS EXTRA 10L", ref: "TSW-535", desc: "Bacia Extra Reforçada 10L - Preta", emb: 12, ipi: 0.065, price: 7.30 },
    { cat: "BACIAS EXTRA 10L", ref: "TSW-531", desc: "Bacia Extra Reforçada 10L - Amarela", emb: 12, ipi: 0.065, price: 8.48 },
    { cat: "BACIAS EXTRA 10L", ref: "TSW-532", desc: "Bacia Extra Reforçada 10L - Azul", emb: 12, ipi: 0.065, price: 8.48 },
    { cat: "BACIAS EXTRA 10L", ref: "TSW-533", desc: "Bacia Extra Reforçada 10L - Verde", emb: 12, ipi: 0.065, price: 8.48 },
    { cat: "BACIAS EXTRA 10L", ref: "TSW-534", desc: "Bacia Extra Reforçada 10L - Vermelha", emb: 12, ipi: 0.065, price: 8.48 },
    { cat: "BACIAS EXTRA 10L", ref: "TSW-530", desc: "Bacia Extra Reforçada 10L - Branca", emb: 12, ipi: 0.065, price: 11.89 },

    // CAIXAS ORGANIZADORAS
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-870", desc: "Caixa Plástica Organizadora Multiuso - Preta", emb: 12, ipi: 0.065, price: 7.91 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-872", desc: "Caixa Plástica Organizadora Multiuso - Verde", emb: 12, ipi: 0.065, price: 9.77 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-874", desc: "Caixa Plástica Organizadora Multiuso - Azul", emb: 12, ipi: 0.065, price: 9.77 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-876", desc: "Caixa Plástica Organizadora Multiuso - Branca", emb: 12, ipi: 0.065, price: 13.00 },

    // TAMPAS
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-871", desc: "Tampa p/ Caixa Organizadora - Preta", emb: 12, ipi: 0.065, price: 2.77 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-873", desc: "Tampa p/ Caixa Organizadora - Verde", emb: 12, ipi: 0.065, price: 3.43 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-875", desc: "Tampa p/ Caixa Organizadora - Azul", emb: 12, ipi: 0.065, price: 3.43 },
    { cat: "CAIXAS ORGANIZADORAS", ref: "TSW-877", desc: "Tampa p/ Caixa Organizadora - Branca", emb: 12, ipi: 0.065, price: 4.56 }
];

// --- MAPA DE IMAGENS ---
const imageMap = {}; // Aguardando imagens

// --- FUNÇÕES ---

const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function groupBy(xs, key) {
    return xs.reduce((rv, x) => {
        (rv[x[key]] = rv[x[key]] || []).push(x);
        return rv;
    }, {});
}

const app = document.getElementById('app');
const groups = groupBy(rawData, 'cat');
let cart = {};

// Variável para controle global do desconto
let currentDiscountPercent = 0;

function getImagePath(ref) {
    const filename = imageMap[ref];
    if (filename) return `assets/img/${filename}`;
    return '';
}

function openImage(element) {
    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("img01").src = element.src;
}

function closeImage() {
    document.getElementById("imageModal").style.display = "none";
}

function renderTable() {
    let html = '';
    
    for (const [category, items] of Object.entries(groups)) {
        const catId = category.replace(/\s/g, '-').replace(/\//g, '-').replace(/[()]/g, '');
        html += `<div class="category-block" id="block-${catId}">
                    <div class="category-header" onclick="toggleCategory('${catId}')">
                        <span>${category}</span>
                        <span class="category-subtotal" id="subtotal-${catId}">Subtotal: R$ 0,00</span>
                     </div>
                     <div class="table-responsive" id="table-container-${catId}">
                         <table>
                            <thead>
                                <tr>
                                    <th class="col-img">FOTO</th>
                                    <th class="col-ref">REF</th>
                                    <th class="col-desc">DESCRIÇÃO</th>
                                    <th class="col-emb">EMB</th>
                                    <th class="col-ipi">IPI</th>
                                    <th class="col-price">PREÇO UN</th>
                                    <th class="col-qty">FARDOS</th>
                                    <th class="col-total-units">TOTAL UNID</th>
                                    <th class="col-total">TOTAL+IPI</th>
                                </tr>
                            </thead>
                            <tbody>`;
        
        items.forEach((item, index) => {
            const uniqueId = `${catId}-${index}`;
            const ipiPercent = (item.ipi * 100).toFixed(2).replace('.', ',');
            const imgPath = getImagePath(item.ref);
            
            const imgTag = imgPath 
                ? `<img src="${imgPath}" class="product-thumb" onclick="openImage(this)" onerror="this.src='https://placehold.co/50x50?text=Indisp'; this.onerror=null;">`
                : `<span style="font-size:0.8em; color:#ccc;">S/ Foto</span>`;

            html += `<tr id="row-${uniqueId}" data-price="${item.price}" data-emb="${item.emb}" data-ipi="${item.ipi}">
                        <td class="col-img">${imgTag}</td>
                        <td class="col-ref">${item.ref}</td>
                        <td class="col-desc">${item.desc}</td>
                        <td class="col-emb">${item.emb}</td>
                        <td class="col-ipi">${ipiPercent}%</td>
                        <td class="col-price">
                            <div class="price-container">
                                <span class="old-price" id="old-price-${uniqueId}">${formatCurrency(item.price)}</span>
                                <span class="new-price" id="new-price-${uniqueId}">${formatCurrency(item.price)}</span>
                            </div>
                        </td>
                        <td class="col-qty">
                            <input type="number" min="0" 
                                   oninput="updateItem('${uniqueId}', '${category.replace(/'/g, "\\'")}', '${item.ref}', '${item.desc.replace(/'/g, "\\'").replace(/"/g, "&quot;")}')" 
                                   placeholder="0" id="input-${uniqueId}">
                        </td>
                        <td class="col-total-units" id="units-${uniqueId}">0</td>
                        <td class="col-total" id="total-${uniqueId}">R$ 0,00</td>
                     </tr>`;
        });

        html += `</tbody></table></div></div>`;
    }
    app.innerHTML = html;
}

renderTable();

function updateItem(uniqueId, category, ref, desc) {
    const row = document.getElementById(`row-${uniqueId}`);
    const input = document.getElementById(`input-${uniqueId}`);
    const qty = parseInt(input.value) || 0;
    
    // Recupera dados estáticos
    const basePrice = parseFloat(row.getAttribute('data-price'));
    const emb = parseInt(row.getAttribute('data-emb'));
    const ipi = parseFloat(row.getAttribute('data-ipi'));

    if (qty > 0) {
        // --- SE TIVER QUANTIDADE ---
        row.classList.add('active-row');
        cart[uniqueId] = { ref, desc, qty, basePrice, emb, ipi, category };
    } else {
        // --- SE FOR ZERO OU VAZIO (A CORREÇÃO ESTÁ AQUI) ---
        row.classList.remove('active-row');
        delete cart[uniqueId];

        // 1. Força visualmente o Total da Linha para R$ 0,00
        const totalCell = document.getElementById(`total-${uniqueId}`);
        if(totalCell) totalCell.innerText = 'R$ 0,00';

        // 2. Força visualmente o Total de Unidades para 0 (Se a coluna existir)
        const unitCell = document.getElementById(`units-${uniqueId}`);
        if(unitCell) unitCell.innerText = '0';

        // 3. Reseta a cor do preço unitário (remove o verde/riscado)
        const oldPriceEl = document.getElementById(`old-price-${uniqueId}`);
        const newPriceEl = document.getElementById(`new-price-${uniqueId}`);
        if(oldPriceEl && newPriceEl) {
            oldPriceEl.classList.remove('visible');
            newPriceEl.classList.remove('discounted');
            // Volta a mostrar o preço original sem desconto
            newPriceEl.innerText = formatCurrency(basePrice);
        }
    }

    // Recalcula o rodapé global
    recalculateTotals();
}

function recalculateTotals() {
    let grandTotalVolumes = 0;
    
    // 1. Calcula Volume Total
    Object.values(cart).forEach(item => {
        grandTotalVolumes += item.qty;
    });

    // 2. Define Porcentagem de Desconto
    if (grandTotalVolumes >= 500) currentDiscountPercent = 0.16;
    else if (grandTotalVolumes >= 130) currentDiscountPercent = 0.12;
    else if (grandTotalVolumes >= 40) currentDiscountPercent = 0.08;
    else currentDiscountPercent = 0;

    // Atualiza badge de desconto e volume (com cor de alerta)
    document.getElementById('current-discount-display').innerText = (currentDiscountPercent * 100) + "%";
    
    const volDisplay = document.getElementById('grand-total-volumes');
    volDisplay.innerText = grandTotalVolumes;
    if (grandTotalVolumes < 25) {
        volDisplay.style.color = '#e74c3c'; // Vermelho se abaixo do mínimo
    } else {
        volDisplay.style.color = 'var(--primary-color)';
    }

    let grandBase = 0;
    let grandIPI = 0;
    let grandFinal = 0;
    const catSubtotals = {};

    // 3. Recalcula valores de TODAS as linhas
    Object.keys(cart).forEach(uniqueId => {
        const item = cart[uniqueId];
        
        // Aplica desconto no preço unitário
        const discountedPrice = item.basePrice * (1 - currentDiscountPercent);
        
        // Cálculos da Linha
        const totalBase = discountedPrice * item.emb * item.qty;
        const totalIPI = totalBase * item.ipi;
        const totalLine = totalBase + totalIPI;
        const totalUnits = item.emb * item.qty;

        // Armazena valores finais
        item.finalPrice = discountedPrice;
        item.finalTotal = totalLine;

        // Atualiza Interface da Linha
        updateRowVisuals(uniqueId, item.basePrice, discountedPrice, totalLine, totalUnits);

        // Somatórios Globais
        grandBase += totalBase;
        grandIPI += totalIPI;
        grandFinal += totalLine;

        if (!catSubtotals[item.category]) catSubtotals[item.category] = 0;
        catSubtotals[item.category] += totalLine;
    });

    // 4. Atualiza Interface Global
    document.getElementById('grand-total-final').innerText = formatCurrency(grandFinal);

    // Atualiza Totais da IMPRESSÃO
    if(document.getElementById('print-total-volumes')) {
        document.getElementById('print-total-volumes').innerText = grandTotalVolumes;
        document.getElementById('print-discount-applied').innerText = (currentDiscountPercent * 100) + "%";
        document.getElementById('print-total-ipi').innerText = formatCurrency(grandIPI);
        document.getElementById('print-total-final').innerText = formatCurrency(grandFinal);
    }

    // Atualiza Subtotais
    document.querySelectorAll('.category-subtotal').forEach(el => {
        const catId = el.id.replace('subtotal-', '').replace(/-/g, ' '); 
        const matchingCat = Object.keys(catSubtotals).find(key => 
            key.replace(/\s/g, '-').replace(/\//g, '-').replace(/[()]/g, '') === el.id.replace('subtotal-', '')
        );
        const val = matchingCat ? catSubtotals[matchingCat] : 0;
        el.innerText = `Subtotal: ${formatCurrency(val)}`;
    });
}

function updateRowVisuals(uniqueId, basePrice, newPrice, totalLine, totalUnits) {
    const oldPriceEl = document.getElementById(`old-price-${uniqueId}`);
    const newPriceEl = document.getElementById(`new-price-${uniqueId}`);
    
    newPriceEl.innerText = formatCurrency(newPrice);
    
    if (currentDiscountPercent > 0) {
        oldPriceEl.classList.add('visible');
        newPriceEl.classList.add('discounted');
    } else {
        oldPriceEl.classList.remove('visible');
        newPriceEl.classList.remove('discounted');
    }

    document.getElementById(`total-${uniqueId}`).innerText = formatCurrency(totalLine);
    document.getElementById(`units-${uniqueId}`).innerText = totalUnits;
}

function filterProducts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const inputVal = row.querySelector('input').value;
        
        if (text.includes(term) || (inputVal && inputVal > 0)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });

    document.querySelectorAll('.category-block').forEach(block => {
        const visibleRows = block.querySelectorAll('tbody tr:not([style*="display: none"])');
        if(term.length > 0) {
            block.style.display = visibleRows.length > 0 ? '' : 'none';
        } else {
            block.style.display = '';
        }
    });
}

function generateWhatsApp() {
    if (Object.keys(cart).length === 0) {
        alert("O carrinho está vazio!");
        return;
    }

    // CHECK DE MÍNIMO DE VOLUMES
    const totalVolumes = parseInt(document.getElementById('grand-total-volumes').innerText);
    if (totalVolumes < 25) {
        alert(`⚠️ PEDIDO MÍNIMO NÃO ATINGIDO!\n\nA Terraplast exige no mínimo 25 volumes.\nSeu pedido tem apenas ${totalVolumes}.`);
        return;
    }

    const today = new Date().toLocaleDateString('pt-BR');
    let message = `*PEDIDO TERRAPLAST - ${today}*\n`;
    message += `----------------------------------\n`;
    
    const itemsByCat = {};
    Object.values(cart).forEach(item => {
        if(!itemsByCat[item.category]) itemsByCat[item.category] = [];
        itemsByCat[item.category].push(item);
    });

    for(const [cat, items] of Object.entries(itemsByCat)) {
        message += `\n*${cat.toUpperCase()}*\n`; 
        items.forEach(item => {
            const totalUnits = item.qty * item.emb;
            const totalItem = item.finalTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            const priceUnit = item.finalPrice.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            
            message += `- [${item.ref}] ${item.desc}\n`;
            message += `   ${totalUnits} Unid. x R$ ${priceUnit} = *R$ ${totalItem}*\n`;
        });
    }

    const totalGeral = document.getElementById('grand-total-final').innerText;
    const descPerc = (currentDiscountPercent * 100) + "%";
    
    message += `\n==================================\n`;
    message += `*TOTAL VOLUMES: ${totalVolumes}*\n`;
    message += `*DESCONTO APLICADO: ${descPerc}*\n`;
    message += `*TOTAL GERAL: ${totalGeral}*`;
    message += `\n==================================`;
    
    const encodedMsg = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMsg}`, '_blank');
}

// NOVA FUNÇÃO: IMPRIMIR / PDF COM TRAVA
function printOrder() {
    // 1. Verifica se tem algo
    if (Object.keys(cart).length === 0) {
        if(!confirm("O carrinho está vazio. Deseja imprimir o catálogo em branco?")) {
            return;
        }
        // Se imprimir em branco, passa direto sem checar volumes
    } else {
        // 2. CHECK DE MÍNIMO DE VOLUMES (Só se tiver itens)
        const totalVolumes = parseInt(document.getElementById('grand-total-volumes').innerText);
        
        if (totalVolumes < 25) {
            alert(`⚠️ PEDIDO MÍNIMO NÃO ATINGIDO!\n\nA Terraplast exige no mínimo 25 volumes para faturamento.\nSeu pedido tem apenas ${totalVolumes}.`);
            return; // PARA AQUI! Não deixa imprimir.
        }
    }

    document.getElementById('print-date').innerText = `Data: ${new Date().toLocaleDateString('pt-BR')}`;

    const blocks = document.querySelectorAll('.category-block');
    blocks.forEach(block => {
        const hasActiveRow = block.querySelector('.active-row');
        if (hasActiveRow) {
            block.classList.add('has-items');
        } else {
            block.classList.remove('has-items');
        }
    });

    document.body.classList.add('printing-clean');
    window.print();

    setTimeout(() => {
        document.body.classList.remove('printing-clean');
    }, 500);
}

function resetForm() {
    if(confirm("Tem certeza que deseja limpar todo o pedido?")) {
        document.querySelectorAll('input[type="number"]').forEach(input => {
            input.value = '';
            input.dispatchEvent(new Event('input')); 
        });
        cart = {};
        // Reset visual prices
        currentDiscountPercent = 0;
        document.querySelectorAll('.old-price').forEach(el => el.classList.remove('visible'));
        document.querySelectorAll('.new-price').forEach(el => {
            el.classList.remove('discounted');
            const row = el.closest('tr');
            if(row) el.innerText = formatCurrency(parseFloat(row.getAttribute('data-price')));
        });

        recalculateTotals();
        document.querySelectorAll('tr').forEach(r => r.classList.remove('active-row'));
        document.getElementById('searchInput').value = '';
        filterProducts(); 
    }
}

function toggleCategory(catId) {
    const container = document.getElementById(`table-container-${catId}`);
    if (container.style.display === 'none') {
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}
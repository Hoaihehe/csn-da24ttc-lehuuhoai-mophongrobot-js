// Bản đồ 20x20
const ROWS = 20;
const COLS = 20;

// 1. CƠ SỞ DỮ LIỆU SẢN PHẨM TRONG KHO (Bổ sung Đơn vị tính - unit)
// Rau củ & Thịt/Hải sản dùng "kg", các món khác dùng "cái/gói/chai"
const INVENTORY = [
    // Kệ 1: Rau củ (Tính bằng Kg)
    { id: "rc1", name: "Cà rốt", weight: 1.0, price: 15000, stock: 50.0, unit: "kg", row: 3, col: 2, icon: "🥕", color: "#86efac" },
    { id: "rc2", name: "Khoai tây", weight: 1.0, price: 20000, stock: 40.0, unit: "kg", row: 6, col: 2, icon: "🥔", color: "#86efac" },
    { id: "rc3", name: "Khoai lang", weight: 1.0, price: 18000, stock: 35.0, unit: "kg", row: 9, col: 2, icon: "🍠", color: "#86efac" },
    { id: "rc4", name: "Cải ngọt", weight: 1.0, price: 12000, stock: 30.0, unit: "kg", row: 12, col: 2, icon: "🥬", color: "#86efac" },
    { id: "rc5", name: "Bắp cải", weight: 1.0, price: 25000, stock: 20.0, unit: "kg", row: 15, col: 2, icon: "🥗", color: "#86efac" },
    { id: "rc6", name: "Củ hành", weight: 1.0, price: 10000, stock: 60.0, unit: "kg", row: 18, col: 2, icon: "🧅", color: "#86efac" },

    // Kệ 2: Đồ gia dụng (Tính bằng Cái)
    { id: "gd1", name: "Nồi cơm điện", weight: 3.0, price: 500000, stock: 15, unit: "cái", row: 3, col: 5, icon: "🍚", color: "#fca5a5" },
    { id: "gd2", name: "Máy sấy tóc", weight: 0.8, price: 200000, stock: 20, unit: "cái", row: 6, col: 5, icon: "💨", color: "#fca5a5" },
    { id: "gd3", name: "Máy xay sinh tố", weight: 2.5, price: 450000, stock: 10, unit: "cái", row: 9, col: 5, icon: "🍹", color: "#fca5a5" },
    { id: "gd4", name: "Quạt máy", weight: 4.0, price: 350000, stock: 12, unit: "cái", row: 12, col: 5, icon: "🌀", color: "#fca5a5" },
    { id: "gd5", name: "Bình đun nước", weight: 1.5, price: 150000, stock: 25, unit: "cái", row: 15, col: 5, icon: "🫖", color: "#fca5a5" },
    { id: "gd6", name: "Chảo chống dính", weight: 1.2, price: 180000, stock: 30, unit: "cái", row: 18, col: 5, icon: "🍳", color: "#fca5a5" },

    // Kệ 3: Đồ ăn vặt (Tính bằng Gói)
    { id: "av1", name: "Bim bim", weight: 0.2, price: 10000, stock: 100, unit: "gói", row: 3, col: 8, icon: "🍟", color: "#fcd34d" },
    { id: "av2", name: "Khô bò", weight: 0.5, price: 45000, stock: 50, unit: "gói", row: 6, col: 8, icon: "🥩", color: "#fcd34d" },
    { id: "av3", name: "Mực rim me", weight: 0.3, price: 35000, stock: 45, unit: "hộp", row: 9, col: 8, icon: "🦑", color: "#fcd34d" },
    { id: "av4", name: "Đậu rang", weight: 0.3, price: 15000, stock: 80, unit: "gói", row: 12, col: 8, icon: "🥜", color: "#fcd34d" },
    { id: "av5", name: "Trái cây sấy", weight: 0.4, price: 25000, stock: 60, unit: "gói", row: 15, col: 8, icon: "🍌", color: "#fcd34d" },
    { id: "av6", name: "Bánh gạo", weight: 0.2, price: 15000, stock: 90, unit: "gói", row: 18, col: 8, icon: "🍘", color: "#fcd34d" },

    // Kệ 4: Nước uống (Tính bằng Chai/Lon)
    { id: "nu1", name: "Coca", weight: 1.5, price: 10000, stock: 40, unit: "chai", row: 3, col: 11, icon: "🥤", color: "#93c5fd" },
    { id: "nu2", name: "Pepsi", weight: 1.5, price: 10000, stock: 40, unit: "chai", row: 6, col: 11, icon: "🥤", color: "#93c5fd" },
    { id: "nu3", name: "Nước suối", weight: 1.0, price: 5000, stock: 120, unit: "chai", row: 9, col: 11, icon: "💧", color: "#93c5fd" },
    { id: "nu4", name: "Trà Không độ", weight: 1.0, price: 12000, stock: 50, unit: "chai", row: 12, col: 11, icon: "🍵", color: "#93c5fd" },
    { id: "nu5", name: "Monster", weight: 0.5, price: 25000, stock: 30, unit: "lon", row: 15, col: 11, icon: "⚡", color: "#93c5fd" },
    { id: "nu6", name: "Revive", weight: 0.5, price: 12000, stock: 35, unit: "chai", row: 18, col: 11, icon: "🧃", color: "#93c5fd" },

    // Kệ 5: Quần áo (Tính bằng Cái)
    { id: "qa1", name: "Áo sơ mi", weight: 0.3, price: 150000, stock: 20, unit: "cái", row: 3, col: 14, icon: "👔", color: "#d8b4fe" },
    { id: "qa2", name: "Áo thun", weight: 0.2, price: 100000, stock: 40, unit: "cái", row: 6, col: 14, icon: "👕", color: "#d8b4fe" },
    { id: "qa3", name: "Quần short", weight: 0.3, price: 120000, stock: 35, unit: "cái", row: 9, col: 14, icon: "🩳", color: "#d8b4fe" },
    { id: "qa4", name: "Quần jean", weight: 0.7, price: 250000, stock: 25, unit: "cái", row: 12, col: 14, icon: "👖", color: "#d8b4fe" },
    { id: "qa5", name: "Áo khoác", weight: 0.8, price: 300000, stock: 15, unit: "cái", row: 15, col: 14, icon: "🧥", color: "#d8b4fe" },
    { id: "qa6", name: "Quần tây", weight: 0.5, price: 200000, stock: 20, unit: "cái", row: 18, col: 14, icon: "🕴️", color: "#d8b4fe" },

    // Kệ 6: Đồ đông lạnh & Hải sản (Tính bằng Kg)
    { id: "dl1", name: "Thịt bò", weight: 1.0, price: 120000, stock: 20.0, unit: "kg", row: 3, col: 17, icon: "🥩", color: "#67e8f9" },
    { id: "dl2", name: "Thịt lợn", weight: 1.0, price: 80000, stock: 30.0, unit: "kg", row: 6, col: 17, icon: "🥓", color: "#67e8f9" },
    { id: "dl3", name: "Thịt gà", weight: 1.0, price: 90000, stock: 25.0, unit: "kg", row: 9, col: 17, icon: "🍗", color: "#67e8f9" },
    { id: "dl4", name: "Cá ngừ", weight: 1.0, price: 110000, stock: 15.0, unit: "kg", row: 12, col: 17, icon: "🐟", color: "#67e8f9" },
    { id: "dl5", name: "Tôm", weight: 1.0, price: 150000, stock: 40.0, unit: "kg", row: 15, col: 17, icon: "🦐", color: "#67e8f9" },
    { id: "dl6", name: "Cua", weight: 1.0, price: 200000, stock: 10.0, unit: "kg", row: 18, col: 17, icon: "🦀", color: "#67e8f9" }
];

// 2. TRẠNG THÁI ROBOT
let Robot = {
    row: 0, 
    col: 0, // Gốc tọa độ, trạm thu ngân
    maxWeight: 30, 
    currentWeight: 0,
    totalCost: 0, 
    cart: [],
    isMoving: false
};

function initGrid() {
    const grid = document.getElementById("warehouseGrid");
    grid.style.gridTemplateColumns = `repeat(${COLS}, 34px)`;
    grid.innerHTML = "";

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement("div");
            cell.className = "grid-cell";
            cell.id = `cell-${r}-${c}`;
            if(r === 0 && c === 0) cell.classList.add("start"); 
            grid.appendChild(cell);
        }
    }
    renderMap();
}

function renderMap() {
    document.querySelectorAll('.grid-cell').forEach(cell => {
        cell.innerHTML = "";
        cell.style.backgroundColor = "#64748b";
        cell.classList.remove("path");
        if(cell.id === "cell-0-0") cell.style.backgroundColor = "#334155"; 
    });

    INVENTORY.forEach(item => {
        let cell = document.getElementById(`cell-${item.row}-${item.col}`);
        cell.style.backgroundColor = item.color;
        
        let formattedPrice = item.price.toLocaleString('vi-VN');
        
        // Điều chỉnh Tooltip tùy theo đó là hệ KG hay hệ Cái/Gói
        let tooltipText = "";
        if(item.unit === "kg") {
            tooltipText = `${item.name}\n💰 ${formattedPrice} đ/kg`;
        } else {
            tooltipText = `${item.name}\n⚖️ ${item.weight}kg/${item.unit}\n💰 ${formattedPrice} đ/${item.unit}`;
        }

        cell.innerHTML = `
            <span class="product-icon" title="${tooltipText}">${item.icon}</span>
            <span class="stock-badge">${item.stock}${item.unit}</span>
        `;
    });

    let robotCell = document.getElementById(`cell-${Robot.row}-${Robot.col}`);
    robotCell.innerHTML += `<span class="robot-icon">🤖</span>`;
    
    updateDashboard();
}

// 3. TÌM KIẾM VÀ XỬ LÝ SỐ LƯỢNG / SỐ KG
function handleSearch() {
    if (Robot.isMoving) {
        logSystem("⚠️ Robot đang bận, vui lòng đợi!");
        return;
    }

    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    // Đổi parseInt thành parseFloat để hỗ trợ số thập phân (như 1.5 kg)
    let qty = parseFloat(document.getElementById("quantityInput").value);
    
    if (!keyword) return;
    if (isNaN(qty) || qty <= 0) {
        logSystem("❌ Số lượng/Số kg không hợp lệ!");
        return;
    }

    const product = INVENTORY.find(p => p.name.toLowerCase().includes(keyword));

    if (!product) {
        logSystem(`❌ Không tìm thấy: "${keyword}"`);
        return;
    }
    
    // Kiểm tra hàng tồn kho
    if (product.stock < qty) {
        logSystem(`⚠️ Kho không đủ! Chỉ còn ${product.stock}${product.unit} [${product.name}].`);
        return;
    }

    // Tính tải trọng
    let predictedWeight = Math.round((Robot.currentWeight + (product.weight * qty)) * 10) / 10;
    if (predictedWeight > Robot.maxWeight) {
        logSystem(`🚨 Quá tải! Vượt giới hạn ${Robot.maxWeight}kg của Robot.`);
        return;
    }

    logSystem(`🚀 Tìm đường đi lấy ${qty}${product.unit} [${product.name}]...`);
    document.getElementById("searchInput").value = ""; 
    document.getElementById("quantityInput").value = 1; 

    // Tìm đường tới kệ hàng
    const path = findPathBFS(Robot.row, Robot.col, product.row, product.col, product.id);
    if (path.length > 0) {
        logSystem(`📍 Thuật toán tính được lộ trình tới kệ: <b>${path.length} bước</b>.`);
        moveRobotToItem(path, product, qty);
    } else {
        logSystem(`❌ Lỗi: Không có đường đến kệ ${product.name}!`);
    }
}

function findPathBFS(startR, startC, goalR, goalC, targetProductId) {
    let queue = [{ r: startR, c: startC, path: [] }];
    let visited = new Set();
    visited.add(`${startR}-${startC}`);
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]; 

    while (queue.length > 0) {
        let curr = queue.shift();
        
        if (curr.r === goalR && curr.c === goalC) return curr.path;

        for (let d of dirs) {
            let nr = curr.r + d[0];
            let nc = curr.c + d[1];
            let posKey = `${nr}-${nc}`;

            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !visited.has(posKey)) {
                let isOtherRack = INVENTORY.some(p => p.row === nr && p.col === nc && p.id !== targetProductId);
                if (!isOtherRack) {
                    visited.add(posKey);
                    queue.push({ r: nr, c: nc, path: [...curr.path, {r: nr, c: nc}] });
                }
            }
        }
    }
    return [];
}

// 4. DI CHUYỂN TỚI LẤY HÀNG
function moveRobotToItem(path, product, qty) {
    Robot.isMoving = true;
    let step = 0;

    document.querySelectorAll('.grid-cell.path').forEach(c => c.classList.remove('path'));

    let timer = setInterval(() => {
        if (step < path.length) {
            Robot.row = path[step].r;
            Robot.col = path[step].c;
            
            renderMap();
            document.getElementById(`cell-${Robot.row}-${Robot.col}`).classList.add("path");
            document.getElementById("lastSteps").innerText = `${step + 1} bước`;
            step++;
        } else {
            clearInterval(timer);
            Robot.isMoving = false;
            
            // Dùng Math.round để tránh lỗi số thập phân dài của JavaScript (như 0.300000004)
            product.stock = Math.round((product.stock - qty) * 10) / 10;
            Robot.currentWeight = Math.round((Robot.currentWeight + (product.weight * qty)) * 10) / 10;
            Robot.totalCost += Math.round(product.price * qty);
            
            // Push vào giỏ hàng: "1.5kg Thịt bò" hoặc "2cái Quạt máy"
            Robot.cart.push(`${qty}${product.unit} ${product.name}`);
            
            logSystem(`✅ Đã lấy thành công ${qty}${product.unit} [${product.name}]. Tồn kho: ${product.stock}${product.unit}`);
            renderMap(); 
        }
    }, 120); 
}

function logSystem(msg) {
    const logBox = document.getElementById("sysLog");
    logBox.innerHTML = `<div>${msg}</div>` + logBox.innerHTML;
}

function updateDashboard() {
    document.getElementById("currentWeight").innerText = `${Robot.currentWeight} kg`;
    document.getElementById("cartItems").innerText = Robot.cart.length > 0 ? Robot.cart.join(", ") : "Trống";
    document.getElementById("totalCost").innerText = Robot.totalCost.toLocaleString('vi-VN') + " đ";
}

// 5. CHỞ HÀNG VỀ THANH TOÁN
function checkout() {
    if (Robot.isMoving) {
        logSystem("⚠️ Vui lòng đợi Robot hoàn thành công việc!");
        return;
    }
    if (Robot.cart.length === 0) {
        logSystem("⚠️ Giỏ hàng trống!");
        return;
    }
    
    logSystem(`🚚 Đang chở hàng về quầy thanh toán (0, 0)...`);

    const returnPath = findPathBFS(Robot.row, Robot.col, 0, 0, null);
    
    if (returnPath.length > 0) {
        logSystem(`📍 Thuật toán tính được lộ trình về trạm: <b>${returnPath.length} bước</b>.`);
        moveRobotToBase(returnPath);
    } else if (Robot.row === 0 && Robot.col === 0) {
        processCheckoutSuccess();
    } else {
        logSystem(`❌ Lỗi: Không tìm thấy đường về trạm!`);
    }
}

function moveRobotToBase(path) {
    Robot.isMoving = true;
    let step = 0;

    document.querySelectorAll('.grid-cell.path').forEach(c => c.classList.remove('path'));

    let timer = setInterval(() => {
        if (step < path.length) {
            Robot.row = path[step].r;
            Robot.col = path[step].c;
            
            renderMap();
            document.getElementById(`cell-${Robot.row}-${Robot.col}`).classList.add("path");
            document.getElementById("lastSteps").innerText = `${step + 1} bước`;
            step++;
        } else {
            clearInterval(timer);
            Robot.isMoving = false;
            processCheckoutSuccess(); 
        }
    }, 120);
}

function processCheckoutSuccess() {
    let billAmount = Robot.totalCost.toLocaleString('vi-VN');
    logSystem(`💳 <b>ĐÃ GIAO HÀNG & THANH TOÁN: ${billAmount} VNĐ.</b> Giỏ hàng đã được làm trống.`);
    
    Robot.currentWeight = 0;
    Robot.totalCost = 0;
    Robot.cart = [];
    
    document.getElementById("lastSteps").innerText = "0 bước";
    document.querySelectorAll('.grid-cell.path').forEach(c => c.classList.remove('path'));
    updateDashboard(); 
}

// 6. RESET
function resetSystem() {
    if(confirm("Làm mới hệ thống? (Khôi phục kho hàng)")) {
        location.reload(); 
    }
}

window.onload = initGrid;
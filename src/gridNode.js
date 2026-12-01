const ROWS = 20, COLS = 21, EXPORT_POS = { r: 19, c: 20 };
        const $ = id => document.getElementById(id);
        const r1 = n => Math.round(n * 10) / 10;

        // 1. CƠ SỞ DỮ LIỆU 36 SẢN PHẨM TRONG KHO (6 KỆ)
        const INVENTORY = [
            { id: "rc1", shelf: "Kệ 1: Rau củ", name: "Cà rốt", weight: 1.0, price: 15000, stock: 50, unit: "kg", row: 3, col: 2, color: "#86efac", img: "assets/carot.jpg" },
            { id: "rc2", shelf: "Kệ 1: Rau củ", name: "Khoai tây", weight: 1.0, price: 20000, stock: 40, unit: "kg", row: 6, col: 2, color: "#86efac", img: "assets/khoaitay.jpg" },
            { id: "rc3", shelf: "Kệ 1: Rau củ", name: "Khoai lang", weight: 1.0, price: 18000, stock: 35, unit: "kg", row: 9, col: 2, color: "#86efac", img: "assets/khoailang.jpg" },
            { id: "rc4", shelf: "Kệ 1: Rau củ", name: "Cải ngọt", weight: 1.0, price: 12000, stock: 30, unit: "kg", row: 12, col: 2, color: "#86efac", img: "assets/caingot.jpg" },
            { id: "rc5", shelf: "Kệ 1: Rau củ", name: "Bắp cải", weight: 1.0, price: 25000, stock: 20, unit: "kg", row: 15, col: 2, color: "#86efac", img: "assets/bapcai.jpg" },
            { id: "rc6", shelf: "Kệ 1: Rau củ", name: "Củ hành", weight: 1.0, price: 10000, stock: 60, unit: "kg", row: 18, col: 2, color: "#86efac", img: "assets/hanhtay.jpg" },

            { id: "gd1", shelf: "Kệ 2: Đồ gia dụng", name: "Nồi cơm điện", weight: 3.0, price: 500000, stock: 15, unit: "cái", row: 3, col: 5, color: "#fca5a5", img: "assets/noicom.jpg" },
            { id: "gd2", shelf: "Kệ 2: Đồ gia dụng", name: "Máy sấy tóc", weight: 0.8, price: 200000, stock: 20, unit: "cái", row: 6, col: 5, color: "#fca5a5" , img: "assets/mayxoaytoc.jpg"},
            { id: "gd3", shelf: "Kệ 2: Đồ gia dụng", name: "Máy xay sinh tố", weight: 2.5, price: 450000, stock: 10, unit: "cái", row: 9, col: 5, color: "#fca5a5", img: "assets/mayxoaysinhto.jpg" },
            { id: "gd4", shelf: "Kệ 2: Đồ gia dụng", name: "Quạt máy", weight: 4.0, price: 350000, stock: 12, unit: "cái", row: 12, col: 5, color: "#fca5a5", img: "assets/mayquat.jpg" },
            { id: "gd5", shelf: "Kệ 2: Đồ gia dụng", name: "Bình đun nước", weight: 1.5, price: 150000, stock: 25, unit: "cái", row: 15, col: 5, color: "#fca5a5", img: "assets/binhdun.jpg" },
            { id: "gd6", shelf: "Kệ 2: Đồ gia dụng", name: "Chảo chống dính", weight: 1.2, price: 180000, stock: 30, unit: "cái", row: 18, col: 5, color: "#fca5a5", img: "assets/chao.jpg" },

            { id: "av1", shelf: "Kệ 3: Đồ ăn vặt", name: "Bim bim", weight: 0.2, price: 10000, stock: 100, unit: "gói", row: 3, col: 8, color: "#fcd34d", img: "assets/bimbim.jpg" },
            { id: "av2", shelf: "Kệ 3: Đồ ăn vặt", name: "Khô bò", weight: 0.5, price: 45000, stock: 50, unit: "gói", row: 6, col: 8, color: "#fcd34d", img: "assets/khobo.jpg" },
            { id: "av3", shelf: "Kệ 3: Đồ ăn vặt", name: "Mực rim me", weight: 0.3, price: 35000, stock: 45, unit: "hộp", row: 9, col: 8, color: "#fcd34d", img: "assets/mucrim.jpg" },
            { id: "av4", shelf: "Kệ 3: Đồ ăn vặt", name: "Đậu rang", weight: 0.3, price: 15000, stock: 80, unit: "gói", row: 12, col: 8, color: "#fcd34d", img: "assets/daurang.jpg" },
            { id: "av5", shelf: "Kệ 3: Đồ ăn vặt", name: "Trái cây sấy", weight: 0.4, price: 25000, stock: 60, unit: "gói", row: 15, col: 8, color: "#fcd34d", img: "assets/traicayxay.jpg" },
            { id: "av6", shelf: "Kệ 3: Đồ ăn vặt", name: "Bánh gạo", weight: 0.2, price: 15000, stock: 90, unit: "gói", row: 18, col: 8, color: "#fcd34d", img: "assets/banhgao.jpg" },

            { id: "nu1", shelf: "Kệ 4: Nước uống", name: "Coca", weight: 1.5, price: 10000, stock: 40, unit: "chai", row: 3, col: 11, color: "#93c5fd", img: "assets/coca.jpg" },
            { id: "nu2", shelf: "Kệ 4: Nước uống", name: "Pepsi", weight: 1.5, price: 10000, stock: 40, unit: "chai", row: 6, col: 11, color: "#93c5fd", img: "assets/pepsi.jpg" },
            { id: "nu3", shelf: "Kệ 4: Nước uống", name: "Nước suối", weight: 1.0, price: 5000, stock: 120, unit: "chai", row: 9, col: 11, color: "#93c5fd", img: "assets/nuocsuoi.jpg" },
            { id: "nu4", shelf: "Kệ 4: Nước uống", name: "Trà Không độ", weight: 1.0, price: 12000, stock: 50, unit: "chai", row: 12, col: 11, color: "#93c5fd", img: "assets/0do.jpg" },
            { id: "nu5", shelf: "Kệ 4: Nước uống", name: "Monster", weight: 0.5, price: 25000, stock: 30, unit: "lon", row: 15, col: 11, color: "#93c5fd", img: "assets/monster.jpg" },
            { id: "nu6", shelf: "Kệ 4: Nước uống", name: "Revive", weight: 0.5, price: 12000, stock: 35, unit: "chai", row: 18, col: 11, color: "#93c5fd", img: "assets/revive.jpg" },

            { id: "qa1", shelf: "Kệ 5: Quần áo", name: "Áo sơ mi", weight: 0.3, price: 150000, stock: 20, unit: "cái", row: 3, col: 14, color: "#d8b4fe", img: "assets/aosomi.jpg" },
            { id: "qa2", shelf: "Kệ 5: Quần áo", name: "Áo thun", weight: 0.2, price: 100000, stock: 40, unit: "cái", row: 6, col: 14, color: "#d8b4fe", img: "assets/aothun.jpg" },
            { id: "qa3", shelf: "Kệ 5: Quần áo", name: "Quần short", weight: 0.3, price: 120000, stock: 35, unit: "cái", row: 9, col: 14, color: "#d8b4fe", img: "assets/quanshort.jpg" },
            { id: "qa4", shelf: "Kệ 5: Quần áo", name: "Quần jean", weight: 0.7, price: 250000, stock: 25, unit: "cái", row: 12, col: 14, color: "#d8b4fe", img: "assets/quanjean.jpg" },
            { id: "qa5", shelf: "Kệ 5: Quần áo", name: "Áo khoác", weight: 0.8, price: 300000, stock: 15, unit: "cái", row: 15, col: 14, color: "#d8b4fe", img: "assets/aokhoac.jpg" },
            { id: "qa6", shelf: "Kệ 5: Quần áo", name: "Quần tây", weight: 0.5, price: 200000, stock: 20, unit: "cái", row: 18, col: 14, color: "#d8b4fe", img: "assets/quantay.jpg" },

            { id: "dl1", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Thịt bò", weight: 1.0, price: 120000, stock: 20, unit: "kg", row: 3, col: 17, color: "#67e8f9", img: "assets/thitbo.jpg" },
            { id: "dl2", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Thịt lợn", weight: 1.0, price: 80000, stock: 30, unit: "kg", row: 6, col: 17, color: "#67e8f9", img: "assets/thitheo.jpg" },
            { id: "dl3", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Thịt gà", weight: 1.0, price: 90000, stock: 25, unit: "kg", row: 9, col: 17, color: "#67e8f9", img: "assets/thitga.jpg" },
            { id: "dl4", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Cá ngừ", weight: 1.0, price: 110000, stock: 15, unit: "kg", row: 12, col: 17, color: "#67e8f9", img: "assets/cangu.jpg" },
            { id: "dl5", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Tôm", weight: 1.0, price: 150000, stock: 40, unit: "kg", row: 15, col: 17, color: "#67e8f9", img: "assets/tom.jpg" },
            { id: "dl6", shelf: "Kệ 6: Đông lạnh & Hải sản", name: "Cua", weight: 1.0, price: 200000, stock: 10, unit: "kg", row: 18, col: 17, color: "#67e8f9", img: "assets/cua.jpg" }
        ];
        INVENTORY.forEach(p => p.initStock = p.stock);

        // 2. MÔ HÌNH 3 ROBOT HOẠT ĐỘNG SONG SONG
        const makeRobot = (id, col, color) => ({
            id, name: `Robot ${id}`, tag: `R${id}`, color, initCol: col,
            station: { r: 0, c: col }, row: 0, col, maxWeight: 30.0, maxDistinctItems: 15, stepDelayMs: 350,
            currentWeight: 0, totalCost: 0, totalSteps: 0, lastStepText: "0 bước (Tổng: 0)",
            cart: [], queue: [], pathCells: [], isMoving: false, isPicking: false, pickingText: "", timer: null
        });
        const ROBOTS = [makeRobot(1, 0, "#2563eb"), makeRobot(2, 1, "#9333ea"), makeRobot(3, 2, "#ea580c")];
        let activeRobotId = 1, isPickingStation = false;
        const activeRobot = () => ROBOTS.find(r => r.id === activeRobotId);
        const log = msg => { $("sysLog").innerHTML = `<div>${msg}</div>` + $("sysLog").innerHTML; };
        const followRobot = rb => { if (rb.id === activeRobotId) $(`cell-${rb.row}-${rb.col}`)?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }); };

        function initGrid() {
            const grid = $("warehouseGrid");
            grid.innerHTML = "";
            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    const isExport = r === EXPORT_POS.r && c === EXPORT_POS.c, isOutside = c === 20 && !isExport;
                    const cell = document.createElement("div");
                    cell.id = `cell-${r}-${c}`;
                    if (!isOutside) {
                        cell.onclick = () => {
                            if (isPickingStation) return updateStation(r, c);
                            const item = INVENTORY.find(p => p.row === r && p.col === c);
                            if (item) { setSelectedUI(item); log(`📌 Đã chọn kệ [${item.name}] — Tồn kho: ${item.stock} ${item.unit}.`); }
                        };
                    }
                    grid.appendChild(cell);
                }
            }
            populateOptions();
            selectRobot(1);
        }

        function selectRobot(id) {
            activeRobotId = id;
            const rb = activeRobot();
            document.querySelectorAll(".robot-tab").forEach(b => b.classList.toggle("active", Number(b.dataset.id) === id));
            $("cmdRobotLabel").innerText = $("queueRobotName").innerText = $("cartRobotName").innerText = rb.name;
            $("stationRobotName").innerText = rb.tag;
            $("stationRow").value = rb.station.r;
            $("stationCol").value = rb.station.c;
            $("btnGoStation").innerText = `🏠 Về trạm (${rb.station.r},${rb.station.c})`;
            $("lastSteps").innerText = rb.lastStepText;
            renderQueue();
            renderMap();
        }

        function updateTriggerUI(item) {
            $("selectTriggerContent").innerHTML = item
                ? `${item.img ? `<img class="trigger-thumb" src="${item.img}" alt="">` : ""}<span><b>${item.name}</b> — ${item.price.toLocaleString('vi-VN')}đ/${item.unit} | ${item.weight}kg (Tồn: ${item.stock}${item.unit})</span>`
                : "-- Chọn sản phẩm trong kho (36 mặt hàng - 6 kệ) hoặc gõ tìm bên dưới --";
        }

        function setSelectedUI(item) {
            $("productSelect").value = item ? item.id : "";
            $("searchInput").value = item ? item.name : "";
            updateTriggerUI(item);
            document.querySelectorAll(".dropdown-item").forEach(el => el.classList.toggle("selected", item && el.dataset.id === item.id));
        }

        function populateOptions() {
            const dropdown = $("selectDropdown"), datalist = $("productDatalist"), prevId = $("productSelect").value;
            dropdown.innerHTML = datalist.innerHTML = "";
            [...new Set(INVENTORY.map(i => i.shelf))].forEach(shelf => {
                dropdown.insertAdjacentHTML("beforeend", `<div class="dropdown-group">${shelf}</div>`);
                INVENTORY.filter(i => i.shelf === shelf).forEach(item => {
                    const row = document.createElement("div");
                    row.className = "dropdown-item" + (item.id === prevId ? " selected" : "");
                    row.dataset.id = item.id;
                    const thumb = item.img ? `<img class="dropdown-thumb" src="${item.img}" alt="${item.name}">` : `<span class="dropdown-thumb" style="display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#64748b;">SP</span>`;
                    row.innerHTML = `${thumb}<div><b>${item.name}</b> — ${item.price.toLocaleString('vi-VN')}đ/${item.unit} | ${item.weight}kg <span style="color:#047857;">(Tồn: ${item.stock}${item.unit})</span></div>`;
                    row.onclick = () => { setSelectedUI(item); $("customProductSelect").classList.remove("open"); };
                    dropdown.appendChild(row);
                    datalist.innerHTML += `<option value="${item.name}" label="${shelf} | Tồn: ${item.stock}${item.unit}"></option>`;
                });
            });
            const prev = INVENTORY.find(p => p.id === prevId);
            if (prev) setSelectedUI(prev);
        }

        function getSelectedProduct() {
            const id = $("productSelect").value, kw = $("searchInput").value.toLowerCase().trim();
            const byId = id && INVENTORY.find(p => p.id === id);
            return byId && (!kw || byId.name.toLowerCase().includes(kw)) ? byId : (kw ? INVENTORY.find(p => p.name.toLowerCase().includes(kw)) : null);
        }

        function updateStock(isReplace) {
            const p = getSelectedProduct();
            let amt = parseFloat($("customStockInput").value);
            if (!p || isNaN(amt) || amt < 0) return log("⚠️ Vui lòng chọn sản phẩm và nhập số lượng hợp lệ!");
            amt = p.unit !== "kg" ? Math.round(amt) : r1(amt);
            p.stock = isReplace ? amt : r1(p.stock + amt);
            log(`🏪 Tồn kho [${p.name}] cập nhật thành: <b>${p.stock} ${p.unit}</b>.`);
            populateOptions();
            renderMap();
        }

        function renderMap() {
            const queuedIds = new Set(ROBOTS.flatMap(rb => rb.queue.map(q => q.productId)));
            const pathCells = new Set(ROBOTS.flatMap(rb => rb.pathCells));

            document.querySelectorAll('#warehouseGrid > div').forEach(cell => {
                const [, r, c] = cell.id.split('-').map(Number);
                const isExport = r === EXPORT_POS.r && c === EXPORT_POS.c, isOutside = c === 20 && !isExport;
                const stRb = ROBOTS.find(rb => rb.station.r === r && rb.station.c === c);
                cell.innerHTML = isExport ? `<span class="product-icon" title="Ô Xuất Kho & Thanh Toán (19, 20)">🚪</span>` : "";
                cell.className = "grid-cell" + (stRb ? " start" : isExport ? " export-gate" : isOutside ? " outside" : "") + (pathCells.has(cell.id) ? " path" : "");
                if (stRb) cell.setAttribute("data-station", `TRẠM ${stRb.id}`); else cell.removeAttribute("data-station");
            });

            INVENTORY.forEach(item => {
                const cell = $(`cell-${item.row}-${item.col}`);
                cell.style.setProperty("--shelf-color", item.color);
                cell.classList.add("shelf-cell");
                if (queuedIds.has(item.id)) cell.classList.add("target-queue");
                const tip = `${item.name}\n⚖️ ${item.weight}kg/${item.unit}\n💰 ${item.price.toLocaleString('vi-VN')}đ/${item.unit}\n🏪 Tồn: ${item.stock}${item.unit}`;
                const visual = item.img ? `<img class="product-img" src="${item.img}" alt="${item.name}" title="${tip}">` : `<span style="font-size:8.5px;font-weight:700;color:#0f172a;text-align:center;line-height:1.1;padding:2px;" title="${tip}">${item.name}</span>`;
                cell.innerHTML = `${visual}<span class="stock-badge">${item.stock}${item.unit}</span>`;
            });

            ROBOTS.forEach(rb => {
                const cell = $(`cell-${rb.row}-${rb.col}`);
                if (!cell) return;
                if (rb.id === activeRobotId || rb.isPicking) cell.classList.add(rb.isPicking ? "robot-picking-cell" : "robot-active-cell");
                cell.innerHTML += `<span class="robot-icon">🤖</span><span class="robot-tag" style="background:${rb.color};">${rb.tag}</span>` + (rb.isPicking && rb.pickingText ? `<span class="pickup-floating-badge">${rb.tag}: ${rb.pickingText}</span>` : "");
            });
            updateDashboard();
        }

        function canAddItem(rb, p, qty) {
            if (!p || isNaN(qty) || qty <= 0) return log("❌ Vui lòng chọn sản phẩm và nhập số lượng > 0!"), false;
            if (p.unit !== "kg" && !Number.isInteger(qty)) return log(`⚠️ [${p.name}] tính theo "${p.unit}", vui lòng nhập số nguyên!`), false;
            const totalQ = ROBOTS.reduce((s, r) => s + r.queue.filter(q => q.productId === p.id).reduce((a, q) => a + q.qty, 0), 0);
            if (qty > r1(p.stock - totalQ)) return log(`⚠️ Kho chỉ còn ${r1(p.stock - totalQ)} ${p.unit} [${p.name}]. Hãy cộng thêm tồn kho!`), false;
            const distinct = new Set([...rb.cart.map(c => c.id), ...rb.queue.map(q => q.productId)]);
            if (!distinct.has(p.id) && distinct.size >= rb.maxDistinctItems) return log(`🚨 [${rb.name}] vượt giới hạn ${rb.maxDistinctItems} loại SP!`), false;
            const resW = rb.queue.reduce((s, q) => s + (INVENTORY.find(x => x.id === q.productId)?.weight || 0) * q.qty, 0);
            const newW = r1(rb.currentWeight + resW + p.weight * qty);
            if (newW > rb.maxWeight) return log(`🚨 [${rb.name}] quá tải (${newW}kg / ${rb.maxWeight}kg)! Hãy chọn Robot khác.`), false;
            return true;
        }

        function addToQueue() {
            const rb = activeRobot();
            if (rb.isMoving) return log(`⚠️ [${rb.name}] đang di chuyển, hãy chọn Robot khác!`);
            const p = getSelectedProduct(), qty = parseFloat($("quantityInput").value);
            if (!canAddItem(rb, p, qty)) return;
            const ex = rb.queue.find(q => q.productId === p.id);
            if (ex) ex.qty = r1(ex.qty + qty); else rb.queue.push({ productId: p.id, qty: r1(qty) });
            log(`➕ [${rb.tag}] Đã thêm <b>${qty} ${p.unit} ${p.name}</b> vào danh sách chờ.`);
            renderQueue();
            renderMap();
        }

        function renderQueue() {
            const rb = activeRobot(), listEl = $("queueList");
            $("queueCount").textContent = rb.queue.length;
            $("queueWeight").textContent = rb.queue.reduce((s, q) => s + (INVENTORY.find(p => p.id === q.productId)?.weight || 0) * q.qty, 0).toFixed(1);
            if (!rb.queue.length) return void (listEl.innerHTML = `<span style="color:#94a3b8; font-style:italic;">Chưa có món nào trong danh sách chờ của ${rb.name}.</span>`);
            listEl.innerHTML = "";
            rb.queue.forEach(item => {
                const p = INVENTORY.find(x => x.id === item.productId);
                if (!p) return;
                const tag = document.createElement("span");
                tag.className = "queue-tag";
                tag.innerHTML = `${p.img ? `<img class="mini-img" src="${p.img}" alt="">` : ""}<b>${item.qty}${p.unit}</b> ${p.name}`;
                const btn = document.createElement("button");
                btn.textContent = "×";
                btn.onclick = () => { if (!rb.isMoving) { rb.queue = rb.queue.filter(q => q.productId !== p.id); renderQueue(); renderMap(); } };
                tag.appendChild(btn);
                listEl.appendChild(tag);
            });
        }

        // 3. THUẬT TOÁN BFS TÌM ĐƯỜNG NGẮN NHẤT TRÊN LƯỚI 20x20 + Ô XUẤT KHO
        function findPathBFS(sr, sc, gr, gc, targetId) {
            if (sr === gr && sc === gc) return [];
            const queue = [{ r: sr, c: sc, path: [] }], visited = new Set([`${sr}-${sc}`]);
            while (queue.length) {
                const { r, c, path } = queue.shift();
                if (r === gr && c === gc) return path;
                for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
                    const nr = r + dr, nc = c + dc, key = `${nr}-${nc}`;
                    const ok = ((nr >= 0 && nr < ROWS && nc >= 0 && nc < 20) || (nr === EXPORT_POS.r && nc === EXPORT_POS.c));
                    if (ok && !visited.has(key) && !INVENTORY.some(p => p.row === nr && p.col === nc && p.id !== targetId)) {
                        visited.add(key);
                        queue.push({ r: nr, c: nc, path: [...path, { r: nr, c: nc }] });
                    }
                }
            }
            return [];
        }

        function animatePath(rb, path, onArrive) {
            let step = 0;
            rb.pathCells = [];
            (function loop() {
                if (step < path.length) {
                    rb.isPicking = false;
                    rb.row = path[step].r;
                    rb.col = path[step].c;
                    rb.totalSteps++;
                    rb.pathCells.push(`cell-${rb.row}-${rb.col}`);
                    rb.lastStepText = `${step + 1}/${path.length} bước (Tổng: ${rb.totalSteps})`;
                    if (rb.id === activeRobotId) $("lastSteps").innerText = rb.lastStepText;
                    renderMap();
                    followRobot(rb);
                    step++;
                    rb.timer = setTimeout(loop, rb.stepDelayMs);
                } else { rb.timer = null; onArrive(); }
            })();
        }

        function moveSequence(rb, stops) {
            rb.isMoving = true;
            let idx = 0;
            (function next() {
                if (idx >= stops.length) {
                    rb.isMoving = rb.isPicking = false;
                    rb.pathCells = [];
                    populateOptions();
                    return renderMap();
                }
                const { product: p, qty, path } = stops[idx];
                animatePath(rb, path, () => {
                    const addW = r1(p.weight * qty);
                    p.stock = r1(p.stock - qty);
                    rb.currentWeight = r1(rb.currentWeight + addW);
                    rb.totalCost += Math.round(p.price * qty);
                    const inCart = rb.cart.find(c => c.id === p.id);
                    if (inCart) { inCart.qty = r1(inCart.qty + qty); inCart.weight = r1(inCart.weight + addW); }
                    else rb.cart.push({ id: p.id, name: p.name, img: p.img || "", qty, unit: p.unit, weight: addW });
                    rb.isPicking = true;
                    rb.pickingText = `+${qty}${p.unit} ${p.name}`;
                    renderMap();
                    log(`✅ [${rb.tag}] Đã lấy <b>${qty}${p.unit} ${p.name}</b> (+${addW}kg). Tồn kho: ${p.stock}${p.unit}`);
                    idx++;
                    rb.timer = setTimeout(next, 850);
                });
            })();
        }

        function handleSearch() {
            const rb = activeRobot();
            if (rb.isMoving) return log(`⚠️ [${rb.name}] đang bận, hãy chọn Robot khác!`);
            const p = getSelectedProduct(), qty = parseFloat($("quantityInput").value);
            if (!canAddItem(rb, p, qty)) return;
            const path = findPathBFS(rb.row, rb.col, p.row, p.col, p.id);
            log(`🚀 [${rb.tag}] Lộ trình BFS tới kệ [${p.name}]: <b>${path.length} bước</b>.`);
            followRobot(rb);
            moveSequence(rb, [{ product: p, qty, path }]);
        }

        function startBatchPickup() {
            const rb = activeRobot();
            if (rb.isMoving || !rb.queue.length) return log(`⚠️ Danh sách chờ [${rb.name}] trống hoặc Robot đang bận!`);
            const rem = rb.queue.map(q => ({ product: INVENTORY.find(p => p.id === q.productId), qty: q.qty }));
            let sr = rb.row, sc = rb.col, stops = [];
            while (rem.length) {
                let bestI = 0, bestP = null;
                rem.forEach((c, i) => {
                    const p = findPathBFS(sr, sc, c.product.row, c.product.col, c.product.id);
                    if (!bestP || p.length < bestP.length) { bestP = p; bestI = i; }
                });
                const chosen = rem.splice(bestI, 1)[0];
                stops.push({ ...chosen, path: bestP });
                sr = chosen.product.row; sc = chosen.product.col;
            }
            rb.queue = [];
            renderQueue();
            followRobot(rb);
            moveSequence(rb, stops);
        }

        function checkout() {
            const rb = activeRobot();
            if (rb.isMoving || !rb.cart.length) return log(`⚠️ Giỏ hàng [${rb.name}] trống hoặc Robot đang di chuyển!`);
            const path = findPathBFS(rb.row, rb.col, EXPORT_POS.r, EXPORT_POS.c, null);
            log(`🚪 [${rb.tag}] Ra ô xuất kho (${EXPORT_POS.r},${EXPORT_POS.c}): <b>${path.length} bước</b>.`);
            followRobot(rb);
            rb.isMoving = true;
            animatePath(rb, path, () => {
                const bill = rb.totalCost.toLocaleString('vi-VN');
                log(`💳 [${rb.tag}] <b>ĐÃ XUẤT KHO & THANH TOÁN: ${bill} VNĐ</b> (${rb.currentWeight.toFixed(1)} kg).`);
                Object.assign(rb, { isMoving: false, pathCells: [], currentWeight: 0, totalCost: 0, cart: [], isPicking: true, pickingText: `💳 ${bill}đ` });
                renderMap();
                rb.timer = setTimeout(() => { rb.isPicking = false; rb.pickingText = ""; renderMap(); }, 1800);
            });
        }

        function updateStation(r, c) {
            const rb = activeRobot();
            if (rb.isMoving) return log(`⚠️ Đợi [${rb.name}] dừng hẳn rồi mới đổi trạm!`);
            if (isNaN(r) || isNaN(c) || r < 0 || r >= ROWS || c < 0 || c >= 20) return log("❌ Tọa độ trạm phải trong kho (0–19)!");
            if (INVENTORY.some(p => p.row === r && p.col === c)) return log("⚠️ Ô này là kệ hàng! Chọn ô lối đi trống.");
            if (ROBOTS.some(o => o.id !== rb.id && o.station.r === r && o.station.c === c)) return log("⚠️ Ô này đang là trạm của Robot khác!");
            rb.station = { r, c };
            isPickingStation = false;
            $("stationRow").value = r; $("stationCol").value = c;
            $("btnPickStation").classList.remove("active");
            $("btnPickStation").innerText = "🖱️ Chọn trên bản đồ";
            $("btnGoStation").innerText = `🏠 Về trạm (${r},${c})`;
            renderMap();
            log(`📍 Đã đổi trạm <b>${rb.name}</b> sang <b>(${r}, ${c})</b>.`);
        }

        function returnToStation() {
            const rb = activeRobot();
            if (rb.isMoving) return log(`⚠️ [${rb.name}] đang di chuyển!`);
            if (rb.row === rb.station.r && rb.col === rb.station.c) return log(`🏠 [${rb.tag}] đang ở sẵn tại trạm.`);
            const path = findPathBFS(rb.row, rb.col, rb.station.r, rb.station.c, null);
            log(`🏠 [${rb.tag}] Về trạm (${rb.station.r},${rb.station.c}): <b>${path.length} bước</b>.`);
            followRobot(rb);
            rb.isMoving = true;
            animatePath(rb, path, () => {
                rb.isMoving = false; rb.pathCells = [];
                log(`✅ [${rb.tag}] Đã về tới trạm (${rb.station.r},${rb.station.c}).`);
                renderMap();
            });
        }

        function updateDashboard() {
            ROBOTS.forEach(r => $(`tabInfo${r.id}`).innerText = `${r.currentWeight.toFixed(1)}/30kg • ${r.isMoving ? "Đang chạy" : "Rảnh"}`);
            const rb = activeRobot(), wPct = Math.min(100, Math.round((rb.currentWeight / rb.maxWeight) * 100));
            const iPct = Math.min(100, Math.round((rb.cart.length / rb.maxDistinctItems) * 100));
            $("currentWeight").innerText = `${rb.currentWeight.toFixed(1)} / ${rb.maxWeight.toFixed(1)} kg`;
            $("currentItemCount").innerText = `${rb.cart.length} / ${rb.maxDistinctItems} loại (${r1(rb.cart.reduce((s, c) => s + c.qty, 0))} đv)`;
            $("weightProgress").style.width = `${wPct}%`;
            $("weightProgress").style.backgroundColor = wPct > 85 ? "#dc2626" : wPct > 60 ? "#ea580c" : "#16a34a";
            $("itemProgress").style.width = `${iPct}%`;
            $("cartDistinctCount").innerText = rb.cart.length;
            $("cartItems").innerHTML = rb.cart.length
                ? rb.cart.map(c => `<span class="cart-item-pill">${c.img ? `<img class="mini-img" src="${c.img}" alt="">` : ""}<b>${c.qty}${c.unit} ${c.name}</b> (${c.weight}kg)</span>`).join("")
                : "Trống";
            $("totalCost").innerText = rb.totalCost.toLocaleString('vi-VN') + " đ";
        }

        window.addEventListener("DOMContentLoaded", () => {
            initGrid();
            document.querySelectorAll(".robot-tab").forEach(b => b.onclick = () => selectRobot(Number(b.dataset.id)));
            $("btnAddStockItem").onclick = () => updateStock(false);
            $("btnSetStockItem").onclick = () => updateStock(true);
            $("selectTrigger").onclick = e => { e.stopPropagation(); $("customProductSelect").classList.toggle("open"); };
            document.addEventListener("click", e => { if (!$("customProductSelect").contains(e.target)) $("customProductSelect").classList.remove("open"); });
            $("searchInput").oninput = e => {
                const kw = e.target.value.toLowerCase().trim();
                const p = kw ? INVENTORY.find(x => x.name.toLowerCase().includes(kw)) : null;
                $("productSelect").value = p ? p.id : "";
                updateTriggerUI(p);
            };
            $("btnAddQueue").onclick = addToQueue;
            $("btnPickNow").onclick = handleSearch;
            $("btnStartBatch").onclick = startBatchPickup;
            $("btnClearQueue").onclick = () => { const rb = activeRobot(); if (!rb.isMoving) { rb.queue = []; renderQueue(); renderMap(); } };
            $("btnCheckout").onclick = checkout;
            $("btnGoStation").onclick = returnToStation;
            $("btnSetStation").onclick = () => updateStation(parseInt($("stationRow").value, 10), parseInt($("stationCol").value, 10));
            $("btnPickStation").onclick = () => {
                const rb = activeRobot();
                if (rb.isMoving) return log(`⚠️ Đợi [${rb.name}] di chuyển xong!`);
                isPickingStation = !isPickingStation;
                $("btnPickStation").classList.toggle("active", isPickingStation);
                $("btnPickStation").innerText = isPickingStation ? "🎯 Nhấp ô trống trên bản đồ..." : "🖱️ Chọn trên bản đồ";
                if (isPickingStation) { $("mapSection").scrollIntoView({ behavior: "smooth", block: "center" }); log(`🖱️ Nhấp vào ô lối đi trống để đặt trạm cho ${rb.name}.`); }
            };
            $("btnReset").onclick = () => $("resetModal").classList.add("active");
            $("btnCancelReset").onclick = () => $("resetModal").classList.remove("active");
            $("btnConfirmReset").onclick = () => {
                INVENTORY.forEach(p => p.stock = p.initStock);
                ROBOTS.forEach(rb => {
                    clearTimeout(rb.timer);
                    Object.assign(rb, { station: { r: 0, c: rb.initCol }, row: 0, col: rb.initCol, currentWeight: 0, totalCost: 0, totalSteps: 0, lastStepText: "0 bước (Tổng: 0)", cart: [], queue: [], pathCells: [], isMoving: false, isPicking: false, pickingText: "", timer: null });
                });
                isPickingStation = false;
                $("btnPickStation").classList.remove("active");
                $("btnPickStation").innerText = "🖱️ Chọn trên bản đồ";
                $("resetModal").classList.remove("active");
                populateOptions();
                selectRobot(1);
                log("🔄 Đã khôi phục kho hàng và 3 Robot về trạng thái ban đầu.");
            };
        });

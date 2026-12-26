// =========================================================================
// JAVASCRIPT (ES6+): LÕI MÔ HÌNH KHO 20×21, THUẬT TOÁN ĐỒ THỊ & ROBOT
// 1. Mô hình không gian lưới tọa độ có trọng số (WarehouseGrid)
// 2. Bộ 3 thuật toán tìm đường trên đồ thị: BFS, Dijkstra, A* (Pathfinding)
// 3. Mô hình 3 Robot tự hành, 5 ràng buộc an toàn & gom lô (RobotAgent)
// =========================================================================
// =========================================================================
// ĐỐI TƯỢNG NGHIÊN CỨU 1: MÔ HÌNH KHÔNG GIAN KHO HÀNG DẠNG LƯỚI TỌA ĐỘ 20×21
// - Đồ thị lưới có trọng số G = (V, E, w) với w ∈ {1, 4} và rào chắn cứng
// - Danh mục 6 dãy kệ (36 mặt hàng thực tế) & hàm dựng trạng thái 420 ô lưới
// =========================================================================

const ROWS = 20;
const COLS = 21;
const SLOW_WEIGHT = 4;
const DEFAULT_EXPORT = { r: 19, c: 20 };
const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const r1 = n => Math.round(n * 10) / 10;

// Dữ liệu 36 sản phẩm trên 6 dãy kệ (Nước uống tính theo thùng, tồn kho kho bãi lớn)
const SHELF_DATA = [
    ["Kệ 1: Rau củ", 2, "#86efac", [
        ["rc1", "Cà rốt", 1.0, 15000, 200, "kg", "carot.jpg"],
        ["rc2", "Khoai tây", 1.0, 20000, 180, "kg", "khoaitay.jpg"],
        ["rc3", "Khoai lang", 1.0, 18000, 160, "kg", "khoailang.jpg"],
        ["rc4", "Cải ngọt", 1.0, 12000, 150, "kg", "caingot.jpg"],
        ["rc5", "Bắp cải", 1.0, 25000, 120, "kg", "bapcai.jpg"],
        ["rc6", "Củ hành", 1.0, 10000, 250, "kg", "hanhtay.jpg"]
    ]],
    ["Kệ 2: Đồ gia dụng", 5, "#fca5a5", [
        ["gd1", "Nồi cơm điện", 3.0, 500000, 80, "cái", "noicom.jpg"],
        ["gd2", "Máy sấy tóc", 0.8, 200000, 100, "cái", "mayxoaytoc.jpg"],
        ["gd3", "Máy xay sinh tố", 2.5, 450000, 60, "cái", "mayxoaysinhto.jpg"],
        ["gd4", "Quạt máy", 4.0, 350000, 70, "cái", "mayquat.jpg"],
        ["gd5", "Bình đun nước", 1.5, 150000, 120, "cái", "binhdun.jpg"],
        ["gd6", "Chảo chống dính", 1.2, 180000, 140, "cái", "chao.jpg"]
    ]],
    ["Kệ 3: Đồ ăn vặt", 8, "#fcd34d", [
        ["av1", "Bim bim", 0.2, 10000, 400, "gói", "bimbim.jpg"],
        ["av2", "Khô bò", 0.5, 45000, 220, "gói", "khobo.jpg"],
        ["av3", "Mực rim me", 0.3, 35000, 200, "hộp", "mucrim.jpg"],
        ["av4", "Đậu rang", 0.3, 15000, 320, "gói", "daurang.jpg"],
        ["av5", "Trái cây sấy", 0.4, 25000, 260, "gói", "traicayxay.jpg"],
        ["av6", "Bánh gạo", 0.2, 15000, 360, "gói", "banhgao.jpg"]
    ]],
    ["Kệ 4: Nước uống", 11, "#93c5fd", [
        ["nu1", "Coca", 8.5, 210000, 200, "thùng", "coca.jpg"],
        ["nu2", "Pepsi", 8.5, 205000, 200, "thùng", "pepsi.jpg"],
        ["nu3", "Nước suối", 12.0, 105000, 350, "thùng", "nuocsuoi.jpg"],
        ["nu4", "Trà Không độ", 11.5, 230000, 180, "thùng", "0do.jpg"],
        ["nu5", "Monster", 9.0, 580000, 150, "thùng", "monster.jpg"],
        ["nu6", "Revive", 12.5, 240000, 160, "thùng", "revive.jpg"]
    ]],
    ["Kệ 5: Quần áo", 14, "#d8b4fe", [
        ["qa1", "Áo sơ mi", 0.3, 150000, 120, "cái", "aosomi.jpg"],
        ["qa2", "Áo thun", 0.2, 100000, 200, "cái", "aothun.jpg"],
        ["qa3", "Quần short", 0.3, 120000, 180, "cái", "quanshort.jpg"],
        ["qa4", "Quần jean", 0.7, 250000, 140, "cái", "quanjean.jpg"],
        ["qa5", "Áo khoác", 0.8, 300000, 90, "cái", "aokhoac.jpg"],
        ["qa6", "Quần tây", 0.5, 200000, 120, "cái", "quantay.jpg"]
    ]],
    ["Kệ 6: Đông lạnh & Hải sản", 17, "#67e8f9", [
        ["dl1", "Thịt bò", 1.0, 120000, 120, "kg", "thitbo.jpg"],
        ["dl2", "Thịt lợn", 1.0, 80000, 160, "kg", "thitheo.jpg"],
        ["dl3", "Thịt gà", 1.0, 90000, 150, "kg", "thitga.jpg"],
        ["dl4", "Cá ngừ", 1.0, 110000, 100, "kg", "cangu.jpg"],
        ["dl5", "Tôm", 1.0, 150000, 200, "kg", "tom.jpg"],
        ["dl6", "Cua", 1.0, 200000, 80, "kg", "cua.jpg"]
    ]]
];

const INITIAL_INVENTORY = SHELF_DATA.flatMap(([shelf, col, color, items]) =>
    items.map(([id, name, weight, price, stock, unit, img], i) => ({
        id, shelf, name, weight, price, stock, initStock: stock, unit,
        row: (i + 1) * 3, col, color, img: `src/assets/images/${img}`
    }))
);

const cellCost = (r, c, slowCells) => (slowCells.has(`${r}-${c}`) ? SLOW_WEIGHT : 1);
const calcPathCost = (path, slowCells) => path.reduce((sum, s) => sum + cellCost(s.r, s.c, slowCells), 0);

function isValidCell(nr, nc, targetId, mapCtx) {
    const { exportPos, blockedCells, inventory } = mapCtx;
    const inBounds = (nr >= 0 && nr < ROWS && nc >= 0 && nc < 20) || (nr === exportPos.r && nc === exportPos.c);
    return inBounds
        && !blockedCells.has(`${nr}-${nc}`)
        && !inventory.some(p => p.row === nr && p.col === nc && p.id !== targetId);
}

function createPresetSlowKeys(inventory, robots) {
    const keys = [];
    for (let r = 0; r <= 7; r++) {
        for (let c = 3; c <= 9; c++) {
            const onShelf = inventory.some(p => p.row === r && p.col === c);
            const onStation = robots.some(rb => rb.station.r === r && rb.station.c === c);
            if (!onShelf && !onStation) keys.push(`${r}-${c}`);
        }
    }
    return keys;
}

function createRandomObstacles(inventory, robots, exportPos) {
    const forbidden = new Set();
    inventory.forEach(p => forbidden.add(`${p.row}-${p.col}`));
    robots.forEach(rb => {
        forbidden.add(`${rb.station.r}-${rb.station.c}`);
        forbidden.add(`${rb.row}-${rb.col}`);
    });
    forbidden.add(`${exportPos.r}-${exportPos.c}`);
    // Giữ thoáng 1 ô lối vào sát cổng xuất kho & sát cụm trạm để tránh bịt kín hoàn toàn
    DIRS.forEach(([dr, dc]) => {
        forbidden.add(`${exportPos.r + dr}-${exportPos.c + dc}`);
        robots.forEach(rb => forbidden.add(`${rb.station.r + dr}-${rb.station.c + dc}`));
    });

    const freeKeys = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < 20; c++) {
            const k = `${r}-${c}`;
            if (!forbidden.has(k)) freeKeys.push(k);
        }
    }
    // Xáo trộn Fisher-Yates
    for (let i = freeKeys.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [freeKeys[i], freeKeys[j]] = [freeKeys[j], freeKeys[i]];
    }

    const wallCount = 24;
    const slowCount = 28;
    const wallKeys = freeKeys.slice(0, wallCount);
    const slowKeys = freeKeys.slice(wallCount, wallCount + slowCount);
    return { wallKeys, slowKeys };
}

function buildGridCells({ inventory, robots, exportPos, slowCells, blockedCells, activeRobot, activeRobotId, showExplored, isPickingExport, formatVnd }) {
    const itemByKey = new Map(inventory.map(it => [`${it.row}-${it.col}`, it]));
    const stationByKey = new Map(robots.map(rb => [`${rb.station.r}-${rb.station.c}`, rb]));
    const queuedIds = new Set(robots.flatMap(rb => rb.queue.map(q => q.productId)));
    const pSets = robots.map(rb => new Set(rb.pathCells));
    const exploredSet = showExplored ? new Set(activeRobot.exploredCells) : new Set();

    const robotsByKey = new Map();
    robots.forEach(rb => {
        const k = `${rb.row}-${rb.col}`;
        if (!robotsByKey.has(k)) robotsByKey.set(k, []);
        robotsByKey.get(k).push(rb);
    });

    const cells = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const key = `${r}-${c}`, cellId = `cell-${key}`;
            const isExport = r === exportPos.r && c === exportPos.c;
            const isOutside = c === 20 && !isExport;
            const stRb = stationByKey.get(key) || null;
            const item = itemByKey.get(key) || null;
            const robotsHere = robotsByKey.get(key) || [];

            const classes = [];
            if (stRb) classes.push("start");
            else if (isExport) classes.push("export-gate");
            else if (isOutside) classes.push(isPickingExport ? "outside-pickable" : "outside");

            if (blockedCells.has(key)) classes.push("wall-cell");
            else if (slowCells.has(key)) classes.push("slow-zone");
            if (exploredSet.has(cellId)) classes.push("explored");

            if (pSets[0].has(cellId)) classes.push("path-1");
            else if (pSets[1].has(cellId)) classes.push("path-2");
            else if (pSets[2].has(cellId)) classes.push("path-3");

            if (item) {
                classes.push("shelf-cell");
                if (queuedIds.has(item.id)) classes.push("target-queue");
            }
            if (robotsHere.some(rb => rb.isPicking)) classes.push("robot-picking-cell");
            else if (robotsHere.some(rb => rb.id === activeRobotId)) classes.push("robot-active-cell");
            if (robotsHere.some(rb => rb.speechText || rb.askMore)) classes.push("has-speech");
            if (robotsHere.some(rb => rb.askMore)) classes.push("has-ask");

            const tooltip = item
                ? `${item.name}\n⚖️ ${item.weight}kg/${item.unit}\n💰 ${formatVnd(item.price)}đ/${item.unit}\n🏪 Tồn: ${item.stock}${item.unit}`
                : "";

            cells.push({
                r, c, key, isExport, isOutside, item, robotsHere, classes, tooltip,
                stationLabel: stRb ? `TRẠM ${stRb.id}` : null
            });
        }
    }
    return cells;
}

window.WarehouseGrid = {
    ROWS, COLS, SLOW_WEIGHT, DEFAULT_EXPORT, DIRS, r1,
    SHELF_DATA, INITIAL_INVENTORY,
    cellCost, calcPathCost, isValidCell, createPresetSlowKeys, createRandomObstacles, buildGridCells
};

// =========================================================================
// ĐỐI TƯỢNG NGHIÊN CỨU 2: CÁC THUẬT TOÁN TÌM ĐƯỜNG TRÊN ĐỒ THỊ
// - BFS (Tìm kiếm theo chiều rộng — hàng đợi FIFO)
// - Dijkstra (Tìm đường chi phí nhỏ nhất trên đồ thị có trọng số w ∈ {1, 4})
// - A* (Tìm kiếm định hướng với Heuristic Manhattan h = |r - gr| + |c - gc|)
// =========================================================================

(() => {
    const { DIRS, cellCost, calcPathCost, isValidCell } = window.WarehouseGrid;

    const ALGO_NAMES = { bfs: "BFS", dijkstra: "Dijkstra", astar: "A*" };
    const ALGO_OPTIONS = [
        { key: "bfs", icon: "🔵", label: "BFS", sub: "Ít bước ô nhất", fullTitle: "<b>BFS</b> (Theo chiều rộng)" },
        { key: "dijkstra", icon: "🟣", label: "Dijkstra", sub: "Tối ưu chi phí w", fullTitle: "<b>Dijkstra</b>" },
        { key: "astar", icon: "🟢", label: "A*", sub: "Định hướng nhanh", fullTitle: "<b>A*</b>" }
    ];

    function reconstructPath(prev, startKey, goalKey) {
        const path = [];
        for (let cur = goalKey; cur && cur !== startKey; cur = prev.get(cur)) {
            const [r, c] = cur.split("-").map(Number);
            path.push({ r, c });
        }
        return path.reverse();
    }

    function findPathBFS(sr, sc, gr, gc, targetId, mapCtx) {
        const startKey = `${sr}-${sc}`, goalKey = `${gr}-${gc}`;
        if (startKey === goalKey) return { path: [], explored: [], steps: 0, cost: 0 };
        const queue = [{ r: sr, c: sc }], visited = new Set([startKey]), prev = new Map(), explored = [];
        while (queue.length) {
            const { r, c } = queue.shift(), curKey = `${r}-${c}`;
            explored.push(`cell-${curKey}`);
            if (curKey === goalKey) {
                const path = reconstructPath(prev, startKey, goalKey);
                return { path, explored, steps: path.length, cost: calcPathCost(path, mapCtx.slowCells) };
            }
            for (const [dr, dc] of DIRS) {
                const nr = r + dr, nc = c + dc, nKey = `${nr}-${nc}`;
                if (isValidCell(nr, nc, targetId, mapCtx) && !visited.has(nKey)) {
                    visited.add(nKey);
                    prev.set(nKey, curKey);
                    queue.push({ r: nr, c: nc });
                }
            }
        }
        return { path: [], explored, steps: 0, cost: 0 };
    }

    // Lõi tìm đường có trọng số: useHeuristic = false -> Dijkstra, true -> A* (Manhattan)
    function findWeightedPath(sr, sc, gr, gc, targetId, useHeuristic, mapCtx) {
        const startKey = `${sr}-${sc}`, goalKey = `${gr}-${gc}`;
        if (startKey === goalKey) return { path: [], explored: [], steps: 0, cost: 0 };
        const h = (r, c) => (useHeuristic ? Math.abs(r - gr) + Math.abs(c - gc) : 0);
        const gScore = new Map([[startKey, 0]]), prev = new Map(), closed = new Set(), explored = [];
        const open = [{ r: sr, c: sc, key: startKey, g: 0, h: h(sr, sc), f: h(sr, sc) }];
        while (open.length) {
            open.sort((a, b) => (a.f - b.f) || (a.h - b.h));
            const cur = open.shift();
            if (closed.has(cur.key)) continue;
            closed.add(cur.key);
            explored.push(`cell-${cur.key}`);
            if (cur.key === goalKey) {
                const path = reconstructPath(prev, startKey, goalKey);
                return { path, explored, steps: path.length, cost: cur.g };
            }
            for (const [dr, dc] of DIRS) {
                const nr = cur.r + dr, nc = cur.c + dc, nKey = `${nr}-${nc}`;
                if (!isValidCell(nr, nc, targetId, mapCtx) || closed.has(nKey)) continue;
                const newG = cur.g + cellCost(nr, nc, mapCtx.slowCells);
                if (newG < (gScore.get(nKey) ?? Infinity)) {
                    gScore.set(nKey, newG);
                    prev.set(nKey, cur.key);
                    const hn = h(nr, nc);
                    open.push({ r: nr, c: nc, key: nKey, g: newG, h: hn, f: newG + hn });
                }
            }
        }
        return { path: [], explored, steps: 0, cost: 0 };
    }

    const findPathDijkstra = (sr, sc, gr, gc, id, mapCtx) => findWeightedPath(sr, sc, gr, gc, id, false, mapCtx);
    const findPathAStar = (sr, sc, gr, gc, id, mapCtx) => findWeightedPath(sr, sc, gr, gc, id, true, mapCtx);

    const runPathfinder = (sr, sc, gr, gc, id, algo, mapCtx) =>
        algo === "dijkstra" ? findPathDijkstra(sr, sc, gr, gc, id, mapCtx)
            : algo === "astar" ? findPathAStar(sr, sc, gr, gc, id, mapCtx)
                : findPathBFS(sr, sc, gr, gc, id, mapCtx);

    const measureAlgo = fn => {
        const RUNS = 100;
        const t0 = performance.now();
        let res = null;
        for (let i = 0; i < RUNS; i++) res = fn();
        const elapsed = (performance.now() - t0) / RUNS;
        return { ...res, timeMs: elapsed };
    };

    const comparePaths = (sr, sc, gr, gc, id, mapCtx) => ({
        bfs: measureAlgo(() => findPathBFS(sr, sc, gr, gc, id, mapCtx)),
        dijkstra: measureAlgo(() => findPathDijkstra(sr, sc, gr, gc, id, mapCtx)),
        astar: measureAlgo(() => findPathAStar(sr, sc, gr, gc, id, mapCtx))
    });

    window.Pathfinding = {
        ALGO_NAMES, ALGO_OPTIONS,
        reconstructPath, findPathBFS, findWeightedPath,
        findPathDijkstra, findPathAStar, runPathfinder, comparePaths
    };
})();

// =========================================================================
// ĐỐI TƯỢNG NGHIÊN CỨU 3: ROBOT KHO HÀNG TỰ VẬN HÀNH (R1, R2, R3)
// - Mô hình thuộc tính Robot (trạm đỗ, tải trọng 30kg, 15 loại SP, thuật toán riêng)
// - Kiểm soát 5 ràng buộc an toàn (gồm khóa tồn kho liên Robot queue + inTransit)
// - Quy hoạch lộ trình gom lô nhiều mặt hàng (Batch Picking)
// =========================================================================

(() => {
    const { r1 } = window.WarehouseGrid;
    const { runPathfinder } = window.Pathfinding;

    const MULTI_DISPATCH_SAMPLES = [["rc1", "gd2"], ["av2", "nu3"], ["qa2", "dl5"]];

    const makeRobot = (id, col, color, defaultAlgo) => ({
        id, name: `Robot ${id}`, tag: `R${id}`, color, initCol: col, initAlgo: defaultAlgo, algo: defaultAlgo,
        station: { r: 0, c: col }, row: 0, col, maxWeight: 30.0, maxDistinctItems: 15, stepDelayMs: 350,
        currentWeight: 0, totalCost: 0, totalSteps: 0, lastStepText: "0 bước (Tổng: 0)",
        cart: [], queue: [], inTransit: [], pathCells: [], exploredCells: [],
        isMoving: false, isPicking: false, pickingText: "", timer: null,
        taskPhase: "idle", taskLabel: "Sẵn sàng tại trạm", taskProgress: 0, taskDetail: "Chờ nhận lệnh lấy hàng",
        speechText: "", speechImg: "", speechType: "", speechTimer: null, askMore: false, fullLimit: ""
    });

    const createDefaultRobots = () => [
        makeRobot(1, 0, "#2563eb", "bfs"),
        makeRobot(2, 1, "#9333ea", "dijkstra"),
        makeRobot(3, 2, "#ea580c", "astar")
    ];

    function resetRobotState(rb) {
        clearTimeout(rb.timer);
        clearTimeout(rb.speechTimer);
        Object.assign(rb, {
            station: { r: 0, c: rb.initCol }, row: 0, col: rb.initCol, algo: rb.initAlgo,
            currentWeight: 0, totalCost: 0, totalSteps: 0, lastStepText: "0 bước (Tổng: 0)",
            cart: [], queue: [], inTransit: [], pathCells: [], exploredCells: [],
            isMoving: false, isPicking: false, pickingText: "", timer: null,
            taskPhase: "idle", taskLabel: "Sẵn sàng tại trạm", taskProgress: 0, taskDetail: "Chờ nhận lệnh lấy hàng",
            speechText: "", speechImg: "", speechType: "", speechTimer: null, askMore: false, fullLimit: ""
        });
    }

    const robotTagPos = idx => (
        idx === 0 ? { top: "1px", left: "1px" }
            : idx === 1 ? { top: "1px", right: "1px", left: "auto" }
                : { bottom: "1px", left: "1px", top: "auto" }
    );

    function validateAddItem(rb, p, qty, robots, inventory) {
        if (!p || isNaN(qty) || qty <= 0) {
            return {
                ok: false, reason: "invalid",
                message: "❌ Vui lòng chọn sản phẩm và nhập số lượng > 0!",
                speech: "Hãy chọn sản phẩm và nhập số lượng lớn hơn 0 nhé!"
            };
        }
        if (p.unit !== "kg" && !Number.isInteger(qty)) {
            return {
                ok: false, reason: "integer",
                message: `⚠️ [${p.name}] tính theo "${p.unit}", vui lòng nhập số nguyên!`,
                speech: `${p.name} tính theo ${p.unit}, hãy nhập số nguyên nhé!`
            };
        }
        const reserved = robots.reduce((s, r) =>
            s + r.queue.filter(q => q.productId === p.id).reduce((a, q) => a + q.qty, 0)
            + r.inTransit.filter(t => t.productId === p.id).reduce((a, t) => a + t.qty, 0), 0);
        const avail = r1(p.stock - reserved);
        if (qty > avail) {
            return {
                ok: false, reason: "stock",
                message: `⚠️ Kho chỉ còn khả dụng ${avail} ${p.unit} [${p.name}]!`,
                speech: avail <= 0
                    ? `Kệ ${p.name} đã hết số lượng khả dụng rồi!`
                    : `Kệ ${p.name} chỉ còn ${avail} ${p.unit}, không đủ số lượng!`
            };
        }
        const distinct = new Set([...rb.cart.map(c => c.id), ...rb.queue.map(q => q.productId)]);
        if (!distinct.has(p.id) && distinct.size >= rb.maxDistinctItems) {
            return {
                ok: false, reason: "items",
                message: `🚨 [${rb.name}] đã đạt giới hạn tối đa ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại SP!`,
                speech: `Tôi đã đầy tối đa ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại sản phẩm rồi, hãy xuất kho hoặc chọn Robot khác!`
            };
        }
        const resW = rb.queue.reduce((s, q) => s + (inventory.find(x => x.id === q.productId)?.weight || 0) * q.qty, 0);
        const usedW = r1(rb.currentWeight + resW);
        const remainW = Math.max(0, r1(rb.maxWeight - usedW));
        const newW = r1(usedW + p.weight * qty);
        if (newW > rb.maxWeight) {
            return {
                ok: false, reason: "weight",
                message: `🚨 [${rb.name}] quá tải (${newW}kg / ${rb.maxWeight}kg)! Hãy chọn Robot khác.`,
                speech: remainW <= 0
                    ? `Tôi đã đầy tải trọng ${rb.maxWeight.toFixed(0)}/${rb.maxWeight.toFixed(0)}kg rồi, không thể chở thêm!`
                    : `Quá tải trọng rồi! Tôi chỉ chở thêm được tối đa ${remainW}kg nữa thôi!`
            };
        }
        return { ok: true };
    }

    function buildStopsForRobot(rb, algoToUse, inventory, mapCtx) {
        const rem = rb.queue
            .map(q => ({ product: inventory.find(p => p.id === q.productId), qty: q.qty }))
            .filter(x => x.product);
        let sr = rb.row, sc = rb.col;
        const stops = [];
        while (rem.length) {
            let bestI = 0, bestRes = null;
            rem.forEach((c, i) => {
                const res = runPathfinder(sr, sc, c.product.row, c.product.col, c.product.id, algoToUse, mapCtx);
                const metric = algoToUse === "bfs" ? res.steps : res.cost;
                const bestMetric = bestRes ? (algoToUse === "bfs" ? bestRes.steps : bestRes.cost) : Infinity;
                if (!bestRes || metric < bestMetric) { bestRes = res; bestI = i; }
            });
            const chosen = rem.splice(bestI, 1)[0];
            stops.push({ ...chosen, path: bestRes.path, explored: bestRes.explored });
            sr = chosen.product.row;
            sc = chosen.product.col;
        }
        return stops;
    }

    window.RobotAgent = {
        MULTI_DISPATCH_SAMPLES,
        makeRobot, createDefaultRobots, resetRobotState,
        robotTagPos, validateAddItem, buildStopsForRobot
    };
})();

// =========================================================================
// 4. CHATBOT TRỢ LÝ KHO HÀNG THÔNG MINH (ĐỌC DỮ LIỆU TRỰC TIẾP TỪ KHO)
// =========================================================================
(() => {
    const normalize = s => (s || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .trim();

    const QUICK_QUESTIONS = [
        "So sánh BFS, Dijkstra và A*?",
        "Trạng thái 3 Robot hiện tại?",
        "Kiểm tra tồn kho Coca",
        "Sàn chậm w=4 hoạt động sao?",
        "Cách đổi Cổng xuất kho?",
        "Thông tin SV & GVHD"
    ];

    const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const hasWord = (text, phrase) => new RegExp(`(?:^|[^a-z0-9*])${escapeRegExp(phrase)}(?:$|[^a-z0-9*])`, "i").test(text);

    // Các từ dễ trùng tiếng Việt thông thường khi bỏ dấu (VD: "của" -> "cua", "chào" -> "chao", "vận hành" -> "hanh", "không" -> "khong")
    const ACCENT_GUARD_PRODUCTS = {
        cua: /(?:^|[^\p{L}\p{N}])cua(?:$|[^\p{L}\p{N}])/iu,
        tom: /(?:^|[^\p{L}\p{N}])t[oô]m(?:$|[^\p{L}\p{N}])/iu
    };

    const PRODUCT_STOPWORDS = new Set([
        "kho", "gia", "ton", "hang", "san", "pham", "kiem", "tra", "tim", "bao", "nhieu", "may",
        "loai", "thung", "cai", "goi", "hop", "robot", "cua", "khong", "do", "hanh", "dien",
        "toc", "tay", "chao", "dau", "nuoc", "thit", "ca", "ao", "quan", "cu", "bo", "ga", "me",
        "chong", "dinh", "ngot", "lanh", "nong", "cong", "thuc", "toan", "thuat", "thuc"
    ]);

    function findMatchingProducts(rawText, q, inventory) {
        const rawLower = (rawText || "").toLowerCase();
        return inventory.filter(p => {
            const pNorm = normalize(p.name);
            // Bảo vệ riêng cho tên ngắn dễ nhầm từ tiếng Việt có dấu ("của" != "cua", "tóm" != "tôm")
            if (ACCENT_GUARD_PRODUCTS[pNorm]) {
                return ACCENT_GUARD_PRODUCTS[pNorm].test(rawLower);
            }
            // Khớp nguyên cụm tên sản phẩm theo ranh giới từ
            if (hasWord(q, pNorm)) return true;

            // Khớp cụm 2 từ liên tiếp trong tên sản phẩm (VD: "noi com", "may say", "tra khong", "khoai tay")
            const pWords = pNorm.split(/\s+/).filter(Boolean);
            if (pWords.length >= 2) {
                for (let i = 0; i < pWords.length - 1; i++) {
                    const bigram = `${pWords[i]} ${pWords[i + 1]}`;
                    if (hasWord(q, bigram)) return true;
                }
            }

            // Khớp 1 từ đặc trưng không nằm trong danh sách stopword (VD: "coca", "pepsi", "monster", "revive", "khoai", "quat", "short", "jean", "suoi", "bim")
            const qWords = q.split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !PRODUCT_STOPWORDS.has(w));
            return qWords.some(w => pWords.includes(w));
        });
    }

    function getReply(rawText, ctx) {
        const q = normalize(rawText);
        const { inventory, robots, slowCells, blockedCells, exportPos, compareStats, algoNames, formatVnd } = ctx;

        if (!q) return "Bạn hãy nhập câu hỏi về kho hàng, sản phẩm, thuật toán hoặc cách sử dụng nhé!";

        // 1. Chào hỏi
        if (/^(chao|hi|hello|alo|xin chao)\b/.test(q)) {
            return "Xin chào! 👋 Mình là <b>Trợ lý Kho Robot</b>. Bạn có thể hỏi mình về <b>công thức & so sánh BFS/Dijkstra/A*</b>, <b>tồn kho/giá sản phẩm</b> (VD: <i>Coca, Tôm, Nồi cơm</i>), <b>trạng thái 3 Robot</b> hoặc <b>hướng dẫn sử dụng</b>!";
        }

        // 2. Công thức & So sánh 3 thuật toán BFS / Dijkstra / A* (ưu tiên trước tra cứu sản phẩm để tránh nhầm từ)
        const asksAlgo = /\bbfs\b|\bdijkstra\b|a\s*\*|\bastar\b|thuat toan|thuc toan|cong thuc|heuristic|manhattan|so sanh|f\(n\)|g\(n\)|h\(n\)/.test(q);
        if (asksAlgo) {
            const asksBfs = /\bbfs\b/.test(q);
            const asksDijk = /\bdijkstra\b/.test(q);
            const asksAstar = /a\s*\*|\bastar\b|heuristic|manhattan|f\(n\)|h\(n\)/.test(q);
            const asksAll = /\b(3|ba|ca 3|tat ca)\b|so sanh/.test(q) || ((asksBfs + asksDijk + asksAstar) !== 1);

            if (!asksAll && asksAstar) {
                return `⭐ <b>Công thức & nguyên lý thuật toán A* (A-Star):</b><br>`
                    + `• <b>Hàm đánh giá:</b> <code>f(n) = g(n) + h(n)</code><br>`
                    + `• <b>g(n)</b>: Tổng chi phí thực tế từ điểm xuất phát đến ô <code>n</code> (sàn thường <code>w = 1</code>, sàn chậm <code>w = 4</code>).<br>`
                    + `• <b>h(n) = |r<sub>n</sub> − r<sub>đích</sub>| + |c<sub>n</sub> − c<sub>đích</sub>|</b> (khoảng cách <b>Manhattan</b> trên lưới 4 hướng).<br>`
                    + `• Vì mọi ô có <code>w ≥ 1</code> nên <code>h(n) ≤ h*(n)</code> (khả chấp), đảm bảo A* luôn tìm được <b>đường đi tối ưu chi phí như Dijkstra</b> nhưng giảm <b>73–89% số ô quét</b>!<br>`
                    + `📊 <i>Chặng đang xem (A*):</i> ${compareStats.astar.steps}, ${compareStats.astar.cost}, quét ${compareStats.astar.visited}, ${compareStats.astar.time}.`;
            }

            if (!asksAll && asksDijk) {
                return `⚖️ <b>Công thức & nguyên lý thuật toán Dijkstra:</b><br>`
                    + `• <b>Hàm cập nhật (Relaxation):</b> <code>g(v) = min(g(v), g(u) + w(v))</code><br>`
                    + `• Trong đó <code>g(u)</code> là chi phí ngắn nhất từ điểm đầu đến ô <code>u</code>; <code>w(v) ∈ {1, 4}</code> là trọng số đi vào ô lân cận <code>v</code>.<br>`
                    + `• Luôn chọn mở ô có <code>g(u)</code> nhỏ nhất trước (hàng đợi ưu tiên) nên tự động <b>vòng tránh vùng sàn chậm w=4</b> để đạt tổng chi phí tối ưu tuyệt đối.<br>`
                    + `📊 <i>Chặng đang xem (Dijkstra):</i> ${compareStats.dijkstra.steps}, ${compareStats.dijkstra.cost}, quét ${compareStats.dijkstra.visited}, ${compareStats.dijkstra.time}.`;
            }

            if (!asksAll && asksBfs) {
                return `🔵 <b>Công thức & nguyên lý thuật toán BFS (Tìm kiếm theo chiều rộng):</b><br>`
                    + `• <b>Công thức khoảng cách:</b> <code>d(v) = d(u) + 1</code> (mọi bước đi đều coi trọng số bằng <code>1</code>).<br>`
                    + `• Duyệt loang đều từng lớp bằng hàng đợi <b>FIFO (Queue)</b> → luôn tìm được lộ trình có <b>ít số ô nhất</b>.<br>`
                    + `• Nhược điểm: Bỏ qua trọng số sàn chậm <code>w = 4</code> nên dễ đi xuyên qua vùng chậm làm tăng tổng chi phí thực tế.<br>`
                    + `📊 <i>Chặng đang xem (BFS):</i> ${compareStats.bfs.steps}, ${compareStats.bfs.cost}, quét ${compareStats.bfs.visited}, ${compareStats.bfs.time}.`;
            }

            return `🧭 <b>Công thức & so sánh 3 thuật toán tìm đường:</b><br>`
                + `• <b>1. BFS:</b> <code>d(v) = d(u) + 1</code> (hàng đợi FIFO) — tìm đường <i>ít số ô nhất</i> nhưng bỏ qua sàn chậm <code>w=4</code>.<br>`
                + `• <b>2. Dijkstra:</b> <code>g(v) = min(g(v), g(u) + w(v))</code> với <code>w ∈ {1, 4}</code> — tự động vòng tránh sàn chậm để đạt <b>tổng chi phí tối ưu</b>.<br>`
                + `• <b>3. A*:</b> <code>f(n) = g(n) + h(n)</code> với <code>h(n) = |r<sub>n</sub> − r<sub>đích</sub>| + |c<sub>n</sub> − c<sub>đích</sub>|</code> (Manhattan) — tối ưu chi phí như Dijkstra nhưng giảm <b>73–89% số ô quét</b>!<br>`
                + `📊 <i>Chặng đang xem:</i> BFS (${compareStats.bfs.steps}, ${compareStats.bfs.cost}, quét ${compareStats.bfs.visited}, ${compareStats.bfs.time}) | Dijkstra (${compareStats.dijkstra.steps}, ${compareStats.dijkstra.cost}, quét ${compareStats.dijkstra.visited}, ${compareStats.dijkstra.time}) | A* (${compareStats.astar.steps}, ${compareStats.astar.cost}, quét ${compareStats.astar.visited}, ${compareStats.astar.time}).`;
        }

        // 3. Tra cứu sản phẩm trực tiếp trong kho (36 mặt hàng)
        const matchedItems = findMatchingProducts(rawText, q, inventory);
        if (matchedItems.length > 0 && (matchedItems.length <= 4 || /ton|gia|kho|tim|mua|xem|kiem tra|co bao nhieu/.test(q))) {
            const top = matchedItems.slice(0, 4).map(p =>
                `• <b>${p.name}</b> (${p.shelf} — ô <code>(${p.row},${p.col})</code>): <b>${formatVnd(p.price)}đ/${p.unit}</b> | ${p.weight}kg/${p.unit} | Tồn: <b>${p.stock} ${p.unit}</b>`
            ).join("<br>");
            return `📦 Kết quả tra cứu trực tiếp trong kho:<br>${top}`;
        }

        // 4. Sàn chậm w=4 & Rào chắn cứng
        if (/san cham|w=4|w = 4|rao chan|vat can|me cung|ngau nhien/.test(q)) {
            return `🚧 <b>Sàn chậm (w=4) & Rào chắn cứng:</b><br>`
                + `• Hiện bản đồ có <b>${slowCells.size} ô sàn chậm (w=4)</b> và <b>${blockedCells.size} ô rào chắn cứng</b>.<br>`
                + `• Trên ô <code>w=4</code>, Robot đi chậm 2,2× (770ms/ô). <b>BFS</b> vẫn đi xuyên qua, còn <b>Dijkstra & A*</b> tự tìm đường vòng tối ưu chi phí.<br>`
                + `• Rào chắn cứng chặn tuyệt đối cả 3 thuật toán. Bạn có thể bấm <b>Tạo vùng sàn chậm mẫu</b>, <b>Vật cản ngẫu nhiên</b> hoặc <b>Tự vẽ rào chắn</b> ở bảng thuật toán!`;
        }

        // 5. Cổng xuất kho & Trạm Robot
        if (/cong xuat|xuat kho|doi cong|doi tram|tram/.test(q)) {
            return `🚪 <b>Cách đổi Trạm Robot & Cổng xuất kho:</b><br>`
                + `• Cổng xuất hiện tại: <code>(${exportPos.r}, ${exportPos.c})</code>.<br>`
                + `• Tại khung bên phải, nhập tọa độ Hàng/Cột rồi bấm <b>Đổi trạm</b> / <b>Đổi cổng</b>, hoặc bấm <b>🖱️ Chọn trên bản đồ</b> rồi nhấp thẳng vào ô trống (riêng Cổng xuất chọn được cả cột 20 bên phải)!`;
        }

        // 6. Ràng buộc an toàn & khóa inTransit
        if (/rang buoc|intransit|am kho|toi da|30kg|15 loai/.test(q)) {
            return `🛡️ <b>5 ràng buộc an toàn của hệ thống:</b><br>`
                + `1. Số lượng > 0 và bắt buộc số nguyên với đơn vị khác <code>kg</code> (thùng, cái, gói, hộp).<br>`
                + `2. Tải trọng tối đa <b>≤ 30,0 kg / Robot</b>.<br>`
                + `3. Tối đa <b>15 chủng loại SP / Robot</b>.<br>`
                + `4. <b>Khóa giữ tồn kho liên Robot (<code>queue + inTransit</code>)</b>: chống xuất âm khi 2–3 Robot cùng lấy chung 1 mặt hàng.<br>`
                + `5. Chặn đặt trạm/cổng/vật cản đè lên kệ hàng.`;
        }

        // 7. Trạng thái 3 Robot thời gian thực
        if (/trang thai|robot|gio hang|tai trong|vi tri|toc do|tien trinh/.test(q) && !/doi tram|huong dan|cach/.test(q)) {
            const lines = robots.map(rb =>
                `• <b>${rb.name}</b> (${algoNames[rb.algo]}): ô <code>(${rb.row},${rb.col})</code> • ${rb.isMoving ? "🟢 Đang chạy" : "⚪ Rảnh"} • Tải: <b>${rb.currentWeight.toFixed(1)}/30kg</b> • Giỏ: ${rb.cart.length} loại (${formatVnd(rb.totalCost)}đ)`
            ).join("<br>");
            return `🤖 Trạng thái thời gian thực 3 Robot (Cổng xuất <code>(${exportPos.r},${exportPos.c})</code>):<br>${lines}`;
        }

        // 8. Giới thiệu & Công nghệ
        if (/gioi thieu|cong nghe|vue|bootstrap|html|css|javascript|responsive|mobile|tren dien thoai/.test(q)) {
            return `📘 <b>Kiến trúc sản phẩm:</b> Tách gọn 4 công nghệ cốt lõi theo đúng đề cương gồm <b>HTML5</b> (<code>index.html</code> + <code>src/html/</code>), <b>CSS3 thuần Responsive</b> (<code>src/css/style.css</code> dùng CSS Grid &amp; Flexbox, không phụ thuộc Bootstrap, tối ưu cả PC &amp; điện thoại), <b>JavaScript ES6+</b> (<code>src/js/javascript.js</code>) và <b>Vue 3 Composition API</b> (<code>src/js/vue.js</code>), chạy trực tiếp trên trình duyệt &amp; GitHub Pages không cần cài Node.js!`;
        }

        // 9. Thông tin SV, GVHD, Liên hệ
        if (/lien he|tac gia|sinh vien|svth|gvhd|thay|lam|hoai|truong|lop|mssv|gmail|email|sdt|dien thoai/.test(q)) {
            return `👨‍🎓 <b>Thông tin thực hiện đồ án:</b><br>`
                + `• Sinh viên: <b>Lê Hữu Hoài</b> — MSSV: <b>110124067</b> — Lớp: <b>DA24TTC</b><br>`
                + `• GVHD: <b>TS. Nguyễn Nhứt Lam</b><br>`
                + `• SĐT: <b>0394669074</b> • Email SV: <b>110124067@st.tvu.edu.vn</b><br>`
                + `• Email nhận góp ý: <b>hoaigiam123@gmail.com</b><br>`
                + `• Đơn vị: Khoa CNTT – Trường Kỹ thuật & Công nghệ, <b>Trường Đại học Trà Vinh</b>.<br>`
                + `• Bạn có thể mở tab <b>📞 Liên hệ</b> trên thanh điều hướng để gửi góp ý trực tiếp về Gmail!`;
        }

        // 10. Hướng dẫn sử dụng
        if (/huong dan|cach dung|su dung|lam sao|chay 3 robot|chay 2 robot/.test(q)) {
            return `📖 <b>Hướng dẫn nhanh:</b><br>`
                + `1. Chọn sản phẩm ở ô dropdown (hoặc nhấp thẳng lên kệ trên bản đồ) → bấm <b>⚡ Lấy ngay</b> hoặc <b>+ Thêm món</b>.<br>`
                + `2. Bấm <b>Cho 2 Robot đi lấy hàng</b> hoặc <b>Cho 3 Robot đi lấy hàng</b> để xem 3 Robot chạy song song.<br>`
                + `3. Mở tab <b>📖 Hướng dẫn sử dụng</b> ở thanh menu phía trên để xem chi tiết từng bước!`;
        }

        return `🤔 Mình chưa hiểu rõ câu hỏi <i>"${rawText}"</i>. Bạn thử bấm vào các nút gợi ý phía dưới hoặc hỏi <b>công thức BFS/Dijkstra/A*</b>, tên sản phẩm (VD: <b>Coca</b>, <b>Nước suối</b>, <b>Thịt bò</b>), <b>trạng thái 3 Robot</b> hay <b>liên hệ</b> nhé!`;
    }

    window.WarehouseChatbot = { QUICK_QUESTIONS, getReply };
})();

// =========================================================================
// ĐỐI TƯỢNG NGHIÊN CỨU 4: ỨNG DỤNG WEB PHẢN ỨNG VUE 3 (HTML/CSS/JS/VUE 3)
// - Kết nối 3 mô-đun: WarehouseGrid, Pathfinding, RobotAgent
// - Composition API (ref, reactive, computed), diễn hoạt đa Robot bất đồng bộ
// - Reusable Component <algo-compare-card> (Props & Emits)
// =========================================================================

(() => {
    const { createApp, ref, reactive, computed, nextTick, onMounted, onBeforeUnmount } = Vue;
    const {
        ROWS, COLS, SLOW_WEIGHT, DEFAULT_EXPORT, r1,
        INITIAL_INVENTORY, calcPathCost, createPresetSlowKeys, createRandomObstacles, buildGridCells
    } = window.WarehouseGrid;
    const { ALGO_NAMES, ALGO_OPTIONS, runPathfinder, comparePaths } = window.Pathfinding;
    const {
        MULTI_DISPATCH_SAMPLES, createDefaultRobots, resetRobotState,
        robotTagPos, validateAddItem, buildStopsForRobot
    } = window.RobotAgent;
    const { QUICK_QUESTIONS, getReply } = window.WarehouseChatbot;

    const app = createApp({
        setup() {
            // 0. ĐIỀU HƯỚNG 5 TRANG (TRANG CHỦ • MÔ PHỎNG • GIỚI THIỆU • HƯỚNG DẪN • LIÊN HỆ) & CHATBOT
            const activePage = ref("home");
            const homeBarTab = ref("order");
            const navPages = [
                { key: "home", icon: "🏠", label: "Trang chủ" },
                { key: "sim", icon: "🏭", label: "Mô phỏng kho" },
                { key: "about", icon: "📘", label: "Giới thiệu" },
                { key: "guide", icon: "📖", label: "Hướng dẫn sử dụng" },
                { key: "contact", icon: "📞", label: "Liên hệ" }
            ];
            const switchPage = key => {
                activePage.value = key;
                window.scrollTo({ top: 0, behavior: "smooth" });
            };

            const CONTACT_EMAIL = "hoaigiam123@gmail.com";
            const contactForm = reactive({ name: "", email: "", subject: "Góp ý về ứng dụng mô phỏng", message: "" });
            const contactFeedback = ref("");
            const contactStatusType = ref("success");
            const contactSending = ref(false);

            const buildGmailUrl = () => {
                const sub = `[Kho Robot 3D/2D] ${contactForm.subject || "Liên hệ đồ án"}`;
                const body = `Họ và tên: ${contactForm.name.trim() || "(Chưa nhập)"}\nEmail người gửi: ${contactForm.email.trim() || "(Chưa nhập)"}\nChủ đề: ${contactForm.subject}\n\nNội dung:\n${contactForm.message.trim()}`;
                return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
            };

            const openGmailDirect = () => {
                window.open(buildGmailUrl(), "_blank", "noopener");
            };

            async function submitContact() {
                const name = contactForm.name.trim();
                const email = contactForm.email.trim();
                const message = contactForm.message.trim();
                if (!name || !email || !message) {
                    contactStatusType.value = "warning";
                    contactFeedback.value = "⚠️ Vui lòng nhập đầy đủ <b>Họ tên</b>, <b>Email</b> và <b>Nội dung tin nhắn</b>!";
                    return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    contactStatusType.value = "warning";
                    contactFeedback.value = "⚠️ Địa chỉ Email người gửi chưa đúng định dạng!";
                    return;
                }

                // Nếu mở trực tiếp từ ổ đĩa (file://), FormSubmit yêu cầu chạy trên web (GitHub Pages / Live Server) -> mở ngay Gmail soạn sẵn
                if (location.protocol === "file:") {
                    contactStatusType.value = "warning";
                    contactFeedback.value = `📧 Bạn đang mở tệp trực tiếp từ máy (<code>file://</code>). Đang mở cửa sổ <b>Gmail</b> điền sẵn nội dung gửi tới <b>${CONTACT_EMAIL}</b> — khi đẩy lên <b>GitHub Pages</b> nút này sẽ gửi tự động ngay trên trang!`;
                    openGmailDirect();
                    return;
                }

                contactSending.value = true;
                contactFeedback.value = "";
                try {
                    const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Accept": "application/json" },
                        body: JSON.stringify({
                            name,
                            email,
                            _replyto: email,
                            _subject: `[Mô phỏng Robot Kho] ${contactForm.subject} — từ ${name}`,
                            _template: "table",
                            _captcha: "false",
                            "Chủ đề": contactForm.subject,
                            "Nội dung": message
                        })
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok && (data.success === "true" || data.success === true || !data.message?.toLowerCase().includes("error"))) {
                        contactStatusType.value = "success";
                        contactFeedback.value = `✅ Đã gửi tin nhắn thành công về <b>${CONTACT_EMAIL}</b>! Cảm ơn <b>${name}</b> đã góp ý.`;
                        contactForm.name = "";
                        contactForm.email = "";
                        contactForm.message = "";
                    } else {
                        throw new Error(data.message || "Không gửi được qua máy chủ FormSubmit");
                    }
                } catch {
                    contactStatusType.value = "warning";
                    contactFeedback.value = `⚠️ Không thể kết nối máy chủ gửi tự động lúc này. Bạn hãy bấm nút <b>📧 Mở Gmail soạn trực tiếp</b> bên dưới để gửi ngay về <b>${CONTACT_EMAIL}</b>!`;
                } finally {
                    contactSending.value = false;
                }
            }

            const chatOpen = ref(false);
            const chatInput = ref("");
            const chatBodyRef = ref(null);
            const chatQuickQuestions = QUICK_QUESTIONS;
            let chatSeq = 1;
            const chatMessages = ref([
                {
                    id: chatSeq++,
                    sender: "bot",
                    html: "Xin chào! 👋 Mình là <b>Trợ lý AI Kho Robot</b>. Bạn có thể hỏi trực tiếp <b>tồn kho / giá sản phẩm</b>, <b>trạng thái 3 Robot</b>, <b>so sánh BFS – Dijkstra – A*</b> hoặc bấm gợi ý bên dưới!"
                }
            ]);

            const scrollChatBottom = () => nextTick(() => {
                if (chatBodyRef.value) chatBodyRef.value.scrollTop = chatBodyRef.value.scrollHeight;
            });
            const toggleChat = () => {
                chatOpen.value = !chatOpen.value;
                if (chatOpen.value) scrollChatBottom();
            };

            // 1. TRẠNG THÁI VUE 3 REACTIVE
            const inventory = reactive(INITIAL_INVENTORY.map(p => ({ ...p })));
            const robots = reactive(createDefaultRobots());

            const activeRobotId = ref(1);
            const selectedProductId = ref("");
            const searchQuery = ref("");
            const dropdownFilter = ref("");
            const quantity = ref(1);
            const customStock = ref(50);
            const dropdownOpen = ref(false);
            const dropdownRef = ref(null);
            const dropdownSearchRef = ref(null);
            const orderPanelRef = ref(null);
            const algoPanelRef = ref(null);
            const orderHighlight = ref(false);
            const mapSectionRef = ref(null);

            const stationRowInput = ref(0);
            const stationColInput = ref(0);
            const exportPos = reactive({ ...DEFAULT_EXPORT });
            const exportRowInput = ref(DEFAULT_EXPORT.r);
            const exportColInput = ref(DEFAULT_EXPORT.c);
            const isPickingStation = ref(false);
            const isPickingExport = ref(false);
            const isPaintingSlow = ref(false);
            const isPaintingWall = ref(false);
            const showResetModal = ref(false);
            const showExplored = ref(true);
            const uiPanels = reactive({
                leftTab: "queue",
                rightTool: "",
                robotDetails: true,
                algoCompare: false,
                mapLegend: false
            });
            const toggleRightTool = key => {
                uiPanels.rightTool = uiPanels.rightTool === key ? "" : key;
            };
            const toggleDropdown = () => {
                dropdownOpen.value = !dropdownOpen.value;
                if (dropdownOpen.value) {
                    dropdownFilter.value = "";
                    nextTick(() => dropdownSearchRef.value?.focus());
                }
            };

            const slowCells = reactive(new Set());
            const blockedCells = reactive(new Set());
            let lastCompareTarget = null;

            const mapCtx = { exportPos, slowCells, blockedCells, inventory };

            let logSeq = 1;
            const logs = ref([{ id: logSeq++, html: "⚡ <b>Vue 3 + CSS3 thuần</b> đã khởi chạy kho 20×21 với 3 Robot (R1, R2, R3)." }]);
            const addLog = html => {
                logs.value.unshift({ id: logSeq++, html });
                if (logs.value.length > 60) logs.value.pop();
            };

            // Bong bóng thoại nhỏ nổi ngay trên đầu từng Robot trên bản đồ (duration = 0 để giữ mở khi đang hỏi)
            const showRobotSpeech = (rb, text, { img = "", type = "pick", duration = 4500 } = {}) => {
                clearTimeout(rb.speechTimer);
                rb.speechText = text;
                rb.speechImg = img;
                rb.speechType = type;
                rb.speechTimer = null;
                if (duration > 0) {
                    rb.speechTimer = setTimeout(() => {
                        rb.speechText = "";
                        rb.speechImg = "";
                        rb.speechType = "";
                        rb.speechTimer = null;
                    }, duration);
                }
            };

            const algoNames = ALGO_NAMES;
            const algoOptions = ALGO_OPTIONS;

            const compareRouteLabel = ref("📊 Bảng so sánh 3 thuật toán trên cùng chặng: <b>Chọn 1 sản phẩm bất kỳ để đối sánh trực tiếp</b>");
            const compareStats = reactive({
                bfs: { steps: "-- ô", cost: "--", visited: "-- ô", time: "-- ms" },
                dijkstra: { steps: "-- ô", cost: "--", visited: "-- ô", time: "-- ms" },
                astar: { steps: "-- ô", cost: "--", visited: "-- ô", time: "-- ms" }
            });

            const SPEED_PRESETS = [
                { key: "slow", icon: "🐢", label: "Chậm", delay: 560 },
                { key: "normal", icon: "⚡", label: "Chuẩn", delay: 340 },
                { key: "fast", icon: "🚀", label: "Nhanh", delay: 130 }
            ];
            const robotSpeed = ref("normal");
            const setRobotSpeed = key => {
                const opt = SPEED_PRESETS.find(s => s.key === key) || SPEED_PRESETS[1];
                robotSpeed.value = opt.key;
                robots.forEach(rb => { rb.stepDelayMs = opt.delay; });
                addLog(`⏱️ Đã chỉnh tốc độ di chuyển cả 3 Robot: <b>${opt.icon} ${opt.label}</b> (${opt.delay}ms/ô).`);
            };

            // 2. COMPUTED PROPERTIES
            const formatVnd = n => Math.round(n).toLocaleString("vi-VN");
            const activeRobot = computed(() => robots.find(r => r.id === activeRobotId.value) || robots[0]);

            const selectedProduct = computed(() => {
                const byId = selectedProductId.value && inventory.find(p => p.id === selectedProductId.value);
                const kw = searchQuery.value.toLowerCase().trim();
                if (byId && (!kw || byId.name.toLowerCase().includes(kw))) return byId;
                return kw ? inventory.find(p => p.name.toLowerCase().includes(kw)) || null : null;
            });

            const shelfGroups = computed(() =>
                [...new Set(inventory.map(i => i.shelf))].map(shelf => ({
                    shelf, items: inventory.filter(i => i.shelf === shelf)
                }))
            );

            const filteredShelfGroups = computed(() => {
                const kw = dropdownFilter.value.trim().toLowerCase();
                if (!kw) return shelfGroups.value;
                return shelfGroups.value
                    .map(g => ({
                        shelf: g.shelf,
                        items: g.items.filter(i =>
                            i.name.toLowerCase().includes(kw) || g.shelf.toLowerCase().includes(kw)
                        )
                    }))
                    .filter(g => g.items.length > 0);
            });

            const activeQueueItems = computed(() =>
                activeRobot.value.queue
                    .map(q => ({ qty: q.qty, product: inventory.find(p => p.id === q.productId) }))
                    .filter(x => x.product)
            );
            const activeQueueWeight = computed(() =>
                activeQueueItems.value.reduce((s, q) => s + q.product.weight * q.qty, 0).toFixed(1)
            );
            const weightPercent = computed(() =>
                Math.min(100, Math.round((activeRobot.value.currentWeight / activeRobot.value.maxWeight) * 100))
            );
            const weightBarColor = computed(() =>
                weightPercent.value > 85 ? "#dc2626" : weightPercent.value > 60 ? "#ea580c" : "#16a34a"
            );
            const itemPercent = computed(() =>
                Math.min(100, Math.round((activeRobot.value.cart.length / activeRobot.value.maxDistinctItems) * 100))
            );
            const activeCartUnits = computed(() => r1(activeRobot.value.cart.reduce((s, c) => s + c.qty, 0)));

            const activeMissionSummary = computed(() => {
                const running = robots.filter(r => r.isMoving);
                const working = robots.filter(r => r.taskPhase !== "idle");
                if (!working.length) return { runningCount: 0, percent: 0, text: "3 Robot đang trực sẵn tại trạm" };
                const avg = Math.round(working.reduce((s, r) => s + r.taskProgress, 0) / working.length);
                if (running.length) {
                    return { runningCount: running.length, percent: avg, text: `Đang thực thi ${running.length}/3 Robot • Tiến độ chung ${avg}%` };
                }
                return { runningCount: 0, percent: avg, text: `Hoàn tất chặng gần nhất (${avg}%)` };
            });

            const gridCells = computed(() => buildGridCells({
                inventory, robots, exportPos, slowCells, blockedCells,
                activeRobot: activeRobot.value, activeRobotId: activeRobotId.value,
                showExplored: showExplored.value, isPickingExport: isPickingExport.value,
                formatVnd
            }));

            // 3. ĐỐI SÁNH THUẬT TOÁN & XEM TRƯỚC LỘ TRÌNH
            function compareAllAlgorithms(sr, sc, gr, gc, targetId, routeTitle) {
                const res = comparePaths(sr, sc, gr, gc, targetId, mapCtx);
                compareRouteLabel.value = `📊 Đối sánh trực tiếp chặng <b>(${sr},${sc}) → ${routeTitle}</b> `
                    + (slowCells.size ? `<span style="color:#c2410c;">(Đang có ${slowCells.size} ô sàn chậm w=${SLOW_WEIGHT})</span>:` : `<span style="color:#047857;">(Sàn đồng nhất w=1)</span>:`);
                ["bfs", "dijkstra", "astar"].forEach(k => {
                    compareStats[k].steps = `${res[k].steps} ô`;
                    compareStats[k].cost = `${res[k].cost} đv`;
                    compareStats[k].visited = `${res[k].explored.length} ô`;
                    compareStats[k].time = res[k].timeMs < 0.001 ? "<0.001 ms" : `${res[k].timeMs.toFixed(3)} ms`;
                });
                return res;
            }

            function refreshPreviewIfIdle() {
                const rb = activeRobot.value;
                if (rb.isMoving) return;
                const p = selectedProduct.value;
                const target = p ? { r: p.row, c: p.col, id: p.id, name: `Kệ ${p.name} (${p.row},${p.col})` } : lastCompareTarget;
                if (!target) return;
                const res = compareAllAlgorithms(rb.row, rb.col, target.r, target.c, target.id, target.name);
                rb.pathCells = res[rb.algo].path.map(s => `cell-${s.r}-${s.c}`);
                rb.exploredCells = res[rb.algo].explored;
            }

            const scrollToMap = () => mapSectionRef.value?.scrollIntoView({ behavior: "smooth", block: "center" });
            const followRobot = rb => {
                if (rb.id === activeRobotId.value && robots.filter(x => x.isMoving).length <= 1) {
                    document.getElementById(`cell-${rb.row}-${rb.col}`)?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
                }
            };

            // 4. NGHIỆP VỤ SẢN PHẨM, RÀNG BUỘC & DIỄN HOẠT ROBOT
            const setTargetProduct = item => {
                if (!item) return;
                lastCompareTarget = { r: item.row, c: item.col, id: item.id, name: `Kệ ${item.name} (${item.row},${item.col})` };
                refreshPreviewIfIdle();
            };

            function selectProduct(item) {
                selectedProductId.value = item ? item.id : "";
                searchQuery.value = item ? item.name : "";
                setTargetProduct(item);
            }

            function onSearchInput() {
                const kw = searchQuery.value.toLowerCase().trim();
                const found = kw ? inventory.find(x => x.name.toLowerCase().includes(kw)) : null;
                selectedProductId.value = found ? found.id : "";
                setTargetProduct(found);
            }

            function selectRobot(id) {
                activeRobotId.value = id;
                const rb = activeRobot.value;
                stationRowInput.value = rb.station.r;
                stationColInput.value = rb.station.c;
                refreshPreviewIfIdle();
            }

            function updateStock(isReplace) {
                const p = selectedProduct.value;
                let amt = parseFloat(customStock.value);
                if (!p || isNaN(amt) || amt < 0) return addLog("⚠️ Vui lòng chọn sản phẩm và nhập số lượng hợp lệ!");
                amt = p.unit !== "kg" ? Math.round(amt) : r1(amt);
                p.stock = isReplace ? amt : r1(p.stock + amt);
                addLog(`🏪 Tồn kho [${p.name}] cập nhật thành: <b>${p.stock} ${p.unit}</b>.`);
            }

            function canAddItem(rb, p, qty, silent = false) {
                const check = validateAddItem(rb, p, qty, robots, inventory);
                if (!check.ok) {
                    if (!silent) {
                        addLog(check.message);
                        if (check.speech) {
                            rb.askMore = false;
                            rb.fullLimit = "";
                            showRobotSpeech(rb, check.speech, { img: p?.img || "", type: "warn", duration: 5200 });
                        }
                    }
                    return false;
                }
                return true;
            }

            function addToQueue() {
                const rb = activeRobot.value;
                if (rb.isMoving) return addLog(`⚠️ [${rb.name}] đang di chuyển, hãy chọn Robot khác!`);
                const p = selectedProduct.value, qty = parseFloat(quantity.value);
                if (!canAddItem(rb, p, qty)) return;
                const ex = rb.queue.find(q => q.productId === p.id);
                if (ex) ex.qty = r1(ex.qty + qty);
                else rb.queue.push({ productId: p.id, qty: r1(qty) });
                uiPanels.leftTab = "queue";
                addLog(`➕ [${rb.tag}] Đã thêm <b>${qty} ${p.unit} ${p.name}</b> vào danh sách chờ.`);
            }

            const removeQueueItem = pid => { if (!activeRobot.value.isMoving) activeRobot.value.queue = activeRobot.value.queue.filter(q => q.productId !== pid); };
            const clearActiveQueue = () => { if (!activeRobot.value.isMoving) activeRobot.value.queue = []; };

            function animatePath(rb, path, onArrive, onStep) {
                let step = 0;
                rb.pathCells = path.map(s => `cell-${s.r}-${s.c}`);
                const totalCostUnits = calcPathCost(path, slowCells);
                (function loop() {
                    if (step < path.length) {
                        rb.isPicking = false;
                        rb.row = path[step].r;
                        rb.col = path[step].c;
                        rb.totalSteps++;
                        rb.lastStepText = `${step + 1}/${path.length} ô • Chi phí: ${totalCostUnits} (Tổng: ${rb.totalSteps})`;
                        if (onStep) onStep(step + 1, path.length);
                        followRobot(rb);
                        const delay = slowCells.has(`${rb.row}-${rb.col}`) ? Math.round(rb.stepDelayMs * 2.2) : rb.stepDelayMs;
                        step++;
                        rb.timer = setTimeout(loop, delay);
                    } else {
                        rb.timer = null;
                        onArrive();
                    }
                })();
            }

            function moveSequence(rb, stops) {
                rb.askMore = false;
                rb.fullLimit = "";
                rb.isMoving = true;
                rb.inTransit = stops.map(s => ({ productId: s.product.id, qty: s.qty }));
                const totalStops = stops.length;
                const totalPathSteps = stops.reduce((s, st) => s + Math.max(1, st.path.length), 0);
                const totalUnits = Math.max(1, totalPathSteps + totalStops);
                let completedUnits = 0;

                rb.taskPhase = "picking";
                rb.taskProgress = 4;
                rb.taskLabel = `📦 Đang đi lấy hàng (0/${totalStops} món)`;
                rb.taskDetail = `Xuất phát bằng ${algoNames[rb.algo]}...`;

                if (totalStops === 1) {
                    showRobotSpeech(rb, `Tôi đang đi lấy ${stops[0].product.name}!`, { type: "move", duration: 2200 });
                } else {
                    showRobotSpeech(rb, `Tôi đang đi lấy ${totalStops} món!`, { type: "move", duration: 2200 });
                }

                let idx = 0;
                (function next() {
                    if (idx >= totalStops) {
                        rb.isMoving = rb.isPicking = false;
                        rb.inTransit = [];
                        rb.pathCells = [];
                        rb.taskPhase = "picked";
                        rb.taskProgress = 100;
                        rb.askMore = true;
                        const lastStop = stops[totalStops - 1];
                        const isFullWeight = rb.currentWeight >= rb.maxWeight;
                        const isFullItems = rb.cart.length >= rb.maxDistinctItems;

                        if (isFullWeight && isFullItems) {
                            rb.fullLimit = "both";
                            rb.taskLabel = `🚨 Đã đầy tải trọng (${rb.maxWeight.toFixed(0)}kg) & đủ ${rb.maxDistinctItems} loại!`;
                            rb.taskDetail = "Đã đạt giới hạn tối đa • Hãy cho Robot xuất kho & về trạm";
                            showRobotSpeech(
                                rb,
                                `Tôi đã đầy tải trọng (${rb.currentWeight.toFixed(1)}/${rb.maxWeight.toFixed(0)}kg) và đủ ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại hàng! Cho tôi xuất kho nhé?`,
                                { img: lastStop?.product?.img || "", type: "warn", duration: 0 }
                            );
                            addLog(`🚨 [${rb.tag}] <b>Đã đầy tải trọng (${rb.currentWeight.toFixed(1)}kg) và đủ ${rb.maxDistinctItems} loại SP!</b> Chờ lệnh xuất kho.`);
                        } else if (isFullWeight) {
                            rb.fullLimit = "weight";
                            rb.taskLabel = `🚨 Đã đầy tải trọng (${rb.currentWeight.toFixed(1)}/${rb.maxWeight.toFixed(0)}kg)!`;
                            rb.taskDetail = "Không thể chở thêm hàng • Chọn Xuất kho & về trạm";
                            showRobotSpeech(
                                rb,
                                `Tôi đã đầy tải trọng (${rb.currentWeight.toFixed(1)}/${rb.maxWeight.toFixed(0)}kg) rồi! Cho tôi xuất kho và về trạm nhé?`,
                                { img: lastStop?.product?.img || "", type: "warn", duration: 0 }
                            );
                            addLog(`🚨 [${rb.tag}] <b>Đã đầy tải trọng (${rb.currentWeight.toFixed(1)}/${rb.maxWeight.toFixed(0)}kg)!</b> Chờ lệnh xuất kho.`);
                        } else if (isFullItems) {
                            rb.fullLimit = "items";
                            rb.taskLabel = `⚠️ Đã đủ tối đa ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại hàng!`;
                            rb.taskDetail = `Giỏ: ${rb.currentWeight.toFixed(1)}/${rb.maxWeight.toFixed(0)}kg • Lấy thêm cùng loại hoặc Xuất kho`;
                            showRobotSpeech(
                                rb,
                                `Tôi đã đầy tối đa ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại sản phẩm! Lấy thêm cùng loại hay xuất kho?`,
                                { img: lastStop?.product?.img || "", type: "warn", duration: 0 }
                            );
                            addLog(`⚠️ [${rb.tag}] <b>Đã đủ ${rb.maxDistinctItems}/${rb.maxDistinctItems} loại sản phẩm!</b> Hỏi lấy thêm cùng loại hay xuất kho.`);
                        } else {
                            rb.fullLimit = "";
                            rb.taskLabel = "💬 Bạn cần lấy thêm sản phẩm không?";
                            rb.taskDetail = `Giỏ: ${rb.currentWeight.toFixed(1)}kg (${rb.cart.length} loại) • Chọn Lấy hoặc Không`;
                            showRobotSpeech(
                                rb,
                                "Bạn cần lấy thêm sản phẩm không?",
                                { img: lastStop?.product?.img || "", type: "ask", duration: 0 }
                            );
                            addLog(`💬 [${rb.tag}] Đã đến kệ và hỏi: <b>"Bạn cần lấy thêm sản phẩm không?"</b>`);
                        }
                        return;
                    }
                    const { product: p, qty, path, explored } = stops[idx];
                    const stopNum = idx + 1;
                    rb.exploredCells = explored || [];
                    rb.taskLabel = `📦 Tới kệ ${p.name} (${stopNum}/${totalStops})`;
                    rb.taskDetail = `Bước 0/${Math.max(1, path.length)} • ${algoNames[rb.algo]}`;

                    const unitsBeforeStop = completedUnits;
                    const stopStepTarget = Math.max(1, path.length);

                    animatePath(
                        rb,
                        path,
                        () => {
                            const addW = r1(p.weight * qty);
                            p.stock = r1(p.stock - qty);
                            rb.inTransit.shift();
                            rb.currentWeight = r1(rb.currentWeight + addW);
                            rb.totalCost += Math.round(p.price * qty);
                            const inCart = rb.cart.find(c => c.id === p.id);
                            if (inCart) { inCart.qty = r1(inCart.qty + qty); inCart.weight = r1(inCart.weight + addW); }
                            else rb.cart.push({ id: p.id, name: p.name, img: p.img || "", qty, unit: p.unit, weight: addW });

                            completedUnits = unitsBeforeStop + stopStepTarget + 1;
                            rb.taskProgress = Math.min(100, Math.round((completedUnits / totalUnits) * 100));
                            rb.taskLabel = `📦 Đã nhặt ${p.name} (${stopNum}/${totalStops})`;
                            rb.taskDetail = `+${qty}${p.unit} (+${addW}kg) • Giỏ: ${rb.currentWeight.toFixed(1)}/30kg`;

                            rb.isPicking = true;
                            rb.pickingText = `+${qty}${p.unit} ${p.name}`;
                            showRobotSpeech(rb, `Tôi đã lấy được ${qty} ${p.unit} ${p.name}!`, { img: p.img || "", type: "pick", duration: 4800 });
                            addLog(`✅ [${rb.tag}] Đã lấy <b>${qty}${p.unit} ${p.name}</b> (+${addW}kg). Tồn kho: ${p.stock}${p.unit}`);

                            idx++;
                            rb.timer = setTimeout(next, 850);
                        },
                        (curStep, totalSt) => {
                            completedUnits = unitsBeforeStop + curStep;
                            rb.taskProgress = Math.min(98, Math.round((completedUnits / totalUnits) * 100));
                            rb.taskDetail = `Bước ${curStep}/${totalSt} tới kệ ${p.name}`;
                        }
                    );
                })();
            }

            function handleSearch() {
                const rb = activeRobot.value;
                if (rb.isMoving) return addLog(`⚠️ [${rb.name}] đang bận, hãy chọn Robot khác!`);
                const p = selectedProduct.value, qty = parseFloat(quantity.value);
                if (!canAddItem(rb, p, qty)) return;
                lastCompareTarget = { r: p.row, c: p.col, id: p.id, name: `Kệ ${p.name} (${p.row},${p.col})` };
                const chosen = compareAllAlgorithms(rb.row, rb.col, p.row, p.col, p.id, lastCompareTarget.name)[rb.algo];
                if (!chosen.path.length && (rb.row !== p.row || rb.col !== p.col)) {
                    return addLog(`❌ [${rb.tag}] Không tìm thấy đường tới [${p.name}] do rào chắn đang bịt kín lối đi!`);
                }
                addLog(`🚀 [${rb.tag} • <b>${algoNames[rb.algo]}</b>] Tới kệ [${p.name}]: <b>${chosen.steps} ô</b> | Chi phí: <b>${chosen.cost} đv</b> | Quét: <b>${chosen.explored.length} ô</b>.`);
                followRobot(rb);
                moveSequence(rb, [{ product: p, qty, path: chosen.path, explored: chosen.explored }]);
            }

            function startBatchPickup() {
                const rb = activeRobot.value;
                if (rb.isMoving || !rb.queue.length) return addLog(`⚠️ Danh sách chờ [${rb.name}] trống hoặc Robot đang bận!`);
                const stops = buildStopsForRobot(rb, rb.algo, inventory, mapCtx);
                if (stops.length === 1) {
                    const f = stops[0].product;
                    compareAllAlgorithms(rb.row, rb.col, f.row, f.col, f.id, `Kệ ${f.name} (${f.row},${f.col})`);
                }
                rb.queue = [];
                followRobot(rb);
                addLog(`🚀 [${rb.tag} • <b>${algoNames[rb.algo]}</b>] Bắt đầu gom lô ${stops.length} mặt hàng.`);
                moveSequence(rb, stops);
            }

            // 5. ĐIỀU PHỐI NHIỀU ROBOT, XUẤT KHO & VỀ TRẠM
            function dispatchMultipleRobots(maxCount) {
                const idleAll = robots.filter(r => !r.isMoving);
                if (!idleAll.length) return addLog("⚠️ Tất cả Robot đều đang di chuyển!");
                if (maxCount === 2 && idleAll.length < 2) return addLog(`⚠️ Chỉ còn 1 Robot rảnh (${idleAll[0].tag}), cần ít nhất 2 Robot rảnh!`);

                const selected = [...idleAll].sort((a, b) =>
                    (b.queue.length > 0) - (a.queue.length > 0)
                    || (b.id === activeRobotId.value) - (a.id === activeRobotId.value)
                    || a.id - b.id
                ).slice(0, maxCount);
                const withQueue = selected.filter(r => r.queue.length > 0);

                if (withQueue.length === 1 && withQueue[0].queue.length >= 2 && selected.length >= 2) {
                    const items = withQueue[0].queue.splice(0);
                    items.forEach((qItem, i) => selected[i % selected.length].queue.push(qItem));
                    addLog(`🔀 Đã chia đều ${items.length} mặt hàng cho <b>${selected.map(r => r.tag).join(" & ")}</b>!`);
                } else if (!withQueue.length) {
                    selected.forEach((rb, i) => {
                        MULTI_DISPATCH_SAMPLES[i % MULTI_DISPATCH_SAMPLES.length].forEach(pid => {
                            const p = inventory.find(x => x.id === pid && x.stock >= 2);
                            if (p && canAddItem(rb, p, 1, true)) rb.queue.push({ productId: p.id, qty: 1 });
                        });
                        if (!rb.queue.length) {
                            const alt = inventory.find(x => x.stock >= 3 && canAddItem(rb, x, 1, true));
                            if (alt) rb.queue.push({ productId: alt.id, qty: 1 });
                        }
                    });
                    const standby = robots.filter(r => !selected.includes(r)).map(r => r.tag).join(", ");
                    addLog(`⚡ Đã giao đơn hàng cho <b>${selected.map(r => r.tag).join(" & ")}</b>${standby ? ` (${standby} trực dự phòng)` : ""}!`);
                }

                const ready = selected.filter(r => r.queue.length > 0);
                if (!ready.length) return addLog("⚠️ Không đủ tồn kho hoặc tải trọng để giao việc!");
                scrollToMap();
                ready.forEach(rb => {
                    const stops = buildStopsForRobot(rb, rb.algo, inventory, mapCtx);
                    rb.queue = [];
                    addLog(`🚀 [${rb.tag} • <b>${algoNames[rb.algo]}</b>] Xuất phát lấy ${stops.length} món!`);
                    moveSequence(rb, stops);
                });
            }

            const run2Robots = () => dispatchMultipleRobots(2);
            const runAll3Robots = () => dispatchMultipleRobots(3);

            function checkoutRobot(rb, doCompare = false, autoReturn = false) {
                rb.askMore = false;
                rb.fullLimit = "";
                const expLabel = `Cổng xuất kho (${exportPos.r},${exportPos.c})`;
                const chosen = doCompare
                    ? compareAllAlgorithms(rb.row, rb.col, exportPos.r, exportPos.c, null, expLabel)[rb.algo]
                    : runPathfinder(rb.row, rb.col, exportPos.r, exportPos.c, null, rb.algo, mapCtx);
                if (doCompare) lastCompareTarget = { r: exportPos.r, c: exportPos.c, id: null, name: expLabel, isExport: true };
                if (!chosen.path.length && (rb.row !== exportPos.r || rb.col !== exportPos.c)) {
                    return addLog(`❌ [${rb.tag}] Không tìm thấy đường ra ${expLabel} do rào chắn đang bịt kín!`);
                }
                rb.exploredCells = chosen.explored;
                rb.isMoving = true;
                rb.taskPhase = "exporting";
                rb.taskProgress = 5;
                rb.taskLabel = `🚪 Đang xuất kho → (${exportPos.r},${exportPos.c})`;
                rb.taskDetail = `Bước 0/${Math.max(1, chosen.path.length)} • ${rb.cart.length} loại (${rb.currentWeight.toFixed(1)}kg)`;
                addLog(`🚪 [${rb.tag} • <b>${algoNames[rb.algo]}</b>] Ra ${expLabel}: <b>${chosen.steps} ô</b> | Chi phí: <b>${chosen.cost} đv</b>.`);
                showRobotSpeech(rb, "Tôi đang ra cổng xuất kho!", { type: "move", duration: 2200 });
                animatePath(
                    rb,
                    chosen.path,
                    () => {
                        const bill = formatVnd(rb.totalCost);
                        const exportedWeight = rb.currentWeight.toFixed(1);
                        const exportedItems = rb.cart.length;
                        addLog(`💳 [${rb.tag}] <b>ĐÃ XUẤT KHO & THANH TOÁN: ${bill} VNĐ</b> (${exportedWeight} kg).`);
                        Object.assign(rb, {
                            isMoving: autoReturn, pathCells: [], currentWeight: 0, totalCost: 0, cart: [],
                            isPicking: true, pickingText: `💳 ${bill}đ`,
                            taskPhase: "exported", taskProgress: 100,
                            taskLabel: `💳 Đã xuất kho (${bill}đ)`,
                            taskDetail: autoReturn
                                ? `Tự động quay về trạm (${rb.station.r},${rb.station.c})...`
                                : `Hoàn tất giao ${exportedItems} loại (${exportedWeight}kg)`
                        });
                        if (autoReturn) {
                            showRobotSpeech(rb, `Đã xuất kho (${bill}đ)! Đang về trạm...`, { type: "export", duration: 1500 });
                            rb.timer = setTimeout(() => {
                                rb.isPicking = false;
                                rb.pickingText = "";
                                if (rb.row === rb.station.r && rb.col === rb.station.c) {
                                    rb.isMoving = false;
                                    rb.taskPhase = "idle";
                                    rb.taskProgress = 0;
                                    rb.taskLabel = "Sẵn sàng tại trạm";
                                    rb.taskDetail = `Đang đỗ tại trạm (${rb.station.r},${rb.station.c})`;
                                    showRobotSpeech(rb, "Tôi đã về tới trạm!", { type: "done", duration: 3000 });
                                } else {
                                    returnRobotToStation(rb, doCompare);
                                }
                            }, 1200);
                        } else {
                            showRobotSpeech(rb, `Tôi đã xuất kho xong (${bill}đ)!`, { type: "export", duration: 4800 });
                            rb.timer = setTimeout(() => { rb.isPicking = false; rb.pickingText = ""; }, 1800);
                        }
                    },
                    (curStep, totalSt) => {
                        rb.taskProgress = Math.min(98, Math.round((curStep / Math.max(1, totalSt)) * 100));
                        rb.taskDetail = `Bước ${curStep}/${totalSt} tới Cổng xuất (${exportPos.r},${exportPos.c})`;
                    }
                );
            }

            let highlightTimer = null;
            function onAskMoreYes(rb) {
                rb.askMore = false;
                rb.fullLimit = "";
                selectRobot(rb.id);
                rb.taskLabel = `🛒 Chờ chọn thêm sản phẩm cho ${rb.tag}`;
                rb.taskDetail = `Đang dừng tại ô (${rb.row},${rb.col}) • Giỏ: ${rb.currentWeight.toFixed(1)}/30kg`;
                showRobotSpeech(rb, "OK! Hãy chọn thêm sản phẩm nhé!", { type: "move", duration: 2400 });
                addLog(`➕ [${rb.tag}] Bạn chọn <b>Lấy thêm</b> — đã đưa lên khu vực chọn sản phẩm.`);

                orderPanelRef.value?.scrollIntoView({ behavior: "smooth", block: "start" });
                orderHighlight.value = true;
                clearTimeout(highlightTimer);
                highlightTimer = setTimeout(() => { orderHighlight.value = false; }, 2200);

                setTimeout(() => {
                    dropdownOpen.value = true;
                    dropdownFilter.value = "";
                    nextTick(() => dropdownSearchRef.value?.focus());
                }, 320);
            }

            function onAskMoreNo(rb) {
                rb.askMore = false;
                rb.fullLimit = "";
                addLog(`🚪 [${rb.tag}] Bắt đầu tự động xuất kho và quay về trạm (${rb.station.r},${rb.station.c}).`);
                if (rb.cart.length > 0) {
                    checkoutRobot(rb, rb.id === activeRobotId.value, true);
                } else {
                    returnRobotToStation(rb, rb.id === activeRobotId.value);
                }
            }

            function onDismissAsk(rb) {
                rb.askMore = false;
                rb.fullLimit = "";
                clearTimeout(rb.speechTimer);
                rb.speechText = "";
                rb.taskDetail = `Đang chờ tại (${rb.row},${rb.col}) • Bấm Xuất kho khi sẵn sàng`;
            }

            function checkout() {
                const rb = activeRobot.value;
                if (rb.isMoving || !rb.cart.length) return addLog(`⚠️ Giỏ hàng [${rb.name}] trống hoặc Robot đang di chuyển!`);
                followRobot(rb);
                checkoutRobot(rb, true);
            }

            function checkoutAllRobots() {
                const ready = robots.filter(r => !r.isMoving && r.cart.length > 0);
                if (!ready.length) return addLog("⚠️ Chưa có Robot rảnh nào đang có hàng trong giỏ!");
                scrollToMap();
                ready.forEach(rb => checkoutRobot(rb, false));
            }

            function returnRobotToStation(rb, doCompare = false) {
                rb.askMore = false;
                rb.fullLimit = "";
                const label = `Trạm ${rb.tag} (${rb.station.r},${rb.station.c})`;
                const chosen = doCompare
                    ? compareAllAlgorithms(rb.row, rb.col, rb.station.r, rb.station.c, null, label)[rb.algo]
                    : runPathfinder(rb.row, rb.col, rb.station.r, rb.station.c, null, rb.algo, mapCtx);
                if (doCompare) lastCompareTarget = { r: rb.station.r, c: rb.station.c, id: null, name: label };
                if (!chosen.path.length && (rb.row !== rb.station.r || rb.col !== rb.station.c)) {
                    rb.isMoving = false;
                    rb.taskPhase = "idle";
                    rb.taskLabel = "⚠️ Đường về trạm bị chặn";
                    rb.taskDetail = `Hãy xóa bớt rào chắn gần trạm (${rb.station.r},${rb.station.c})`;
                    return addLog(`❌ [${rb.tag}] Không tìm thấy đường về ${label} do rào chắn đang bịt kín!`);
                }
                rb.exploredCells = chosen.explored;
                rb.isMoving = true;
                rb.taskPhase = "returning";
                rb.taskProgress = 5;
                rb.taskLabel = `🏠 Đang về trạm (${rb.station.r},${rb.station.c})`;
                rb.taskDetail = `Bước 0/${Math.max(1, chosen.path.length)} • ${algoNames[rb.algo]}`;
                addLog(`🏠 [${rb.tag} • <b>${algoNames[rb.algo]}</b>] Về trạm (${rb.station.r},${rb.station.c}): <b>${chosen.steps} ô</b>.`);
                animatePath(
                    rb,
                    chosen.path,
                    () => {
                        rb.isMoving = false;
                        rb.pathCells = [];
                        rb.taskPhase = "idle";
                        rb.taskProgress = 0;
                        rb.taskLabel = "Sẵn sàng tại trạm";
                        rb.taskDetail = `Đang đỗ tại trạm (${rb.station.r},${rb.station.c})`;
                        addLog(`✅ [${rb.tag}] Đã về tới trạm (${rb.station.r},${rb.station.c}).`);
                        showRobotSpeech(rb, "Tôi đã về tới trạm!", { type: "done", duration: 3200 });
                    },
                    (curStep, totalSt) => {
                        rb.taskProgress = Math.min(98, Math.round((curStep / Math.max(1, totalSt)) * 100));
                        rb.taskDetail = `Bước ${curStep}/${totalSt} về trạm (${rb.station.r},${rb.station.c})`;
                    }
                );
            }

            function returnToStation() {
                const rb = activeRobot.value;
                if (rb.isMoving) return addLog(`⚠️ [${rb.name}] đang di chuyển!`);
                if (rb.row === rb.station.r && rb.col === rb.station.c) return addLog(`🏠 [${rb.tag}] đang ở sẵn tại trạm.`);
                followRobot(rb);
                returnRobotToStation(rb, true);
            }

            function returnAllToStations() {
                const ready = robots.filter(r => !r.isMoving && (r.row !== r.station.r || r.col !== r.station.c));
                if (!ready.length) return addLog("🏠 Tất cả Robot rảnh đều đang ở sẵn tại trạm!");
                scrollToMap();
                ready.forEach(rb => returnRobotToStation(rb, false));
            }

            // 6. CẤU HÌNH THUẬT TOÁN, VẬT CẢN, ĐỔI TRẠM/CỔNG & RESET
            function onSelectAlgo(algo) {
                activeRobot.value.algo = algo;
                addLog(`🧭 Đã gán <b>${algoNames[algo]}</b> cho <b>${activeRobot.value.name}</b>.`);
                refreshPreviewIfIdle();
            }

            function onRobotAlgoChange(rb) {
                activeRobotId.value = rb.id;
                addLog(`🧭 Đã gán <b>${algoNames[rb.algo]}</b> cho <b>${rb.name}</b>.`);
                refreshPreviewIfIdle();
            }

            function applyAlgoToAll(algo) {
                robots.forEach(r => { if (!r.isMoving) r.algo = algo; });
                addLog(`📋 Đã áp dụng <b>${algoNames[algo]}</b> cho cả 3 Robot!`);
                refreshPreviewIfIdle();
            }

            function togglePresetSlowZone() {
                if (slowCells.size > 0) {
                    slowCells.clear();
                    addLog("🧹 Đã xóa vùng sàn chậm mẫu (w=1).");
                } else {
                    createPresetSlowKeys(inventory, robots).forEach(k => slowCells.add(k));
                    if (!selectedProduct.value) selectProduct(inventory.find(p => p.id === "nu1"));
                    addLog("🚧 Đã tạo <b>vùng hành lang chậm mẫu (w=4)</b>!");
                }
                refreshPreviewIfIdle();
            }

            function generateRandomObstacles() {
                if (robots.some(r => r.isMoving)) return addLog("⚠️ Đợi các Robot dừng hẳn rồi mới sinh vật cản ngẫu nhiên!");
                for (let attempt = 0; attempt < 6; attempt++) {
                    slowCells.clear();
                    blockedCells.clear();
                    const { wallKeys, slowKeys } = createRandomObstacles(inventory, robots, exportPos);
                    wallKeys.forEach(k => blockedCells.add(k));
                    slowKeys.forEach(k => slowCells.add(k));
                    const testPath = runPathfinder(robots[0].row, robots[0].col, exportPos.r, exportPos.c, null, "bfs", mapCtx);
                    if (testPath.path.length > 0) break;
                }
                if (!selectedProduct.value) selectProduct(inventory.find(p => p.id === "nu1"));
                refreshPreviewIfIdle();
                addLog(`🎲 Đã sinh ngẫu nhiên <b>${blockedCells.size} rào chắn cứng</b> & <b>${slowCells.size} ô sàn chậm (w=4)</b>!`);
            }

            const setExclusiveMode = (target, msg) => {
                const next = !target.value;
                isPickingStation.value = isPickingExport.value = isPaintingSlow.value = isPaintingWall.value = false;
                target.value = next;
                if (next && msg) addLog(msg);
            };

            const togglePaintWall = () => setExclusiveMode(isPaintingWall, "🧱 Chế độ vẽ rào chắn cứng: nhấp ô lối đi để đóng/mở!");
            const togglePaintSlow = () => setExclusiveMode(isPaintingSlow, "🖌️ Chế độ vẽ ô sàn chậm (w=4): nhấp ô lối đi trên bản đồ!");
            const togglePickStation = () => {
                if (activeRobot.value.isMoving) return addLog(`⚠️ Đợi [${activeRobot.value.name}] di chuyển xong!`);
                setExclusiveMode(isPickingStation, `🖱️ Nhấp ô lối đi trống để đặt trạm cho ${activeRobot.value.name}.`);
                if (isPickingStation.value) scrollToMap();
            };
            const togglePickExport = () => {
                if (robots.some(r => r.isMoving)) return addLog("⚠️ Đợi các Robot dừng hẳn rồi mới đổi cổng xuất kho!");
                setExclusiveMode(isPickingExport, "🚪 Nhấp ô trống trong kho hoặc mép phải (cột 20) để đặt Cổng xuất kho mới!");
                if (isPickingExport.value) scrollToMap();
            };

            function clearObstacles() {
                slowCells.clear();
                blockedCells.clear();
                refreshPreviewIfIdle();
                addLog("🧹 Đã xóa toàn bộ rào chắn cứng và ô sàn chậm (w=4).");
            }

            function updateStation(r, c) {
                const rb = activeRobot.value;
                if (rb.isMoving) return addLog(`⚠️ Đợi [${rb.name}] dừng hẳn rồi mới đổi trạm!`);
                if (isNaN(r) || isNaN(c) || r < 0 || r >= ROWS || c < 0 || c >= 20) return addLog("❌ Tọa độ trạm phải trong kho (0–19)!");
                if (inventory.some(p => p.row === r && p.col === c)) return addLog("⚠️ Ô này là kệ hàng!");
                if (r === exportPos.r && c === exportPos.c) return addLog("⚠️ Ô này đang là Cổng xuất kho!");
                if (robots.some(o => o.id !== rb.id && o.station.r === r && o.station.c === c)) return addLog("⚠️ Ô này đang là trạm Robot khác!");
                slowCells.delete(`${r}-${c}`);
                blockedCells.delete(`${r}-${c}`);
                rb.station = { r, c };
                stationRowInput.value = r;
                stationColInput.value = c;
                isPickingStation.value = false;
                addLog(`📍 Đã đổi trạm <b>${rb.name}</b> sang <b>(${r}, ${c})</b>.`);
            }

            function updateExportPos(r, c) {
                if (robots.some(rb => rb.isMoving)) return addLog("⚠️ Đợi các Robot dừng hẳn rồi mới đổi cổng xuất kho!");
                if (isNaN(r) || isNaN(c) || r < 0 || r >= ROWS || c < 0 || c >= COLS) return addLog("❌ Tọa độ cổng xuất phải trong lưới (Hàng 0–19, Cột 0–20)!");
                if (inventory.some(p => p.row === r && p.col === c)) return addLog("⚠️ Ô này là kệ hàng! Hãy chọn ô trống hoặc mép phải (cột 20).");
                if (robots.some(rb => rb.station.r === r && rb.station.c === c)) return addLog("⚠️ Ô này đang là trạm Robot!");
                slowCells.delete(`${r}-${c}`);
                blockedCells.delete(`${r}-${c}`);
                exportPos.r = r;
                exportPos.c = c;
                exportRowInput.value = r;
                exportColInput.value = c;
                isPickingExport.value = false;
                if (lastCompareTarget?.isExport) {
                    lastCompareTarget = { r, c, id: null, name: `Cổng xuất kho (${r},${c})`, isExport: true };
                }
                refreshPreviewIfIdle();
                addLog(`🚪 Đã đổi <b>Cổng xuất kho</b> sang tọa độ <b>(${r}, ${c})</b>.`);
            }

            function onCellClick(cell) {
                if (isPickingExport.value) return updateExportPos(cell.r, cell.c);
                if (cell.isOutside) return;
                if (isPickingStation.value) return updateStation(cell.r, cell.c);
                if (isPaintingWall.value || isPaintingSlow.value) {
                    if (cell.isExport || cell.item) return addLog("⚠️ Không thể đặt vật cản lên kệ hàng hoặc cổng xuất kho!");
                    const onRobotOrStation = robots.some(rb =>
                        (rb.station.r === cell.r && rb.station.c === cell.c)
                        || (isPaintingWall.value && rb.row === cell.r && rb.col === cell.c));
                    if (onRobotOrStation) return addLog("⚠️ Không thể đặt lên trạm hoặc vị trí Robot!");
                    const [primary, other] = isPaintingWall.value ? [blockedCells, slowCells] : [slowCells, blockedCells];
                    if (primary.has(cell.key)) primary.delete(cell.key);
                    else { other.delete(cell.key); primary.add(cell.key); }
                    refreshPreviewIfIdle();
                    return;
                }
                if (cell.item) {
                    selectProduct(cell.item);
                    addLog(`📌 Đã chọn kệ [${cell.item.name}] — Tồn kho: ${cell.item.stock} ${cell.item.unit}.`);
                }
            }

            function confirmReset() {
                slowCells.clear();
                blockedCells.clear();
                Object.assign(exportPos, DEFAULT_EXPORT);
                exportRowInput.value = DEFAULT_EXPORT.r;
                exportColInput.value = DEFAULT_EXPORT.c;
                inventory.forEach(p => { p.stock = p.initStock; });
                robots.forEach(resetRobotState);
                const curSpeed = SPEED_PRESETS.find(s => s.key === robotSpeed.value) || SPEED_PRESETS[1];
                robots.forEach(rb => { rb.stepDelayMs = curSpeed.delay; });
                isPickingStation.value = isPickingExport.value = isPaintingSlow.value = isPaintingWall.value = showResetModal.value = false;
                selectRobot(1);
                addLog("🔄 Đã khôi phục kho hàng, Cổng xuất kho (19,20) và 3 Robot về trạng thái ban đầu.");
            }

            function sendChat(presetText) {
                const text = (typeof presetText === "string" ? presetText : chatInput.value).trim();
                if (!text) return;
                chatMessages.value.push({ id: chatSeq++, sender: "user", text });
                if (typeof presetText !== "string") chatInput.value = "";
                const replyHtml = getReply(text, {
                    inventory, robots, slowCells, blockedCells, exportPos, compareStats, algoNames, formatVnd
                });
                chatMessages.value.push({ id: chatSeq++, sender: "bot", html: replyHtml });
                if (chatMessages.value.length > 50) chatMessages.value.splice(0, 2);
                scrollChatBottom();
            }

            function launchQuickDemo(mode) {
                activePage.value = "sim";
                nextTick(() => {
                    if (mode === "all3") {
                        runAll3Robots();
                    } else if (mode === "slow") {
                        if (slowCells.size === 0) togglePresetSlowZone();
                        selectRobot(3);
                        selectProduct(inventory.find(p => p.id === "nu1"));
                        uiPanels.algoCompare = true;
                        scrollToMap();
                    } else if (mode === "random") {
                        generateRandomObstacles();
                        scrollToMap();
                    }
                });
            }

            function quickStartFromHome() {
                activePage.value = "sim";
                nextTick(() => {
                    handleSearch();
                });
            }

            function tryAlgoFromHome(algo) {
                activePage.value = "sim";
                nextTick(() => {
                    onSelectAlgo(algo);
                    uiPanels.algoCompare = true;
                    nextTick(() => {
                        algoPanelRef.value?.scrollIntoView({ behavior: "smooth", block: "start" });
                    });
                });
            }

            const handleOutsideClick = e => { if (dropdownRef.value && !dropdownRef.value.contains(e.target)) dropdownOpen.value = false; };
            onMounted(() => {
                document.addEventListener("click", handleOutsideClick);
                selectProduct(inventory.find(p => p.id === "nu1"));
                const h = location.hash.replace("#", "");
                if (["home", "sim", "about", "guide", "contact"].includes(h)) activePage.value = h;
                else if (h === "chat") { activePage.value = "sim"; chatOpen.value = true; }
            });
            onBeforeUnmount(() => {
                document.removeEventListener("click", handleOutsideClick);
                clearTimeout(highlightTimer);
                robots.forEach(rb => { clearTimeout(rb.timer); clearTimeout(rb.speechTimer); });
            });

            return {
                activePage, homeBarTab, navPages, switchPage, launchQuickDemo, quickStartFromHome, tryAlgoFromHome,
                contactEmail: CONTACT_EMAIL, contactForm, contactFeedback, contactStatusType, contactSending, submitContact, openGmailDirect,
                chatOpen, chatInput, chatBodyRef, chatQuickQuestions, chatMessages, toggleChat, sendChat,
                inventory, robots, activeRobotId, activeRobot,
                selectedProductId, selectedProduct, searchQuery, dropdownFilter, quantity, customStock,
                dropdownOpen, dropdownRef, dropdownSearchRef, orderPanelRef, algoPanelRef, orderHighlight, toggleDropdown, mapSectionRef, shelfGroups, filteredShelfGroups,
                activeQueueItems, activeQueueWeight, weightPercent, weightBarColor, itemPercent, activeCartUnits,
                stationRowInput, stationColInput, exportPos, exportRowInput, exportColInput,
                isPickingStation, isPickingExport, isPaintingSlow, isPaintingWall, showResetModal,
                showExplored, uiPanels, toggleRightTool, slowCells, blockedCells, logs,
                activeMissionSummary, robotSpeed, speedPresets: SPEED_PRESETS, setRobotSpeed,
                compareRouteLabel, compareStats, algoNames, algoOptions, gridCells,
                formatVnd, robotTagPos, selectProduct, onSearchInput, selectRobot,
                updateStock, addToQueue, removeQueueItem, clearActiveQueue,
                handleSearch, startBatchPickup, run2Robots, runAll3Robots,
                checkout, checkoutAllRobots, returnToStation, returnAllToStations, onAskMoreYes, onAskMoreNo, onDismissAsk,
                onSelectAlgo, onRobotAlgoChange, applyAlgoToAll, togglePaintWall, togglePresetSlowZone, generateRandomObstacles, togglePaintSlow,
                clearObstacles, togglePickStation, togglePickExport, updateStation, updateExportPos, onCellClick, confirmReset
            };
        }
    });

    // VUE 3 REUSABLE COMPONENT: <algo-compare-card>
    app.component("algo-compare-card", {
        props: {
            algoKey: { type: String, required: true },
            icon: { type: String, required: true },
            title: { type: String, required: true },
            active: { type: Boolean, default: false },
            metrics: { type: Object, required: true }
        },
        emits: ["select"],
        template: `
            <div class="algo-card" :class="{ active }" :data-algo="algoKey" @click="$emit('select', algoKey)">
                <div class="algo-card-head">
                    <span>{{ icon }} <span v-html="title"></span></span>
                    <span class="algo-pill">{{ active ? 'Đang dùng' : 'Nhấn để chọn' }}</span>
                </div>
                <div class="algo-metrics">
                    <div><span>Số bước đi</span><b>{{ metrics.steps }}</b></div>
                    <div><span>Tổng chi phí</span><b>{{ metrics.cost }}</b></div>
                    <div><span>Số ô đã quét</span><b>{{ metrics.visited }}</b></div>
                    <div><span>Thời gian</span><b>{{ metrics.time }}</b></div>
                </div>
            </div>
        `
    });

    // Nạp tự động 6 tệp HTML đã tách trong thư mục src/html/ rồi gắn ứng dụng Vue 3
    // - Trên GitHub Pages / Live Server (http/https): fetch trực tiếp từ src/html/*.html
    // - Khi mở trực tiếp từ máy tính (file://): dùng bản dự phòng window.HTML_PAGES (src/js/pages.js) để không bị chặn CORS
    const HTML_PARTS = [
        "trang-chu.html",
        "mo-phong.html",
        "gioi-thieu.html",
        "huong-dan.html",
        "lien-he.html",
        "chatbot.html"
    ];

    async function bootstrapVueApp() {
        const slot = document.getElementById("page-slot");
        if (slot) {
            let chunks = [];
            if (location.protocol !== "file:") {
                try {
                    chunks = await Promise.all(HTML_PARTS.map(async name => {
                        const res = await fetch(`src/html/${name}`);
                        if (!res.ok) throw new Error(name);
                        return res.text();
                    }));
                } catch {
                    chunks = HTML_PARTS.map(name => (window.HTML_PAGES && window.HTML_PAGES[name]) || "");
                }
            } else {
                chunks = HTML_PARTS.map(name => (window.HTML_PAGES && window.HTML_PAGES[name]) || "");
            }
            slot.outerHTML = chunks.join("\n");
        }
        app.mount("#app");
    }

    bootstrapVueApp();
})();

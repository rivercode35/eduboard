(function () {
    const appList = document.getElementById('app-list');
    const graphRoot = document.getElementById('graph-app-root');
    const graphColors = ['#2563eb', '#dc2626', '#059669', '#7c3aed', '#ea580c', '#0891b2'];
    const MathConstantsAndFunctions = new Set([
        'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
        'sqrt', 'abs', 'log', 'log10', 'exp', 'min', 'max',
        'pow', 'floor', 'ceil', 'round', 'pi', 'e', 'PI', 'E'
    ]);

    let mounted = false;
    let graphAppWindow;
    let graphWorkspaceTitle;
    let btnGraphClose;
    let graphExpressionInput;
    let functionPlotBoardEl;
    let graphSeriesOptionsEl;
    let graphTransparentBgInput;
    let graphExportGridInput;
    let graphShowAxesInput;
    let graphShowTicksInput;
    let graphStrokeWidthInput;
    let graphStrokeValue;
    let graphParamsEl;
    let graphStatus;
    let graphPlotInstance = null;
    let graphPlotFrame = 0;
    let graphDecorateFrame = 0;
    let graphResizeObserver = null;
    let graphWindowDrag = null;
    let graphPlotSize = { width: 720, height: 460 };
    let graphPlotDomain = { x: [-10, 10], y: [-6, 6] };
    let graphImplicitItems = [];
    let graphParameters = {};
    let graphSeriesOptions = [];

    async function ensureMounted() {
        if (mounted) return true;
        if (!graphRoot) return false;
        try {
            const response = await fetch('apps/graph/graph.html', { cache: 'no-cache' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            graphRoot.innerHTML = await response.text();
        } catch {
            graphRoot.innerHTML = getGraphTemplate();
        }

        graphAppWindow = document.getElementById('graph-app-window');
        graphWorkspaceTitle = document.getElementById('graph-workspace-title');
        btnGraphClose = document.getElementById('btn-graph-close');
        graphExpressionInput = document.getElementById('function-plot-expressions');
        functionPlotBoardEl = document.getElementById('function-plot-board');
        graphSeriesOptionsEl = document.getElementById('graph-series-options');
        graphTransparentBgInput = document.getElementById('graph-transparent-bg');
        graphExportGridInput = document.getElementById('graph-export-grid');
        graphShowAxesInput = document.getElementById('graph-show-axes');
        graphShowTicksInput = document.getElementById('graph-show-ticks');
        graphStrokeWidthInput = document.getElementById('graph-stroke-width');
        graphStrokeValue = document.getElementById('graph-stroke-value');
        graphParamsEl = document.getElementById('graph-params');
        graphStatus = document.getElementById('graph-status');

        bindGraphEvents();
        refreshLanguage();
        mounted = true;
        return true;
    }

    function getGraphTemplate() {
        return `
<section class="app-window panel" id="graph-app-window" hidden>
    <div class="app-window-head">
        <span class="setting-label" id="graph-workspace-title" data-i18n="graph_2d">Đồ thị</span>
        <div class="app-window-actions">
            <button class="icon-btn mini" id="btn-graph-close" type="button" title="Close">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
    </div>
    <div class="graph-status" id="graph-status" hidden></div>
    <div class="graph-mode-panel" id="graph-2d-panel">
        <div class="graph-sidebar">
            <label class="graph-field">
                <span class="graph-label-row">
                    <span data-i18n="graph_expression">Nhập biểu thức</span>
                    <span class="graph-info-wrap">
                        <button class="graph-info-button" type="button" aria-label="Hướng dẫn nhập biểu thức">
                            <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                        </button>
                        <span class="graph-info-tooltip" role="tooltip">
                            <span>nhập hàm số, ví dụ <code>x^2</code> hoặc <code>y=x^2</code>.</span>
                            <span>nhập phương trình đường cong, ví dụ: <code>x^2+y^2=1</code>.</span>
                            <span>một số hàm thông dụng: <code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code>, <code>asin(x)</code>, <code>acos(x)</code>, <code>atan(x)</code>, <code>sqrt(x)</code>, <code>abs(x)</code>, <code>log(x)</code>, <code>log10(x)</code>, <code>exp(x)</code>, <code>e^x</code>, <code>x^2</code>, <code>pi</code>, <code>e</code>, <code>min(a,b)</code>, <code>max(a,b)</code>.</span>
                        </span>
                    </span>
                </span>
                <textarea id="function-plot-expressions" spellcheck="false" aria-label="Nhập hàm số f(x) hoặc phương trình đường cong" placeholder="Nhập hàm số f(x) hoặc phương trình đường cong">sin(x)
0.25*x^2 - 2</textarea>
            </label>
            <label class="graph-field compact">
                <span><span data-i18n="graph_stroke_width">Độ dày nét</span>: <b id="graph-stroke-value">2</b></span>
                <input id="graph-stroke-width" type="range" min="1" max="8" step="0.1" value="2">
            </label>
            <div class="graph-series-options" id="graph-series-options"></div>
            <div class="graph-params" id="graph-params"></div>
        </div>
        <div class="graph-board-frame">
            <div class="graph-board" id="function-plot-board"></div>
        </div>
    </div>
    <div class="graph-bottom-bar">
        <div class="graph-bottom-options">
            <button class="graph-chip-btn" id="btn-graph-reset-view" type="button" data-i18n="graph_reset_view">Góc nhìn mặc định</button>
            <label class="graph-check"><input type="checkbox" id="graph-transparent-bg"><span data-i18n="graph_transparent_bg">Nền trong suốt</span></label>
            <label class="graph-check"><input type="checkbox" id="graph-export-grid" checked><span data-i18n="graph_grid">Lưới đồ thị</span></label>
            <label class="graph-check"><input type="checkbox" id="graph-show-axes" checked><span data-i18n="graph_axes">Trục tọa độ</span></label>
            <label class="graph-check"><input type="checkbox" id="graph-show-ticks" checked><span data-i18n="graph_ticks">Số tọa độ</span></label>
        </div>
        <button class="graph-export-button" id="btn-insert-2d-graph" type="button" data-i18n="graph_export_image">Xuất ảnh</button>
    </div>
</section>`;
    }

    function refreshLanguage() {
        if (!graphRoot) return;
        graphRoot.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[currentLang]?.[key]) el.innerText = i18n[currentLang][key];
        });
        graphRoot.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (i18n[currentLang]?.[key]) el.title = i18n[currentLang][key];
        });
        renderGraphParameterControls();
        renderGraphSeriesOptions();
    }

    function setGraphStatus(message = '') {
        if (!graphStatus) return;
        graphStatus.hidden = !message;
        graphStatus.textContent = message;
    }

    async function openGraphApp(app) {
        if (app !== 'graph2d') return;
        if (!await ensureMounted()) return;
        applicationsPanel?.classList.remove('show');
        btnApplications?.classList.remove('active');
        graphAppWindow.hidden = false;
        graphWorkspaceTitle.textContent = i18n[currentLang]?.graph_2d || 'Đồ thị';
        requestAnimationFrame(() => {
            centerGraphWindow();
            if (!window.functionPlot || !window.math) {
                setGraphStatus('Không tải được thư viện đồ thị. Hãy kiểm tra kết nối internet hoặc vendor thư viện vào dự án.');
                return;
            }
            setGraphStatus('');
            renderFunctionPlot();
            watchGraphBoardResize();
        });
    }

    function centerGraphWindow() {
        if (!graphAppWindow) return;
        const rect = graphAppWindow.getBoundingClientRect();
        const left = Math.max(8, (window.innerWidth - rect.width) / 2);
        const top = Math.max(8, (window.innerHeight - rect.height) / 2);
        graphAppWindow.style.left = `${left}px`;
        graphAppWindow.style.top = `${top}px`;
    }

    function closeGraphWorkspace() {
        graphAppWindow.hidden = true;
    }

    function resetActiveGraph() {
        graphPlotDomain = { x: [-10, 10], y: [-6, 6] };
        renderFunctionPlot();
    }

    function getGraphExpressions() {
        return String(graphExpressionInput?.value || '')
            .split(/\n+/)
            .map(line => line.trim())
            .filter(Boolean);
    }

    function syncGraphSeriesOptions() {
        const expressions = getGraphExpressions();
        graphSeriesOptions = expressions.map((expr, index) => ({
            expression: expr,
            color: graphSeriesOptions[index]?.color || graphColors[index % graphColors.length],
            style: graphSeriesOptions[index]?.style || 'solid'
        }));
        renderGraphSeriesOptions(expressions);
    }

    function renderGraphSeriesOptions(expressions = getGraphExpressions()) {
        if (!graphSeriesOptionsEl) return;
        graphSeriesOptionsEl.innerHTML = '';
        expressions.forEach((expr, index) => {
            const option = graphSeriesOptions[index] || { color: graphColors[index % graphColors.length], style: 'solid' };
            const row = document.createElement('div');
            row.className = 'graph-series-row';
            row.innerHTML = `
                <input type="color" value="${option.color}" data-graph-color="${index}" title="Color">
                <span title="${expr.replace(/"/g, '&quot;')}">${index + 1}. ${expr}</span>
                <select data-graph-style="${index}">
                    <option value="solid"${option.style === 'solid' ? ' selected' : ''}>━</option>
                    <option value="dashed"${option.style === 'dashed' ? ' selected' : ''}>┅</option>
                    <option value="dotted"${option.style === 'dotted' ? ' selected' : ''}>⋯</option>
                </select>
            `;
            graphSeriesOptionsEl.appendChild(row);
        });
    }

    function normalizeGraphExpression(expr) {
        return String(expr || '').replace(/\by\s*=/i, '').replace(/\bf\s*\(\s*x\s*\)\s*=/i, '').trim();
    }

    function getGraphStrokeWidth() {
        return Math.max(1, Math.min(8, Number(graphStrokeWidthInput?.value || 2)));
    }

    function getGraphParameterValue(name) {
        return Number(graphParameters[name]?.value ?? 1);
    }

    function substituteGraphParameters(expr) {
        return String(expr || '').replace(/\b[a-zA-Z_]\w*\b/g, (name) => {
            if (name === 'x' || name === 'y') return name;
            if (MathConstantsAndFunctions.has(name)) return name;
            if (Object.prototype.hasOwnProperty.call(graphParameters, name)) return `(${getGraphParameterValue(name)})`;
            return name;
        });
    }

    function extractGraphParameters() {
        const params = new Set();
        getGraphExpressions().forEach(expr => {
            String(expr).match(/\b[a-zA-Z_]\w*\b/g)?.forEach(name => {
                if (name !== 'x' && name !== 'y' && !MathConstantsAndFunctions.has(name)) params.add(name);
            });
        });
        return Array.from(params).sort();
    }

    function syncGraphParameters() {
        const names = extractGraphParameters();
        Object.keys(graphParameters).forEach(name => {
            if (!names.includes(name)) delete graphParameters[name];
        });
        names.forEach(name => {
            if (!graphParameters[name]) graphParameters[name] = { min: -10, max: 10, value: 1 };
        });
        renderGraphParameterControls();
    }

    function renderGraphParameterControls() {
        if (!graphParamsEl) return;
        graphParamsEl.innerHTML = '';
        Object.entries(graphParameters).forEach(([name, param]) => {
            const card = document.createElement('div');
            card.className = 'graph-param-card';
            card.innerHTML = `
                <div class="graph-param-title">
                    <span>${i18n[currentLang]?.graph_param || 'Tham số'} ${name}</span>
                    <b data-param-value="${name}">${Number(param.value).toFixed(2).replace(/\\.00$/, '')}</b>
                </div>
                <input type="range" min="${param.min}" max="${param.max}" step="0.1" value="${param.value}" data-param-slider="${name}">
                <div class="graph-param-range">
                    <label>${i18n[currentLang]?.graph_param_min || 'Nhỏ nhất'}<input type="number" step="0.1" value="${param.min}" data-param-min="${name}"></label>
                    <label>${i18n[currentLang]?.graph_param_max || 'Lớn nhất'}<input type="number" step="0.1" value="${param.max}" data-param-max="${name}"></label>
                </div>
            `;
            graphParamsEl.appendChild(card);
        });
    }

    function isImplicitExpression(expr) {
        const text = String(expr || '').trim();
        if (/^y\s*=/i.test(text) || /^f\s*\(\s*x\s*\)\s*=/i.test(text)) return false;
        return /=/.test(text) && /\by\b/i.test(text);
    }

    function implicitEquationToExpression(expr) {
        const [left, ...rightParts] = String(expr || '').split('=');
        const right = rightParts.join('=');
        return `(${left || '0'}) - (${right || '0'})`;
    }

    function getFunctionPlotData() {
        syncGraphSeriesOptions();
        syncGraphParameters();
        graphImplicitItems = [];
        const explicit = [];
        getGraphExpressions().forEach((expr, index) => {
            const option = graphSeriesOptions[index] || {};
            const color = option.color || graphColors[index % graphColors.length];
            const dasharray = option.style === 'dashed' ? `${getGraphStrokeWidth() * 4},${getGraphStrokeWidth() * 2}`
                : option.style === 'dotted' ? `1,${getGraphStrokeWidth() * 3}`
                    : null;
            if (isImplicitExpression(expr)) {
                graphImplicitItems.push({
                    fn: substituteGraphParameters(implicitEquationToExpression(expr)),
                    color,
                    style: option.style || 'solid'
                });
                return;
            }
            explicit.push({
                fn: substituteGraphParameters(normalizeGraphExpression(expr)),
                graphType: 'polyline',
                sampler: 'builtIn',
                color,
                attr: {
                    'stroke-width': getGraphStrokeWidth(),
                    ...(dasharray ? { 'stroke-dasharray': dasharray } : {})
                }
            });
        });
        return explicit.length ? explicit : [{
            fn: 'NaN',
            graphType: 'polyline',
            sampler: 'builtIn',
            color: 'transparent',
            attr: { 'stroke-width': 0 }
        }];
    }

    function validateGraphExpressions(data) {
        if (!window.math) return;
        data.filter(item => item.fn !== 'NaN').forEach(item => window.math.compile(item.fn));
        graphImplicitItems.forEach(item => window.math.compile(item.fn));
    }

    function rememberFunctionPlotDomain() {
        if (!graphPlotInstance?.meta) return;
        const xScale = graphPlotInstance.meta.xScale;
        const yScale = graphPlotInstance.meta.yScale;
        if (xScale?.domain && yScale?.domain) {
            graphPlotDomain = { x: xScale.domain(), y: yScale.domain() };
            scheduleGraphDecorations();
        }
    }

    function renderFunctionPlot() {
        if (!functionPlotBoardEl || !window.functionPlot) return;
        const rect = functionPlotBoardEl.getBoundingClientRect();
        graphPlotSize = {
            width: Math.max(360, Math.round(rect.width || 720)),
            height: Math.max(280, Math.round(rect.height || 460))
        };
        try {
            const data = getFunctionPlotData();
            validateGraphExpressions(data);
            functionPlotBoardEl.innerHTML = '';
            graphPlotInstance = functionPlot({
                target: '#function-plot-board',
                width: graphPlotSize.width,
                height: graphPlotSize.height,
                grid: graphExportGridInput?.checked !== false,
                xAxis: { domain: graphPlotDomain.x, axisLabel: graphShowAxesInput?.checked === false ? '' : 'x' },
                yAxis: { domain: graphPlotDomain.y, axisLabel: graphShowAxesInput?.checked === false ? '' : 'y' },
                disableZoom: false,
                data
            });
            graphPlotInstance?.on?.('all:zoom', rememberFunctionPlotDomain);
            graphPlotInstance?.on?.('all:mousemove', rememberFunctionPlotDomain);
            decorateFunctionPlot();
            setGraphStatus('');
        } catch {
            setGraphStatus('Biểu thức chưa hợp lệ. Ví dụ: sin(x), x^2 - 2, sqrt(abs(x)), 1/x.');
        }
    }

    function watchGraphBoardResize() {
        if (!window.ResizeObserver || graphResizeObserver || !functionPlotBoardEl) return;
        graphResizeObserver = new ResizeObserver(() => {
            if (!graphAppWindow?.hidden) scheduleFunctionPlot();
        });
        graphResizeObserver.observe(functionPlotBoardEl);
    }

    function getPlotScales() {
        const xScale = graphPlotInstance?.meta?.xScale;
        const yScale = graphPlotInstance?.meta?.yScale;
        if (!xScale || !yScale) return null;
        return { xScale, yScale };
    }

    function addAxisArrows(svg) {
        if (graphShowAxesInput?.checked === false) return;
        const scales = getPlotScales();
        if (!scales) return;
        const { xScale, yScale } = scales;
        const [xMin, xMax] = graphPlotDomain.x;
        const [yMin, yMax] = graphPlotDomain.y;
        const x0 = xScale(0);
        const y0 = yScale(0);
        const w = graphPlotSize.width;
        const h = graphPlotSize.height;
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `<marker id="graph-axis-arrow-head" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L8,4 L0,8 Z" fill="#4b5563"></path></marker>`;
        svg.appendChild(defs);
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', 'graph-axis-arrow');
        const plot = svg.querySelector('.canvas') || svg;
        if (yMin < 0 && yMax > 0) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', Math.max(0, Math.min(w, xScale(xMin))));
            line.setAttribute('x2', Math.max(0, Math.min(w, xScale(xMax))));
            line.setAttribute('y1', y0);
            line.setAttribute('y2', y0);
            line.setAttribute('stroke', '#4b5563');
            line.setAttribute('stroke-width', '1.25');
            line.setAttribute('marker-end', 'url(#graph-axis-arrow-head)');
            group.appendChild(line);
        }
        if (xMin < 0 && xMax > 0) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x0);
            line.setAttribute('x2', x0);
            line.setAttribute('y1', Math.max(0, Math.min(h, yScale(yMin))));
            line.setAttribute('y2', Math.max(0, Math.min(h, yScale(yMax))));
            line.setAttribute('stroke', '#4b5563');
            line.setAttribute('stroke-width', '1.25');
            line.setAttribute('marker-end', 'url(#graph-axis-arrow-head)');
            group.appendChild(line);
        }
        plot.appendChild(group);
    }

    function interpolateZero(p1, p2) {
        const t = p1.v === p2.v ? 0.5 : Math.abs(p1.v) / (Math.abs(p1.v) + Math.abs(p2.v));
        return {
            x: p1.x + (p2.x - p1.x) * t,
            y: p1.y + (p2.y - p1.y) * t
        };
    }

    function buildImplicitSegments(compiled) {
        const [xMin, xMax] = graphPlotDomain.x;
        const [yMin, yMax] = graphPlotDomain.y;
        const cols = 120;
        const rows = 90;
        const dx = (xMax - xMin) / cols;
        const dy = (yMax - yMin) / rows;
        const values = [];
        for (let j = 0; j <= rows; j++) {
            values[j] = [];
            for (let i = 0; i <= cols; i++) {
                const x = xMin + i * dx;
                const y = yMin + j * dy;
                let v = NaN;
                try {
                    const scope = { x, y };
                    Object.keys(graphParameters).forEach(name => scope[name] = getGraphParameterValue(name));
                    v = Number(compiled.evaluate(scope));
                } catch {}
                values[j][i] = { x, y, v };
            }
        }
        const segments = [];
        for (let j = 0; j < rows; j++) {
            for (let i = 0; i < cols; i++) {
                const corners = [values[j][i], values[j][i + 1], values[j + 1][i + 1], values[j + 1][i]];
                if (corners.some(p => !Number.isFinite(p.v))) continue;
                const edges = [];
                [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([aIndex, bIndex]) => {
                    const p1 = corners[aIndex];
                    const p2 = corners[bIndex];
                    if (p1.v === 0 || p2.v === 0 || (p1.v < 0) !== (p2.v < 0)) edges.push(interpolateZero(p1, p2));
                });
                if (edges.length >= 2) {
                    segments.push([edges[0], edges[1]]);
                    if (edges.length === 4) segments.push([edges[2], edges[3]]);
                }
            }
        }
        return segments;
    }

    function addImplicitCurves(svg) {
        if (!window.math || !graphImplicitItems.length) return;
        const scales = getPlotScales();
        if (!scales) return;
        const { xScale, yScale } = scales;
        const plot = svg.querySelector('.canvas') || svg;
        graphImplicitItems.forEach(item => {
            let compiled;
            try {
                compiled = window.math.compile(item.fn);
            } catch {
                return;
            }
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const d = buildImplicitSegments(compiled)
                .map(([p1, p2]) => `M${xScale(p1.x)},${yScale(p1.y)}L${xScale(p2.x)},${yScale(p2.y)}`)
                .join('');
            path.setAttribute('class', 'graph-implicit-path');
            path.setAttribute('d', d);
            path.setAttribute('stroke', item.color);
            path.setAttribute('stroke-width', getGraphStrokeWidth());
            if (item.style === 'dashed') path.setAttribute('stroke-dasharray', `${getGraphStrokeWidth() * 4},${getGraphStrokeWidth() * 2}`);
            if (item.style === 'dotted') path.setAttribute('stroke-dasharray', `1,${getGraphStrokeWidth() * 3}`);
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
            plot.appendChild(path);
        });
    }

    function decorateFunctionPlot() {
        const svg = functionPlotBoardEl?.querySelector?.('svg');
        if (!svg) return;
        svg.querySelectorAll('.graph-axis-arrow, .graph-implicit-path, #graph-axis-arrow-head').forEach(el => el.remove());
        const showAxes = graphShowAxesInput?.checked !== false;
        const showTicks = graphShowTicksInput?.checked !== false;
        const showGrid = graphExportGridInput?.checked !== false;
        svg.querySelectorAll('.grid, .gridlines, .x.grid, .y.grid').forEach(el => el.style.display = showGrid ? '' : 'none');
        svg.querySelectorAll('.x.axis, .y.axis').forEach(axis => {
            axis.style.display = (showGrid || showTicks) ? '' : 'none';
            axis.querySelectorAll('path, line').forEach(mark => mark.style.display = showGrid ? '' : 'none');
            axis.querySelectorAll('text').forEach(text => text.style.display = showTicks ? '' : 'none');
        });
        svg.querySelectorAll('.graph path, path.line, path.fn-line').forEach(path => {
            path.setAttribute('stroke-width', getGraphStrokeWidth());
        });
        addImplicitCurves(svg);
        if (showAxes) addAxisArrows(svg);
    }

    function scheduleFunctionPlot() {
        cancelAnimationFrame(graphPlotFrame);
        graphPlotFrame = requestAnimationFrame(renderFunctionPlot);
    }

    function scheduleGraphDecorations() {
        cancelAnimationFrame(graphDecorateFrame);
        graphDecorateFrame = requestAnimationFrame(decorateFunctionPlot);
    }

    function graphSvgDataUrl(boardElement, transparentBackground = false) {
        const svg = boardElement?.querySelector?.('svg');
        if (!svg) return null;
        decorateFunctionPlot();
        const clone = svg.cloneNode(true);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('width', graphPlotSize.width);
        clone.setAttribute('height', graphPlotSize.height);
        if (!transparentBackground) {
            const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            bg.setAttribute('x', '0');
            bg.setAttribute('y', '0');
            bg.setAttribute('width', '100%');
            bg.setAttribute('height', '100%');
            bg.setAttribute('fill', '#ffffff');
            clone.insertBefore(bg, clone.firstChild);
        }
        if (graphExportGridInput?.checked === false) {
            clone.querySelectorAll('.grid, .gridlines, .x.grid, .y.grid, line.grid, path.grid').forEach(el => el.remove());
            clone.querySelectorAll('line').forEach(line => {
                const opacity = Number(line.getAttribute('opacity') || line.style.opacity || 1);
                const stroke = line.getAttribute('stroke') || '';
                if (opacity < 0.7 || ['#eee', '#e5e7eb', '#ddd', '#ccc'].includes(stroke.toLowerCase())) line.remove();
            });
            clone.querySelectorAll('.x.axis path, .x.axis line, .y.axis path, .y.axis line').forEach(el => el.remove());
        }
        if (graphShowAxesInput?.checked === false) {
            clone.querySelectorAll('.graph-axis-arrow').forEach(el => el.remove());
        }
        if (graphShowTicksInput?.checked === false) {
            clone.querySelectorAll('.x.axis text, .y.axis text').forEach(el => el.remove());
        }
        if (graphExportGridInput?.checked === false && graphShowTicksInput?.checked === false) {
            clone.querySelectorAll('.x.axis, .y.axis').forEach(el => el.remove());
        }
        const svgText = new XMLSerializer().serializeToString(clone);
        const encoded = btoa(unescape(encodeURIComponent(svgText)));
        return `data:image/svg+xml;base64,${encoded}`;
    }

    function insertFunctionPlotObject() {
        const dataUrl = graphSvgDataUrl(functionPlotBoardEl, !!graphTransparentBgInput?.checked);
        if (!dataUrl) return;
        const rect = functionPlotBoardEl.getBoundingClientRect();
        const aspect = rect.width > 0 && rect.height > 0 ? rect.width / rect.height : 1.5;
        const width = Math.max(220, rect.width || 640) / viewport.scale;
        const height = width / aspect;
        const center = screenToWorld(canvasCssSize.width / 2, canvasCssSize.height / 2);
        pushHistory();
        const obj = {
            id: nextObjectId++,
            type: 'graphImage',
            x: center.x - width / 2,
            y: center.y - height / 2,
            width,
            height,
            imageDataUrl: dataUrl,
            expression: getGraphExpressions().join('\n'),
            graphEngine: 'Function Plot',
            graphMode: '2d'
        };
        boardObjects.push(obj);
        selectedIds = new Set([obj.id]);
        clearSelectionFrame();
        selectTool('select');
        renderCanvas();
        closeGraphWorkspace();
    }

    function bindGraphEvents() {
        btnGraphClose?.addEventListener('click', closeGraphWorkspace);
        document.getElementById('btn-graph-reset-view')?.addEventListener('click', resetActiveGraph);
        document.getElementById('btn-insert-2d-graph')?.addEventListener('click', insertFunctionPlotObject);
        graphExpressionInput?.addEventListener('input', scheduleFunctionPlot);
        graphSeriesOptionsEl?.addEventListener('input', (e) => {
            const colorIndex = e.target.dataset.graphColor;
            const styleIndex = e.target.dataset.graphStyle;
            if (colorIndex !== undefined && graphSeriesOptions[colorIndex]) graphSeriesOptions[colorIndex].color = e.target.value;
            if (styleIndex !== undefined && graphSeriesOptions[styleIndex]) graphSeriesOptions[styleIndex].style = e.target.value;
            scheduleFunctionPlot();
        });
        graphSeriesOptionsEl?.addEventListener('change', (e) => {
            const styleIndex = e.target.dataset.graphStyle;
            if (styleIndex !== undefined && graphSeriesOptions[styleIndex]) {
                graphSeriesOptions[styleIndex].style = e.target.value;
                scheduleFunctionPlot();
            }
        });
        graphStrokeWidthInput?.addEventListener('input', () => {
            if (graphStrokeValue) graphStrokeValue.textContent = Number(graphStrokeWidthInput.value).toFixed(1);
            scheduleFunctionPlot();
        });
        graphParamsEl?.addEventListener('input', (e) => {
            const sliderName = e.target.dataset.paramSlider;
            const minName = e.target.dataset.paramMin;
            const maxName = e.target.dataset.paramMax;
            if (sliderName && graphParameters[sliderName]) {
                graphParameters[sliderName].value = Number(e.target.value);
                const valueLabel = graphParamsEl.querySelector(`[data-param-value="${sliderName}"]`);
                if (valueLabel) valueLabel.textContent = Number(graphParameters[sliderName].value).toFixed(2).replace(/\.00$/, '');
            }
            if (minName && graphParameters[minName]) {
                graphParameters[minName].min = Number(e.target.value);
                graphParameters[minName].value = Math.max(graphParameters[minName].min, graphParameters[minName].value);
                renderGraphParameterControls();
            }
            if (maxName && graphParameters[maxName]) {
                graphParameters[maxName].max = Number(e.target.value);
                graphParameters[maxName].value = Math.min(graphParameters[maxName].max, graphParameters[maxName].value);
                renderGraphParameterControls();
            }
            scheduleFunctionPlot();
        });
        graphExportGridInput?.addEventListener('change', scheduleFunctionPlot);
        graphShowAxesInput?.addEventListener('change', scheduleFunctionPlot);
        graphShowTicksInput?.addEventListener('change', scheduleFunctionPlot);
        window.addEventListener('resize', () => {
            if (!graphAppWindow?.hidden) scheduleFunctionPlot();
        });

        document.querySelector('#graph-app-window .app-window-head')?.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;
            const rect = graphAppWindow.getBoundingClientRect();
            graphWindowDrag = {
                pointerId: e.pointerId,
                offsetX: e.clientX - rect.left,
                offsetY: e.clientY - rect.top
            };
            graphAppWindow.setPointerCapture?.(e.pointerId);
        });

        graphAppWindow?.addEventListener('pointermove', (e) => {
            if (!graphWindowDrag || graphWindowDrag.pointerId !== e.pointerId) return;
            const maxLeft = window.innerWidth - graphAppWindow.offsetWidth - 8;
            const maxTop = window.innerHeight - graphAppWindow.offsetHeight - 8;
            const left = Math.max(8, Math.min(maxLeft, e.clientX - graphWindowDrag.offsetX));
            const top = Math.max(8, Math.min(maxTop, e.clientY - graphWindowDrag.offsetY));
            graphAppWindow.style.left = `${left}px`;
            graphAppWindow.style.top = `${top}px`;
        });

        graphAppWindow?.addEventListener('pointerup', (e) => {
            if (graphWindowDrag?.pointerId === e.pointerId) {
                graphAppWindow.releasePointerCapture?.(e.pointerId);
                graphWindowDrag = null;
            }
        });
    }

    appList?.querySelectorAll('.app-row').forEach(row => {
        row.addEventListener('click', () => openGraphApp(row.dataset.app));
    });

    window.GraphApp = {
        open: openGraphApp,
        refreshLanguage
    };
})();

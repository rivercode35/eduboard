function showDebugMessage(msg) {}

// ==============================================================================
// KHỐI 1: TỪ ĐIỂN ĐA NGÔN NGỮ (I18N)
// ==============================================================================
const i18n = {
    vi: {
        file_data: "TỆP & DỮ LIỆU", grid_display: "Hiển thị lưới", system: "HỆ THỐNG", paper_color: "MÀU GIẤY",
        snap_grid: "Bắt dính lưới",
        theme_dark: "Tối", theme_light: "Sáng", export_title: "Xuất file (Export)", file_type: "Định dạng",
        background: "Màu nền", grid: "Hiển thị lưới", transparent_png: "PNG Trong suốt", cancel: "Hủy",
        copy: "Sao chép", download: "Tải xuống", exp_all: "Xuất tất cả", exp_view: "Xuất màn hình hiện tại",
        exp_select: "Xuất theo vùng chọn", tt_import_img: "Chèn Ảnh", tt_import_pdf: "Chèn PDF",
        tt_save_json: "Lưu JSON", tt_load_json: "Mở JSON", tt_export: "Xuất file", tt_grid_dot: "Lưới Điểm (Dot)",
        tt_grid_hor: "Đường Ngang", tt_grid_ver: "Đường Dọc", tt_color_white: "Trắng", tt_color_yellow: "Vàng nhạt",
        tt_color_blue: "Xanh biển nhạt", tt_color_green: "Xanh lá đậm", tt_color_black: "Đen",
        tt_color_custom: "Màu tuỳ chỉnh", tt_select: "Chọn", tt_hand: "Bàn tay", tt_pen: "Bút vẽ",
        tt_eraser: "Cục tẩy", tt_highlight: "Bút dạ quang", tt_laser: "Đèn Laser", tt_shape2d: "Hình 2D",
        hint_highlight: "Giữ Shift để vẽ đường thẳng", hint_select: "Giữ Ctrl để chọn nhiều đối tượng",
        tt_shape3d: "Hình 3D", tt_text: "Chèn Văn bản", tt_stickynote: "Chèn Ghi chú",
        select_mode: "Chế độ chọn:", opt_rect: "Hình chữ nhật", opt_lasso: "Quét tự do (Lasso)",
        opt_solid: "Nét liền", opt_dashed: "Nét đứt", opt_dotted: "Nét chấm", opt_stroke_eraser: "Tẩy theo nét",
        opt_free_eraser: "Tẩy tự do", opt_gap_eraser: "Tẩy ngắt quãng", size: "Kích thước:", fill: "Tô màu nền",
        opacity: "Độ mờ:", border_fill: "Viền & Nền", text_label: "Chữ:", paper_label: "Giấy:",
        after_create: "Sau khi tạo:", create_continuous: "Tiếp tục vẽ", create_select: "Quay về chọn",
        hint_toggle: "Hiển thị gợi ý", math_text_hint: "Mẹo: Text/Note hỗ trợ LaTeX, ví dụ $x^2+y^2=z^2$",
        text_color: "Màu chữ:", note_color: "Màu nền ghi chú:",
        align_left: "Căn trái", align_center: "Căn giữa", align_right: "Căn phải", align_top: "Căn trên",
        align_middle: "Căn giữa (Dọc)", align_bottom: "Căn dưới", fill_opacity: "Độ mờ nền:",
        fill_style: "Kiểu nền", fill_solid: "Đơn sắc", fill_gradient: "Gradient", fill_grid: "Lưới",
        fill_diagonal: "Chéo", fill_checker: "Caro", format_text: "Định dạng chữ",
        tt_apps: "Ứng dụng", tt_fullscreen: "Toàn màn hình", tt_settings: "Cài đặt", tt_zoom_out: "Thu nhỏ",
        tt_zoom_in: "Phóng to", tt_zoom_opts: "Tùy chọn Zoom", tt_undo: "Hoàn tác (Undo)", tt_redo: "Làm lại (Redo)",
        fit_screen: "Vừa màn hình", fit_width: "Vừa chiều ngang", fit_height: "Vừa chiều dọc",
        menu_paste: "Dán", menu_select_all: "Chọn tất cả",
        menu_hide_sidebar: "Ẩn thanh bên", menu_show_sidebar: "Hiện thanh bên",
        menu_hide_topbar: "Ẩn thanh trên", menu_show_topbar: "Hiện thanh trên",
        menu_insert_image: "Chèn ảnh", menu_insert_pdf: "Chèn PDF",
        obj_copy: "Sao chép", obj_paste: "Dán", obj_delete: "Xóa", obj_lock: "Khóa", obj_unlock: "Mở khóa",
        obj_forward: "Đẩy lên 1 lớp", obj_backward: "Đẩy xuống 1 lớp", obj_back: "Đưa xuống dưới cùng", obj_front: "Đưa lên trên cùng",
        obj_duplicate: "Nhân bản", obj_flip_vertical: "Flip dọc", obj_flip_horizontal: "Flip ngang",
        obj_rotate_left: "Quay 90° ngược chiều", obj_rotate_right: "Quay 90° thuận chiều",
        nib_ballpoint: "Bút bi",
        reset_title: "Đặt lại mặc định",
        reset_default_config: "Đặt lại cấu hình gốc",
        hint_pen: "Giữ Shift để vẽ đường thẳng",
        hint_gap_eraser: "Click và kéo để vẽ một vùng bao khép kín (như lasso). Các nét vẽ nằm trong vùng bao này sẽ được tự động chuyển thành nét đứt đều nhau.",

        grid_size_label: "Cỡ ô lưới:",
        help_menu: "Trợ giúp",
        about_author: "Về tác giả",
        about_title: "Về tác giả",
        about_author_label: "Tác giả:",
        about_version_label: "Phiên bản:",
        about_subtitle: "Phần mềm ghi chú bài giảng cho giáo viên Toán",
        about_desc: "Ứng dụng này ra đời từ nhu cầu rất thực tế trong công việc giảng dạy của tôi. Tôi cần một công cụ ghi chú dành cho toán học nhưng không tìm được phần mềm thật sự phù hợp. Tuy nhiên, tôi không phải là lập trình viên và hầu như không có kinh nghiệm phát triển phần mềm. Nhờ sự hỗ trợ của AI, tôi đã từng bước xây dựng (vibe coding) nên ứng dụng này theo đúng nhu cầu của mình. Hy vọng phần mềm sẽ hữu ích và giúp mọi người làm việc, học tập hiệu quả hơn.",
        about_libraries_title: "Thư viện mã nguồn mở"
    },
    en: {
        file_data: "FILE & DATA", grid_display: "GRID DISPLAY", system: "SYSTEM", paper_color: "PAPER COLOR",
        snap_grid: "Snap to grid",
        theme_dark: "Dark", theme_light: "Light", export_title: "Export", file_type: "File type",
        background: "Background", grid: "Grid", transparent_png: "Transparent PNG", cancel: "Cancel",
        copy: "Copy", download: "Download", exp_all: "Export All", exp_view: "Export Current View",
        exp_select: "Export Selection", tt_import_img: "Import Image", tt_import_pdf: "Import PDF",
        tt_save_json: "Save JSON", tt_load_json: "Open JSON", tt_export: "Export", tt_grid_dot: "Dot Grid",
        tt_grid_hor: "Horizontal Lines", tt_grid_ver: "Vertical Lines", tt_color_white: "White",
        tt_color_yellow: "Light Yellow", tt_color_blue: "Light Blue", tt_color_green: "Dark Green",
        tt_color_black: "Black", tt_color_custom: "Custom Color", tt_select: "Select", tt_hand: "Hand (Pan)",
        tt_pen: "Pen", tt_eraser: "Eraser", tt_highlight: "Highlight", tt_laser: "Laser Point",
        hint_pen: "Hold Shift to draw a straight line",
        hint_highlight: "Hold Shift to draw a straight line", hint_select: "Hold Ctrl to select multiple objects",
        tt_shape2d: "2D Shape", tt_shape3d: "3D Shape", tt_text: "Text", tt_stickynote: "Sticky Note",
        select_mode: "Select Mode:", opt_rect: "Rectangle", opt_lasso: "Lasso",
        opt_solid: "Solid", opt_dashed: "Dashed", opt_dotted: "Dotted", opt_stroke_eraser: "Stroke Eraser",
        opt_free_eraser: "Free Eraser", opt_gap_eraser: "Gap Eraser", size: "Size:", fill: "Fill",
        opacity: "Opacity:", border_fill: "Border & Fill", text_label: "Text:", paper_label: "Paper:",
        after_create: "After create:", create_continuous: "Keep drawing", create_select: "Return to Select",
        hint_toggle: "Show hints", math_text_hint: "Text/Note supports LaTeX: type $x^2+y^2=z^2$",
        text_color: "Text color:", note_color: "Note color:",
        align_left: "Align Left", align_center: "Align Center", align_right: "Align Right", align_top: "Align Top",
        align_middle: "Align Middle", align_bottom: "Align Bottom", fill_opacity: "Fill Opacity:",
        fill_style: "Fill style", fill_solid: "Solid", fill_gradient: "Gradient", fill_grid: "Grid",
        fill_diagonal: "Diagonal", fill_checker: "Checker", format_text: "Format text",
        tt_apps: "Applications", tt_fullscreen: "Full Screen", tt_settings: "Settings", tt_zoom_out: "Zoom Out",
        tt_zoom_in: "Zoom In", tt_zoom_opts: "Zoom Options", tt_undo: "Undo", tt_redo: "Redo",
        fit_screen: "Fit to screen", fit_width: "Fit width", fit_height: "Fit height",
        menu_paste: "Paste", menu_select_all: "Select all",
        menu_hide_sidebar: "Hide sidebar", menu_show_sidebar: "Show sidebar",
        menu_hide_topbar: "Hide topbar", menu_show_topbar: "Show topbar",
        menu_insert_image: "Insert image", menu_insert_pdf: "Insert PDF",
        obj_copy: "Copy", obj_paste: "Paste", obj_delete: "Delete", obj_lock: "Lock", obj_unlock: "Unlock",
        obj_forward: "Bring forward", obj_backward: "Send backward", obj_back: "Send to back", obj_front: "Bring to front",
        obj_duplicate: "Duplicate", obj_flip_vertical: "Flip vertical", obj_flip_horizontal: "Flip horizontal",
        obj_rotate_left: "Rotate 90° left", obj_rotate_right: "Rotate 90° right",
        nib_ballpoint: "Ballpoint Pen",
        reset_title: "Reset to defaults",
        reset_default_config: "Reset default configuration",
        hint_gap_eraser: "Click and drag to draw a closed lasso boundary. Solid lines inside this lasso will automatically convert into even dashed lines.",

        grid_size_label: "Grid size:",
        help_menu: "Help",
        about_author: "About me",
        about_title: "About me",
        about_author_label: "Author:",
        about_version_label: "Version:",
        about_subtitle: "Lecture note-taking software for Math teachers",
        about_desc: "This application was born from a very practical need in my teaching work. I needed a note-taking tool for mathematics but couldn't find software that was truly suitable. However, I am not a programmer and have almost no software development experience. Thanks to the support of AI, I have step-by-step built (vibe coding) this application according to my needs. Hope the software will be useful and help everyone work and study more effectively.",
        about_libraries_title: "Open Source Libraries"
    }
};

let currentLang = 'vi';
i18n.vi.layout_1_page_continuous = "1 trang liên tục";
i18n.en.layout_1_page_continuous = "1 Page Continuous";
i18n.vi.layout_single_page = "1 trang";
i18n.en.layout_single_page = "1 Page";
i18n.vi.layout_2_pages_continuous = "2 trang liên tục";
i18n.en.layout_2_pages_continuous = "2 Pages Continuous";
i18n.vi.layout_2_pages = "2 trang";
i18n.en.layout_2_pages = "2 Pages";
i18n.vi.tt_a4_layout = "Bố cục trang A4";
i18n.en.tt_a4_layout = "A4 Page Layout";
i18n.vi.font_size = "Cỡ chữ:";
i18n.en.font_size = "Font size:";
i18n.vi.tt_fill = "Tô màu";
i18n.en.tt_fill = "Fill";
i18n.vi.angle = "Góc:";
i18n.en.angle = "Angle:";
i18n.vi.shape_interpolation_curve = "Đường cong nội suy";
i18n.en.shape_interpolation_curve = "Interpolation Curve";
i18n.vi.hint_shape_interpolation_curve = "Click các điểm nội suy. Nhấn Enter hoặc chuột phải để chốt đường cong.";
i18n.en.hint_shape_interpolation_curve = "Click interpolation points. Press Enter or right-click to finish the curve.";
i18n.vi.arrow_head_mode = "Kiểu mũi tên";
i18n.en.arrow_head_mode = "Arrow head mode";
i18n.vi.arrow_single = "Mũi tên một đầu";
i18n.en.arrow_single = "Single-headed arrow";
i18n.vi.arrow_double = "Mũi tên hai đầu";
i18n.en.arrow_double = "Double-headed arrow";
i18n.vi.interpolation_points = "Điểm nội suy";
i18n.en.interpolation_points = "Interpolation points";
i18n.vi.hide_points = "Ẩn điểm nội suy";
i18n.en.hide_points = "Hide interpolation points";
i18n.vi.show_points = "Hiện điểm nội suy";
i18n.en.show_points = "Show interpolation points";
i18n.vi.shape_free_polygon = "Đa giác";
i18n.en.shape_free_polygon = "Polygon";
i18n.vi.shape_closed_curve = "Đường cong kín";
i18n.en.shape_closed_curve = "Closed Curve";
i18n.vi.hint_shape_free_polygon = "Click các đỉnh đa giác. Enter, chuột phải, hoặc click lại điểm đầu để chốt.";
i18n.en.hint_shape_free_polygon = "Click polygon vertices. Press Enter, right-click, or click the first point to finish.";
i18n.vi.hint_shape_closed_curve = "Click các điểm đường cong. Enter, chuột phải, hoặc click lại điểm đầu để chốt.";
i18n.en.hint_shape_closed_curve = "Click curve points. Press Enter, right-click, or click the first point to finish.";
i18n.vi.graph_tool = "Vẽ đồ thị";
i18n.en.graph_tool = "Graph Plotter";
i18n.vi.graph_2d = "Đồ thị";
i18n.en.graph_2d = "Graph";
i18n.vi.random_name = "G\u1ECDi t\u00EAn ng\u1EABu nhi\u00EAn";
i18n.en.random_name = "Random name";
i18n.vi.timer_app = "B\u1EA5m gi\u1EDD";
i18n.en.timer_app = "Timer";
i18n.vi.graph_expression = "Nhập biểu thức";
i18n.en.graph_expression = "Enter expression";
i18n.vi.insert_graph = "Thêm vào bảng vẽ";
i18n.en.insert_graph = "Add to board";
i18n.vi.graph_reset_view = "Góc nhìn mặc định";
i18n.en.graph_reset_view = "Default view";
i18n.vi.graph_stroke_width = "Độ dày nét";
i18n.en.graph_stroke_width = "Stroke width";
i18n.vi.graph_transparent_bg = "Nền trong suốt";
i18n.en.graph_transparent_bg = "Transparent background";
i18n.vi.graph_grid = "Lưới đồ thị";
i18n.en.graph_grid = "Grid";
i18n.vi.graph_axes = "Trục tọa độ";
i18n.en.graph_axes = "Coordinate axes";
i18n.vi.graph_ticks = "Số tọa độ";
i18n.en.graph_ticks = "Coordinates";
i18n.vi.graph_export_image = "Xuất ảnh";
i18n.en.graph_export_image = "Export image";
i18n.vi.graph_solid = "Liền";
i18n.en.graph_solid = "Solid";
i18n.vi.graph_dashed = "Đứt";
i18n.en.graph_dashed = "Dashed";
i18n.vi.graph_dotted = "Chấm";
i18n.en.graph_dotted = "Dotted";
i18n.vi.graph_param = "Tham số";
i18n.en.graph_param = "Parameter";
i18n.vi.graph_param_min = "Nhỏ nhất";
i18n.en.graph_param_min = "Min";
i18n.vi.graph_param_max = "Lớn nhất";
i18n.en.graph_param_max = "Max";
Object.assign(i18n.vi, {
    shape_line: "Đoạn thẳng",
    shape_arrow: "Mũi tên",
    shape_triangle: "Tam giác",
    shape_isosceles: "Tam giác<br>cân - đều",
    shape_rectangle: "HCN<br>Hình vuông",
    shape_parallelogram: "HBH<br>Hình thoi",
    shape_circle_center: "Đường tròn<br>tâm I qua A",
    shape_circle_3pts: "Đường tròn<br>ngoại tiếp",
    shape_inscribed_circle: "Đường tròn nội tiếp",
    shape_circle_tangent: "Tiếp tuyến",
    shape_parallel_line: "Đường<br>song song",
    shape_perpendicular_line: "Đường vuông góc",
    workspace_area: "Vùng làm việc",
    ws_infinite: "Vô cực",
    ws_a4: "Trang A4",
    page_manager_title: "Danh sách trang",
    confirm_delete_page: "Bạn có chắc chắn muốn xóa trang này không?",
    shape_ellipse: "Elip<br>2 tiêu điểm",
    customize_shapes: "Tùy chỉnh",
    customize_shapes_title: "Tùy chỉnh công cụ",
    customize_shapes_desc: "Kéo thả để sắp xếp thứ tự hiển thị, tích chọn để hiện hoặc ẩn công cụ.",
    btn_save: "Lưu cấu hình",
    btn_reset: "Mặc định",
    shape_free_ellipse: "Elip - Tròn",
    shape_half_ellipse: "1/2<br>Elip - Tròn",
    shape_sector: "Hình quạt",
    shape_midpoint: "Trung điểm hoặc tâm",
    shape_central_symmetry: "Đối xứng tâm",
    shape_axial_symmetry: "Đối xứng trục",
    shape_perpendicular_bisector: "Trung trực",
    shape_angle_bisector: "Phân giác",
    shape_brace: "Ngoặc nhọn",
    shape_parabola3: "Parabol<br>qua 3 điểm",
    shape_rectangular_prism: "Hình hộp",
    shape_parallelepiped: "Hình hộp nghiêng",
    shape_cone: "Hình nón",
    shape_triangular_prism: "Lăng trụ tam giác",
    shape_sphere: "Hình cầu",
    shape_half_sphere: "1/2 Hình cầu",
    shape_cylinder: "Hình trụ",
    shape_truncated_pyramid: "Hình chóp cụt",
    shape_truncated_cone: "Hình nón cụt",
    hint_shape_line: "Click và kéo thả. Giữ Shift để vẽ đường thẳng ngang (hoặc đứng).",
    hint_shape_arrow: "Click và kéo thả. Giữ Shift để vẽ ngang hoặc dọc. Chọn 1 đầu/2 đầu trên thanh công cụ.",
    hint_shape_triangle: "Click 3 điểm để tạo tam giác.",
    hint_shape_isosceles: "Click cạnh đáy, di chuột chọn phía đỉnh. Giữ Shift: tam giác đều.",
    hint_shape_rectangle: "Kéo theo đường chéo. Giữ Shift: hình vuông.",
    hint_shape_parallelogram: "Click 3 điểm để tạo hình bình hành. Giữ Shift: hình thoi.",
    hint_shape_circle_center: "Click tâm, di chuột chọn bán kính, click để tạo.",
    hint_shape_circle_3pts: "Click 3 điểm mà đường tròn đi qua (hoặc click trực tiếp lên một tam giác đã vẽ).",
    hint_shape_inscribed_circle: "Click 3 đỉnh tam giác (hoặc click trực tiếp lên một tam giác đã vẽ) để vẽ đường tròn nội tiếp.",
    hint_shape_circle_tangent: "Click điểm [1] ngoài đường tròn, click đường tròn để vẽ tiếp tuyến.",
    hint_shape_parallel_line: "Click đường thẳng có sẵn (hoặc click 2 điểm) rồi chọn điểm đi qua để vẽ đường song song.",
    hint_shape_perpendicular_line: "Click đường thẳng có sẵn (hoặc click 2 điểm) rồi chọn điểm đi qua để vẽ đường vuông góc.",
    hint_shape_ellipse: "Click 2 tiêu điểm, click điểm nằm trên elip.",
    hint_customize_shapes: "Click để tùy chỉnh ẩn hiện và sắp xếp thứ tự các công cụ 2D.",
    hint_shape_free_ellipse: "Click điểm đầu, di chuột theo khung. Giữ Shift: hình tròn.",
    hint_shape_half_ellipse: "Click 2 đỉnh, di chuột chọn độ cong. Giữ Shift: nửa đường tròn.",
    hint_shape_sector: "Click tâm, click bán kính, di chuột chọn góc quay.",
    hint_shape_midpoint: "Kéo từ điểm 1 đến điểm 2 để tạo trung điểm (hoặc click trực tiếp lên đường tròn để tìm tâm).",
    hint_shape_central_symmetry: "Click điểm cần đối xứng, click tâm đối xứng để tạo điểm ảnh.",
    hint_shape_axial_symmetry: "Click điểm cần đối xứng, rồi click 2 điểm để xác định trục.",
    hint_shape_perpendicular_bisector: "Kéo từ điểm 1 đến điểm 2 để tạo đường trung trực.",
    hint_shape_angle_bisector: "Click đỉnh, click cạnh thứ nhất, click cạnh thứ hai để tạo tia phân giác.",
    hint_shape_brace: "Kéo như đường thẳng để vẽ ngoặc nhọn.",
    hint_shape_parabola3: "Click 3 điểm để tạo parabol đi qua cả 3 điểm.",
    hint_shape_rectangular_prism: "Kéo thả để tạo hình hộp. Khi sửa: kéo tự do các điểm neo [1], [2], [3], [4] để chỉnh hình dạng.",
    hint_shape_parallelepiped: "Kéo thả để tạo hình hộp nghiêng. Khi sửa: kéo tự do các điểm neo để chỉnh hình dạng.",
    hint_shape_cone: "Kéo thả để vẽ hình nón. Thay đổi kích thước bằng cách kéo các ô trên khung chọn.",
    hint_shape_triangular_prism: "Kéo thả để vẽ hình lăng trụ. Khi sửa: kéo các điểm neo [1], [2], [3], [4] để chỉnh hình dạng.",
    hint_shape_sphere: "Kéo thả để vẽ hình cầu.",
    hint_shape_half_sphere: "Kéo thả để vẽ 1/2 hình cầu.",
    hint_shape_cylinder: "Kéo thả để vẽ hình trụ. Thay đổi kích thước bằng khung chọn.",
    hint_shape_truncated_pyramid: "Kéo thả để vẽ hình chóp cụt. Thay đổi kích thước bằng khung chọn.",
    hint_shape_truncated_cone: "Kéo thả để vẽ hình nón cụt. Thay đổi kích thước bằng khung chọn.",
    customize_shapes3d: "Tùy chỉnh 3D",
    customize_shapes3d_title: "Tùy chỉnh công cụ 3D",
    customize_shapes3d_desc: "Kéo thả để sắp xếp thứ tự hiển thị, tích chọn để hiện hoặc ẩn công cụ 3D.",
    hint_customize_shapes3d: "Click để tùy chỉnh ẩn hiện và sắp xếp thứ tự các công cụ 3D."
});

Object.assign(i18n.en, {
    shape_line: "Line",
    shape_arrow: "Arrow",
    shape_triangle: "Triangle",
    shape_isosceles: "Isosceles -<br>Equilateral",
    shape_rectangle: "Rectangle<br>Square",
    shape_parallelogram: "Parallelogram<br>Rhombus",
    shape_circle_center: "Circle<br>center I via A",
    shape_circle_3pts: "Circle<br>by 3 points",
    shape_inscribed_circle: "Inscribed Circle",
    shape_circle_tangent: "Tangent",
    shape_parallel_line: "Parallel<br>Line",
    shape_perpendicular_line: "Perpendicular Line",
    workspace_area: "Workspace",
    ws_infinite: "Infinite",
    ws_a4: "A4 Pages",
    page_manager_title: "Pages list",
    confirm_delete_page: "Are you sure you want to delete this page?",
    shape_ellipse: "Ellipse<br>2 Foci",
    customize_shapes: "Customize",
    customize_shapes_title: "Customize Tools",
    customize_shapes_desc: "Drag and drop to reorder, check to show or uncheck to hide tools.",
    btn_save: "Save Config",
    btn_reset: "Reset",
    shape_free_ellipse: "Ellipse - Circle",
    shape_half_ellipse: "1/2<br>Ellipse - Circle",
    shape_sector: "Sector",
    shape_midpoint: "Midpoint or Center",
    shape_central_symmetry: "Central symmetry",
    shape_axial_symmetry: "Axial symmetry",
    shape_perpendicular_bisector: "Perpendicular<br>bisector",
    shape_angle_bisector: "Angle bisector",
    shape_brace: "Brace",
    shape_parabola3: "Parabola<br>by 3 points",
    shape_rectangular_prism: "Box",
    shape_parallelepiped: "Slanted Box",
    shape_cone: "Cone",
    shape_triangular_prism: "Triangular Prism",
    shape_sphere: "Sphere",
    shape_half_sphere: "1/2 Sphere",
    shape_cylinder: "Cylinder",
    shape_truncated_pyramid: "Truncated Pyramid",
    shape_truncated_cone: "Truncated Cone",
    hint_shape_line: "Click and drag. Hold Shift to draw a horizontal (or vertical) line.",
    hint_shape_arrow: "Click and drag. Hold Shift to draw horizontally or vertically. Pick single/double head in the toolbar.",
    hint_shape_triangle: "Click 3 points to create a triangle.",
    hint_shape_isosceles: "Click the base, move to choose the apex side. Hold Shift for equilateral.",
    hint_shape_rectangle: "Draw by diagonal. Hold Shift for square.",
    hint_shape_parallelogram: "Click 3 points. Hold Shift for rhombus.",
    hint_shape_circle_center: "Click center, move for radius, click to create.",
    hint_shape_circle_3pts: "Click 3 points on the circle (or click directly on an existing triangle).",
    hint_shape_inscribed_circle: "Click 3 triangle vertices (or click directly on an existing triangle) to draw the inscribed circle.",
    hint_shape_circle_tangent: "Click point [1] outside the circle, click the circle to draw the tangent.",
    hint_shape_parallel_line: "Click an existing line (or 2 points) and then click a point to draw the parallel line.",
    hint_shape_perpendicular_line: "Click an existing line (or 2 points) and then click a point to draw the perpendicular line.",
    hint_shape_ellipse: "Click 2 foci, then a point on the ellipse.",
    hint_customize_shapes: "Click to customize visibility and ordering of 2D shape tools.",
    hint_shape_free_ellipse: "Click start, move by bounding box. Hold Shift for circle.",
    hint_shape_half_ellipse: "Click 2 endpoints, move for curve. Hold Shift for semicircle.",
    hint_shape_sector: "Click center, click radius, move for sweep angle.",
    hint_shape_midpoint: "Drag from point 1 to point 2 to create the midpoint (or click directly on a circle to get its center).",
    hint_shape_central_symmetry: "Click the source point, then click the center to create its symmetric point.",
    hint_shape_axial_symmetry: "Click the source point, then click 2 points to define the mirror axis.",
    hint_shape_perpendicular_bisector: "Drag from point 1 to point 2 to create the perpendicular bisector.",
    hint_shape_angle_bisector: "Click vertex, click the first side, then click the second side to create the angle bisector.",
    hint_shape_brace: "Drag like a line to draw a brace.",
    hint_shape_parabola3: "Click 3 points to create a parabola through them.",
    hint_shape_rectangular_prism: "Drag to create a box. When editing: drag anchors [1], [2], [3], [4] freely to adjust shape.",
    hint_shape_parallelepiped: "Drag to create a slanted box. When editing: drag anchors freely.",
    hint_shape_cone: "Drag to create a cone. Resize by pulling the selection frame handles.",
    hint_shape_triangular_prism: "Drag to create a triangular prism. When editing: drag anchors [1], [2], [3], [4] to adjust shape.",
    hint_shape_sphere: "Drag to create a sphere.",
    hint_shape_half_sphere: "Drag to create a half sphere.",
    hint_shape_cylinder: "Drag to create a cylinder. Resize it with the selection frame.",
    hint_shape_truncated_pyramid: "Drag to create a truncated pyramid. Resize it with the selection frame.",
    hint_shape_truncated_cone: "Drag to create a truncated cone. Resize it with the selection frame.",
    customize_shapes3d: "Customize 3D",
    customize_shapes3d_title: "Customize 3D Tools",
    customize_shapes3d_desc: "Drag and drop to reorder, check to show or uncheck to hide 3D tools.",
    hint_customize_shapes3d: "Click to customize visibility and ordering of 3D shape tools."
});

const platformInfo = `${navigator.userAgentData?.platform || ''} ${navigator.platform || ''} ${navigator.userAgent || ''}`;
const isMacPlatform = /Mac|iPhone|iPad|iPod/i.test(platformInfo);
const primaryShortcutLabel = isMacPlatform ? 'Cmd' : 'Ctrl';
const activeShapeIndicator = document.getElementById('active-shape-indicator');

function isPrimaryShortcut(e) {
    return isMacPlatform ? e.metaKey : e.ctrlKey;
}

function updateLanguage() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => { if (i18n[currentLang][el.getAttribute('data-i18n')]) el.innerHTML = i18n[currentLang][el.getAttribute('data-i18n')]; });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { if (i18n[currentLang][el.getAttribute('data-i18n-title')]) el.title = i18n[currentLang][el.getAttribute('data-i18n-title')]; });
    updateShortcutModifierLabels();
    syncActiveShapeIndicator();
    updateSnapGridButton();
    window.GraphApp?.refreshLanguage?.();
    syncRandomNameApp();
    syncTimerApp();
    updateTooltipsWithShortcuts();
}

function updateShortcutModifierLabels() {
    const isMac = isMacPlatform;
    document.querySelectorAll('kbd').forEach(key => {
        const txt = key.textContent.trim().toLowerCase();
        if (txt === 'ctrl' || txt === 'cmd') {
            key.textContent = isMac ? 'Cmd' : 'Ctrl';
        } else if (txt === 'alt' || txt === 'opt' || txt === 'alt/⌥' || txt === 'alt / ⌥') {
            key.textContent = isMac ? 'Opt' : 'Alt';
        }
    });

    const kbdFullscreen = document.getElementById('kbd-fullscreen');
    if (kbdFullscreen) {
        kbdFullscreen.textContent = isMac ? 'Ctrl+Cmd+F' : 'F11';
    }

    const topbarToggle = document.getElementById('btn-toggle-topbar');
    if (topbarToggle) {
        const label = currentLang === 'vi' ? 'Thu gọn / Mở rộng' : 'Collapse / Expand';
        topbarToggle.title = `${label} (${primaryShortcutLabel}+M)`;
    }
}

function updateTooltipsWithShortcuts() {
    const isMac = isMacPlatform;
    const prim = isMac ? 'Cmd' : 'Ctrl';
    const alt = isMac ? 'Opt' : 'Alt';
    
    // Define tool shortcuts
    const sidebarShortcuts = {
        'select': 'V',
        'hand': 'H',
        'pen': 'P',
        'eraser': 'E',
        'fill': 'F',
        'highlight': 'L',
        'laser': 'K',
        'shape2d': 'Shift+2',
        'shape3d': 'Shift+3',
        'text': 'T',
        'stickynote': 'N'
    };

    // Update sidebar tool titles
    document.querySelectorAll('.sidebar [data-tool]').forEach(btn => {
        const tool = btn.getAttribute('data-tool');
        const shortcut = sidebarShortcuts[tool];
        if (shortcut) {
            // Get base title from i18n
            const i18nKey = btn.getAttribute('data-i18n-title');
            let baseTitle = btn.title || '';
            if (i18nKey && i18n[currentLang][i18nKey]) {
                baseTitle = i18n[currentLang][i18nKey];
            }
            btn.title = `${baseTitle} (${shortcut})`;
        }
    });

    // Update topbar / zoom / layout / undo / redo etc.
    const otherShortcuts = [
        { id: 'btn-undo', shortcut: `${prim}+Z` },
        { id: 'btn-redo', shortcut: `${prim}+Shift+Z` },
        { id: 'btn-applications', shortcut: 'A' },
        { id: 'btn-fullscreen', shortcut: isMac ? 'Ctrl+Cmd+F' : 'F11' },
        { id: 'btn-toggle-settings', shortcut: 'S' },
        { id: 'btn-save-json', shortcut: `${prim}+S` },
        { id: 'btn-load-json', shortcut: `${prim}+O` },
        { id: 'btn-theme-toggle', shortcut: `${alt}+T` },
        { id: 'btn-lang-toggle', shortcut: `${alt}+L` },
        { id: 'btn-help-trigger', shortcut: 'I' },
        { id: 'btn-add-page', shortcut: `${prim}+N` }
    ];

    otherShortcuts.forEach(item => {
        const btn = document.getElementById(item.id);
        if (btn) {
            const i18nKey = btn.getAttribute('data-i18n-title');
            let baseTitle = btn.title || '';
            if (i18nKey && i18n[currentLang][i18nKey]) {
                baseTitle = i18n[currentLang][i18nKey];
            } else if (item.id === 'btn-theme-toggle') {
                const isDark = document.body.classList.contains('dark-mode');
                baseTitle = isDark ? (currentLang === 'vi' ? 'Giao diện sáng' : 'Light Theme') : (currentLang === 'vi' ? 'Giao diện tối' : 'Dark Theme');
            } else if (item.id === 'btn-lang-toggle') {
                baseTitle = currentLang === 'vi' ? 'Đổi ngôn ngữ' : 'Change Language';
            } else if (item.id === 'btn-help-trigger') {
                baseTitle = currentLang === 'vi' ? 'Trợ giúp' : 'Help';
            }
            btn.title = `${baseTitle} (${item.shortcut})`;
        }
    });

    // Update toggle topbar title dynamically based on language
    const topbarToggle = document.getElementById('btn-toggle-topbar');
    if (topbarToggle) {
        const label = currentLang === 'vi' ? 'Thu gọn / Mở rộng' : 'Collapse / Expand';
        topbarToggle.title = `${label} (${prim}+M)`;
    }
}

// ==============================================================================
// KHỐI 2: KHỞI TẠO CANVAS CƠ BẢN
// ==============================================================================
const canvas = document.getElementById('main-canvas');
canvas?.setAttribute('tabindex', '0');
let ctx = canvas.getContext('2d');
let canvasDpr = 1;
let canvasCssSize = { width: window.innerWidth, height: window.innerHeight };
let dprMediaQuery = null;
let dprChangeHandler = null;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvasCssSize = {
        width: rect.width || window.innerWidth,
        height: rect.height || window.innerHeight
    };
    canvasDpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvasCssSize.width * canvasDpr);
    canvas.height = Math.round(canvasCssSize.height * canvasDpr);
    if (window.whiteboardReady) {
        refreshActiveTextEditor();
        renderCanvas();
        updateEraserCursor(lastMouseScreen);
    }
}
window.addEventListener('resize', resizeCanvas);
window.visualViewport?.addEventListener('resize', resizeCanvas);
resizeCanvas();

function watchPixelRatio() {
    if (dprMediaQuery && dprChangeHandler) {
        if (dprMediaQuery.removeEventListener) dprMediaQuery.removeEventListener('change', dprChangeHandler);
        else dprMediaQuery.removeListener?.(dprChangeHandler);
    }
    dprMediaQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    dprChangeHandler = () => {
        resizeCanvas();
        watchPixelRatio();
    };
    if (dprMediaQuery.addEventListener) dprMediaQuery.addEventListener('change', dprChangeHandler);
    else dprMediaQuery.addListener?.(dprChangeHandler);
}
watchPixelRatio();

let activeTool = 'pen';
let previousToolBeforeExport = null;
let activeShape2d = 'line';
let activeShape3d = 'rectangularPrism';
let hoveredTriangle = null;
let hoveredCircle = null;
let hoveredLine = null;
let workspaceMode = 'infinite'; // 'infinite', 'a4'
let pages = [
    {
        id: 1,
        isLandscape: false,
        boardObjects: [],
        undoStack: [],
        redoStack: []
    }
];
let currentPageIndex = 0;
let a4LayoutMode = '1-page-continuous'; // '1-page-continuous', 'single-page', '2-pages-continuous', '2-pages'
let lastPageSwitchTime = 0;
const PAGE_SWITCH_COOLDOWN = 500;
let wasDrawingBeforeSuspension = false;
let viewport = { x: 0, y: 0, scale: 1 };
let a4ZoomReferenceScale = 1;
let GRID_SIZE = 40;
const PERPENDICULAR_BISECTOR_DEFAULT_GRID_CELLS = 10;
const USER_PREFS_STORAGE_KEY = 'eduboard:user-preferences';
const APP_CONFIG_STORAGE_KEY = 'eduboard:app-config';
const DEFAULT_SHAPE_FILL_PALETTE = ['#cccccc', '#FFF9C4', '#E3F2FD', '#E8F5E9'];
const DEFAULT_TEXT_BG_PALETTE = ['#FFF9C4', '#E3F2FD', '#E8F5E9', '#FCE4EC'];
const DEFAULT_STROKE_PALETTES = {
    pen: ['#111111', '#3498db', '#e74c3c', '#9b59b6', '#2ecc71'],
    highlight: ['#f1c40f', '#2ecc71', '#3498db', '#e74c3c', '#ff66cc'],
    laser: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'],
    shape: ['#111111', '#3498db', '#e74c3c', '#9b59b6', '#2ecc71'],
    bucketFill: ['#e74c3c', '#3498db', '#2ecc71', '#111111', '#ffffff'],
    text: ['#111111', '#3498db', '#e74c3c', '#9b59b6', '#2ecc71'],
    note: ['#111111', '#3498db', '#e74c3c', '#9b59b6', '#2ecc71']
};
const CREATE_MODE_CONTINUOUS = 'continuous';
const CREATE_MODE_SELECT = 'select';
const FIXED_FRAME_3D_SHAPES = new Set(['cone', 'cylinder', 'truncatedPyramid', 'truncatedCone']);
const DEFAULT_CREATION_MODES = {
    shape2d: {
        line: CREATE_MODE_CONTINUOUS,
        arrow: CREATE_MODE_CONTINUOUS,
        triangle: CREATE_MODE_SELECT,
        isosceles: CREATE_MODE_SELECT,
        rectangle: CREATE_MODE_SELECT,
        parallelogram: CREATE_MODE_SELECT,
        circleCenter: CREATE_MODE_SELECT,
        circle3: CREATE_MODE_SELECT,
        inscribedCircle: CREATE_MODE_SELECT,
        circleTangent: CREATE_MODE_SELECT,
        parallelLine: CREATE_MODE_SELECT,
        perpendicularLine: CREATE_MODE_SELECT,
        ellipse: CREATE_MODE_SELECT,
        freeEllipse: CREATE_MODE_SELECT,
        halfEllipse: CREATE_MODE_SELECT,
        sector: CREATE_MODE_SELECT,
        midpoint: CREATE_MODE_SELECT,
        centralSymmetry: CREATE_MODE_SELECT,
        axialSymmetry: CREATE_MODE_SELECT,
        perpendicularBisector: CREATE_MODE_SELECT,
        angleBisector: CREATE_MODE_SELECT,
        brace: CREATE_MODE_SELECT,
        parabola3: CREATE_MODE_SELECT,
        interpolationCurve: CREATE_MODE_SELECT,
        freePolygon: CREATE_MODE_SELECT,
        closedCurve: CREATE_MODE_SELECT
    },
    shape3d: {
        rectangularPrism: CREATE_MODE_SELECT,
        cone: CREATE_MODE_SELECT,
        triangularPrism: CREATE_MODE_SELECT,
        sphere: CREATE_MODE_SELECT,
        halfSphere: CREATE_MODE_SELECT,
        cylinder: CREATE_MODE_SELECT,
        truncatedPyramid: CREATE_MODE_SELECT,
        truncatedCone: CREATE_MODE_SELECT
    },
    text: {
        text: CREATE_MODE_SELECT,
        note: CREATE_MODE_SELECT
    }
};

function mergeCreationModes(saved = {}) {
    return {
        shape2d: { ...DEFAULT_CREATION_MODES.shape2d, ...(saved.shape2d || {}) },
        shape3d: { ...DEFAULT_CREATION_MODES.shape3d, ...(saved.shape3d || {}) },
        text: { ...DEFAULT_CREATION_MODES.text, ...(saved.text || {}) }
    };
}

function sanitizeTextBgPalette(palette) {
    const list = Array.isArray(palette) ? palette : [];
    const normalized = list.filter(isHexColor).slice(0, 4);
    return [...normalized, ...DEFAULT_TEXT_BG_PALETTE.slice(normalized.length)];
}

function loadUserPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(USER_PREFS_STORAGE_KEY) || '{}');
        return {
            creationModes: mergeCreationModes(saved.creationModes),
            snapToGrid: false, // Mặc định luôn luôn tắt khi bắt đầu phiên làm việc mới
            shapeFillPalette: sanitizeShapeFillPalette(saved.shapeFillPalette),
            strokePalettes: sanitizeStrokePalettes(saved.strokePalettes),
            textBgPalette: sanitizeTextBgPalette(saved.textBgPalette)
        };
    } catch {
        return {
            creationModes: mergeCreationModes(),
            snapToGrid: false,
            shapeFillPalette: [...DEFAULT_SHAPE_FILL_PALETTE],
            strokePalettes: sanitizeStrokePalettes(),
            textBgPalette: [...DEFAULT_TEXT_BG_PALETTE]
        };
    }
}

let userPreferences = loadUserPreferences();

function persistUserPreferences() {
    try {
        localStorage.setItem(USER_PREFS_STORAGE_KEY, JSON.stringify(userPreferences));
    } catch {
        // Storage can be unavailable in private or embedded contexts.
    }
}

function applyUserPreferences(preferences = {}) {
    userPreferences = {
        ...userPreferences,
        ...preferences,
        creationModes: mergeCreationModes(preferences.creationModes || userPreferences.creationModes),
        snapToGrid: !!(preferences.snapToGrid ?? userPreferences.snapToGrid),
        shapeFillPalette: sanitizeShapeFillPalette(preferences.shapeFillPalette ?? userPreferences.shapeFillPalette),
        strokePalettes: sanitizeStrokePalettes(preferences.strokePalettes ?? userPreferences.strokePalettes),
        textBgPalette: sanitizeTextBgPalette(preferences.textBgPalette ?? userPreferences.textBgPalette)
    };
    persistUserPreferences();
    syncCreationModeControls();
    updateSnapGridButton();
    syncShapeFillPaletteDots();
    syncStrokePaletteDots();
    syncTextBgPaletteDots();
}

function setRangeGroupValue(selector, groupIndex, value) {
    const group = document.querySelectorAll(`${selector} .range-group`)[groupIndex];
    if (!group) return;
    group.querySelectorAll('input[type="range"], input[type="number"]').forEach(input => {
        input.value = String(value);
    });
}

function setButtonGroupValue(selector, value) {
    document.querySelectorAll(`${selector} button`).forEach(button => {
        button.classList.toggle('active', button.dataset.val === value);
    });
}

function setControlGroupPalette(selector, groupIndex, colors, activeIndex = 0) {
    const group = document.querySelectorAll(`${selector} .control-group`)[groupIndex];
    if (!group) return;
    const dots = [...group.querySelectorAll('.color-dot:not([data-transparent="true"]):not([data-fill="none"])')];
    dots.forEach((dot, index) => {
        if (colors[index]) dot.style.background = colors[index];
        dot.classList.toggle('active', index === activeIndex);
    });
    group.querySelectorAll('.color-dot[data-transparent="true"], .color-dot[data-fill="none"]').forEach(dot => {
        dot.classList.toggle('active', activeIndex < 0);
    });
    const custom = group.querySelector('.custom-color');
    if (custom && colors[activeIndex]) custom.value = colors[activeIndex];
}

function setSelectValue(selector, value) {
    const select = document.querySelector(selector);
    if (select) select.value = value;
}

function setFillStyleValue(selector, value) {
    document.querySelectorAll(`${selector} .shape-fill-style-menu button`).forEach(button => {
        button.classList.toggle('active', button.dataset.val === value);
    });
}

function getFactoryDefaultPreferences() {
    return {
        creationModes: mergeCreationModes({
            shape2d: Object.fromEntries(Object.keys(DEFAULT_CREATION_MODES.shape2d).map(key => [key, CREATE_MODE_SELECT])),
            shape3d: Object.fromEntries(Object.keys(DEFAULT_CREATION_MODES.shape3d).map(key => [key, CREATE_MODE_SELECT])),
            text: { text: CREATE_MODE_SELECT, note: CREATE_MODE_SELECT }
        }),
        snapToGrid: false,
        shapeFillPalette: [...DEFAULT_SHAPE_FILL_PALETTE],
        strokePalettes: sanitizeStrokePalettes(),
        textBgPalette: [...DEFAULT_TEXT_BG_PALETTE]
    };
}

function applyFactoryDefaultConfig(options = {}) {
    const { persist = true, allowWorkspaceReset = false } = options;

    currentLang = 'vi';
    document.body.classList.remove('dark-mode', 'paper-yellow', 'paper-blue', 'paper-green', 'paper-black');
    document.body.style.removeProperty('--canvas-bg');
    document.body.style.removeProperty('--grid-color');
    document.getElementById('custom-canvas-bg') && (document.getElementById('custom-canvas-bg').value = '#ffffff');

    applyUserPreferences(getFactoryDefaultPreferences());
    activeShape2d = 'line';
    activeShape3d = 'rectangularPrism';

    setControlGroupPalette('#tb-pen', 0, DEFAULT_STROKE_PALETTES.pen, 0);
    setRangeGroupValue('#tb-pen', 0, 5);
    setButtonGroupValue('#tb-pen .stroke-style-group', 'solid');
    penConfig = { color: '#111111', size: 5, dash: null, lineCap: 'round', style: 'solid', nib: 'ballpoint' };

    setButtonGroupValue('#tb-eraser .eraser-mode-group', 'stroke');
    setButtonGroupValue('#tb-eraser .eraser-shape-group', 'circle');
    setRangeGroupValue('#tb-eraser', 0, 5);

    setControlGroupPalette('#tb-fill', 0, DEFAULT_STROKE_PALETTES.bucketFill, 0);
    setFillStyleValue('#bucket-fill-style-picker', 'solid');
    setRangeGroupValue('#tb-fill', 0, 50);
    setRangeGroupValue('#tb-fill', 1, 0);

    setControlGroupPalette('#tb-highlight', 0, DEFAULT_STROKE_PALETTES.highlight, 0);
    setRangeGroupValue('#tb-highlight', 0, 30);
    setButtonGroupValue('#tb-highlight .stroke-style-group', 'solid');

    setControlGroupPalette('#tb-laser', 0, DEFAULT_STROKE_PALETTES.laser, 0);
    setRangeGroupValue('#tb-laser', 0, 5);

    setControlGroupPalette('#tb-shape', 0, DEFAULT_STROKE_PALETTES.shape, 0);
    setRangeGroupValue('#tb-shape', 0, 3);
    setButtonGroupValue('#tb-shape .stroke-style-group', 'solid');
    setButtonGroupValue('#tb-shape .arrow-head-option', 'single');
    setSelectValue('#shape-point-style-select', 'circle');

    setControlGroupPalette('#tb-text', 0, DEFAULT_STROKE_PALETTES.text, 0);
    setSelectValue('#tb-text select', 'Noto Serif');
    setRangeGroupValue('#tb-text', 0, 24);
    setControlGroupPalette('#tb-text', 1, DEFAULT_TEXT_BG_PALETTE, -1);
    setRangeGroupValue('#tb-text', 1, 100);

    setControlGroupPalette('#tb-stickynote', 0, DEFAULT_STROKE_PALETTES.note, 0);
    setSelectValue('#tb-stickynote select', 'Noto Serif');
    setRangeGroupValue('#tb-stickynote', 0, 24);
    setControlGroupPalette('#tb-stickynote', 1, ['#ffff88', '#ffcce6', '#ccffcc', '#ccccff', '#ffcc99'], 0);

    GRID_SIZE = 40;
    if (gridSizeSlider) gridSizeSlider.value = 40;
    if (gridSizeVal) gridSizeVal.innerText = '40px';
    gridDot?.classList.remove('active');
    gridHor?.classList.add('active');
    gridVer?.classList.add('active');
    viewport = { x: 0, y: 0, scale: 1 };

    if (workspaceMode !== 'infinite') {
        try { localStorage.setItem('eduboard:workspace-mode', 'infinite'); } catch (e) {}
        if (allowWorkspaceReset && boardObjects.length === 0) executeWorkspaceModeChange('infinite');
    } else {
        document.querySelectorAll('[data-ws]').forEach(btn => btn.classList.toggle('active', btn.dataset.ws === 'infinite'));
    }

    selectTool('pen');
    syncCreationModeControls();
    syncActiveShapeIndicator();
    updateLanguageButton();
    updateLanguage();
    updateThemeButton();
    updateSnapGridButton();
    updateGridDisplay();
    updateZoomLabel();
    renderCanvas();

    if (persist) persistAppConfig();
}

function getCreationMode(scope, item) {
    return userPreferences.creationModes?.[scope]?.[item] || DEFAULT_CREATION_MODES[scope]?.[item] || CREATE_MODE_SELECT;
}

function setCreationMode(scope, item, mode) {
    if (![CREATE_MODE_CONTINUOUS, CREATE_MODE_SELECT].includes(mode)) return;
    if (!userPreferences.creationModes[scope]) userPreferences.creationModes[scope] = {};
    userPreferences.creationModes[scope][item] = mode;
    persistUserPreferences();
}

function getCreationScopeItem(scope) {
    if (scope === 'shape2d') return { scope, item: activeShape2d };
    if (scope === 'note') return { scope: 'text', item: 'note' };
    if (scope === 'text') return { scope: 'text', item: 'text' };
    if (scope === 'shape3d') return { scope, item: activeShape3d };
    return null;
}

function shouldReturnToSelectAfterCreate(scope, item) {
    return getCreationMode(scope, item) === CREATE_MODE_SELECT;
}

function getShape2dLabelKey(shape = activeShape2d) {
    return {
        line: 'shape_line',
        arrow: 'shape_arrow',
        triangle: 'shape_triangle',
        isosceles: 'shape_isosceles',
        rectangle: 'shape_rectangle',
        parallelogram: 'shape_parallelogram',
        circleCenter: 'shape_circle_center',
        circle3: 'shape_circle_3pts',
        inscribedCircle: 'shape_inscribed_circle',
        circleTangent: 'shape_circle_tangent',
        parallelLine: 'shape_parallel_line',
        perpendicularLine: 'shape_perpendicular_line',
        ellipse: 'shape_ellipse',
        freeEllipse: 'shape_free_ellipse',
        halfEllipse: 'shape_half_ellipse',
        sector: 'shape_sector',
        midpoint: 'shape_midpoint',
        centralSymmetry: 'shape_central_symmetry',
        axialSymmetry: 'shape_axial_symmetry',
        perpendicularBisector: 'shape_perpendicular_bisector',
        angleBisector: 'shape_angle_bisector',
        brace: 'shape_brace',
        parabola3: 'shape_parabola3',
        interpolationCurve: 'shape_interpolation_curve',
        freePolygon: 'shape_free_polygon',
        closedCurve: 'shape_closed_curve',
        rectangularPrism: 'shape_rectangular_prism',
        cone: 'shape_cone',
        parallelepiped: 'shape_parallelepiped',
        triangularPrism: 'shape_triangular_prism',
        sphere: 'shape_sphere',
        halfSphere: 'shape_half_sphere',
        cylinder: 'shape_cylinder',
        truncatedPyramid: 'shape_truncated_pyramid',
        truncatedCone: 'shape_truncated_cone'
    }[shape] || 'shape_line';
}

const FILLABLE_SHAPES = new Set([
    'triangle',
    'isosceles',
    'equilateral',
    'rectangle',
    'parallelogram',
    'circleCenter',
    'circle3',
    'inscribedCircle',
    'ellipse',
    'freeEllipse',
    'halfEllipse',
    'sector',
    'parabola3',
    'freePolygon',
    'closedCurve'
]);

function shapeSupportsFill(shape = activeShape2d) {
    return FILLABLE_SHAPES.has(shape);
}

function getShapeLabel(shape = activeShape2d) {
    const labelKey = getShape2dLabelKey(shape);
    return i18n[currentLang][labelKey] || i18n.vi[labelKey] || shape;
}

function syncShapeOptionVisibility(shape = activeShape2d) {
    const canFill = shapeSupportsFill(shape);
    document.querySelectorAll('#tb-shape .shape-fill-option').forEach(el => {
        el.classList.toggle('hidden-control', !canFill);
        el.setAttribute('aria-hidden', String(!canFill));
    });
    document.querySelectorAll('#tb-shape .arrow-head-option').forEach(el => {
        const visible = shape === 'arrow';
        el.classList.toggle('hidden-control', !visible);
        el.setAttribute('aria-hidden', String(!visible));
    });
    document.querySelectorAll('#tb-shape .interpolation-point-option').forEach(el => {
        const visible = shape === 'interpolationCurve';
        el.classList.toggle('hidden-control', !visible);
        el.setAttribute('aria-hidden', String(!visible));
    });
    document.querySelectorAll('#tb-shape .point-style-option').forEach(el => {
        const visible = shape === 'midpoint' || shape === 'centralSymmetry';
        el.classList.toggle('hidden-control', !visible);
        el.setAttribute('aria-hidden', String(!visible));
    });
}

function syncActiveShapeIndicator() {
    if (!activeShapeIndicator) return;
    const indicatorShape = activeTool === 'shape3d' ? activeShape3d : activeShape2d;
    const activeItem = document.querySelector(`[data-shape2d="${indicatorShape}"]`)
        || document.querySelector(`[data-shape3d="${indicatorShape}"]`);
    const icon = activeItem?.querySelector('.shape-menu-icon')?.cloneNode(true);
    const label = getShapeLabel(indicatorShape);
    activeShapeIndicator.replaceChildren();
    if (icon) activeShapeIndicator.appendChild(icon);
    activeShapeIndicator.title = label;
    activeShapeIndicator.setAttribute('aria-label', label);
    syncShapeOptionVisibility(indicatorShape);
}

function syncCreationModeControls() {
    document.querySelectorAll('.creation-mode-group').forEach(group => {
        const target = getCreationScopeItem(group.dataset.createScope);
        if (!target) return;
        const mode = getCreationMode(target.scope, target.item);
        group.querySelectorAll('button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.val === mode);
        });
    });
}

updateLanguage();

// ==============================================================================
// KHỐI 3: LOGIC GIAO DIỆN (UI) - TOOL, SETTINGS, THEME, ADAPTIVE GRID COLOR
// ==============================================================================
const tools = document.querySelectorAll('.sidebar .tool-btn');
const topbarContainer = document.getElementById('main-topbar');
const tbContents = document.querySelectorAll('.tb-content');
const shape2dMenu = document.getElementById('shape2d-menu');
const shape3dMenu = document.getElementById('shape3d-menu');
const shortcutsModal = document.getElementById('shortcuts-modal');
const aboutModal = document.getElementById('about-modal');
const btnApplications = document.getElementById('btn-applications');
const applicationsPanel = document.getElementById('applications-panel');
const randomAppWindow = document.getElementById('random-app-window');
const randomAppFrame = document.getElementById('random-app-frame');
const btnRandomClose = document.getElementById('btn-random-close');
const randomAppWindowHead = document.getElementById('random-app-window-head');
const timerAppWindow = document.getElementById('timer-app-window');
const timerAppFrame = document.getElementById('timer-app-frame');
let sidebarKeyboardIndex = Math.max(0, Array.from(tools).findIndex(tool => tool.classList.contains('active')));
let shape2dKeyboardIndex = Math.max(0, Array.from(document.querySelectorAll('[data-shape2d]')).findIndex(item => item.classList.contains('active')));
let shape2dKeyboardMode = false;
let topbarLayoutFrame = 0;
let randomWindowDrag = null;
let timerWindowDrag = null;

function getTopbarAvailableWidth() {
    if (!topbarContainer) return 0;
    const style = getComputedStyle(topbarContainer);
    const toggleWidth = document.getElementById('btn-toggle-topbar')?.offsetWidth || 0;
    const horizontalPadding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const contentGap = parseFloat(style.columnGap || style.gap) || 0;
    return Math.max(0, topbarContainer.clientWidth - horizontalPadding - toggleWidth - contentGap);
}

function getOuterWidth(element) {
    const style = getComputedStyle(element);
    return element.getBoundingClientRect().width
        + parseFloat(style.marginLeft)
        + parseFloat(style.marginRight);
}

function packTopbarItems(items, maxWidth, gap) {
    const remaining = items.map((item, index) => ({ item, index, width: getOuterWidth(item) }));
    const rows = [];

    while (remaining.length) {
        const row = [];
        let usedWidth = 0;
        let cursor = 0;

        while (cursor < remaining.length) {
            const candidate = remaining[cursor];
            const nextWidth = usedWidth + candidate.width + (row.length ? gap : 0);
            if (!row.length || nextWidth <= maxWidth) {
                row.push(candidate);
                usedWidth = nextWidth;
                remaining.splice(cursor, 1);
                cursor = 0;
            } else {
                cursor += 1;
            }
        }

        rows.push(row);
    }

    return rows.flat().map(entry => entry.item);
}

function layoutActiveTopbar() {
    if (!topbarContainer || topbarContainer.classList.contains('collapsed')) return;
    const activeContent = document.querySelector('.tb-content.active');
    if (!activeContent) return;

    const children = Array.from(activeContent.children);
    children.forEach((child, index) => child.style.order = index);
    topbarContainer.classList.remove('is-wrapping');

    const visibleChildren = children.filter(child => getComputedStyle(child).display !== 'none');
    const items = visibleChildren.filter(child => !child.classList.contains('control-divider'));
    if (items.length < 2) return;

    const contentStyle = getComputedStyle(activeContent);
    const gap = parseFloat(contentStyle.columnGap || contentStyle.gap) || 0;
    const maxWidth = getTopbarAvailableWidth();
    const naturalWidth = visibleChildren.reduce((sum, item) => sum + getOuterWidth(item), 0)
        + gap * Math.max(0, visibleChildren.length - 1);
    if (!maxWidth || naturalWidth <= maxWidth) return;

    const orderedItems = packTopbarItems(items, maxWidth, gap);
    orderedItems.forEach((item, index) => item.style.order = index * 2);
    children
        .filter(child => child.classList.contains('control-divider'))
        .forEach((divider, index) => divider.style.order = index * 2 + 1);
    topbarContainer.classList.add('is-wrapping');
}

function scheduleTopbarLayout() {
    cancelAnimationFrame(topbarLayoutFrame);
    topbarLayoutFrame = requestAnimationFrame(layoutActiveTopbar);
}

window.addEventListener('resize', scheduleTopbarLayout);
window.visualViewport?.addEventListener('resize', scheduleTopbarLayout);
scheduleTopbarLayout();

function setTopbarVisible(visible) {
    if (!topbarContainer) return;
    topbarContainer.classList.toggle('hidden', !visible);
    if (visible) scheduleTopbarLayout();
}

function setSidebarKeyboardSelection(index) {
    const toolList = Array.from(tools);
    if (!toolList.length) return null;

    sidebarKeyboardIndex = (index + toolList.length) % toolList.length;
    toolList.forEach(tool => tool.classList.remove('keyboard-selected'));
    const selectedTool = toolList[sidebarKeyboardIndex];
    selectedTool.classList.add('keyboard-selected');
    selectedTool.focus({ preventScroll: true });
    return selectedTool;
}

function syncSidebarKeyboardSelection(toolName) {
    const toolList = Array.from(tools);
    const index = toolList.findIndex(tool => tool.getAttribute('data-tool') === toolName);
    if (index >= 0) setSidebarKeyboardSelection(index);
}

function getShape2dMenuItems() {
    return Array.from(document.querySelectorAll('#shape2d-menu [data-shape2d]'));
}

function setShape2dKeyboardSelection(index) {
    const items = getShape2dMenuItems();
    if (!items.length) return null;

    shape2dKeyboardIndex = (index + items.length) % items.length;
    items.forEach(item => item.classList.remove('keyboard-selected'));
    const selectedItem = items[shape2dKeyboardIndex];
    selectedItem.classList.add('keyboard-selected');
    selectedItem.focus({ preventScroll: true });
    selectedItem.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return selectedItem;
}

function syncShape2dKeyboardSelection(shape = activeShape2d) {
    const items = getShape2dMenuItems();
    const index = items.findIndex(item => item.getAttribute('data-shape2d') === shape);
    if (index >= 0) setShape2dKeyboardSelection(index);
}

function getShape2dMenuColumnCount() {
    if (!shape2dMenu || getComputedStyle(shape2dMenu).display === 'none') return 1;
    const columns = getComputedStyle(shape2dMenu).gridTemplateColumns
        .split(' ')
        .filter(Boolean).length;
    return Math.max(1, columns || 1);
}

function selectShape2dItem(item) {
    if (!item) return;
    if (interaction?.type === 'shape2d' && SHAPE2D_CLOSED_MULTI_POINT.has(interaction.shape)) finishClosedMultiPointShape();
    if (interaction?.type === 'shape2d' && interaction.shape === 'interpolationCurve') finishInterpolationCurve();
    activeShape2d = item.getAttribute('data-shape2d') || 'line';
    getShape2dMenuItems().forEach(btn => {
        btn.classList.toggle('active', btn === item);
        btn.classList.remove('keyboard-selected');
    });
    selectTool('shape2d');
    syncCreationModeControls();
    syncActiveShapeIndicator();
    scheduleTopbarLayout();
    showContextHint(getShapeStepHint(activeShape2d, 0));
    interaction = null;
    closeShapeSubmenus();
    renderCanvas();
}

function selectShape3dItem(item) {
    if (!item) return;
    activeShape3d = item.getAttribute('data-shape3d') || 'rectangularPrism';
    document.querySelectorAll('[data-shape3d]').forEach(btn => btn.classList.toggle('active', btn === item));
    selectTool('shape3d');
    syncCreationModeControls();
    syncActiveShapeIndicator();
    scheduleTopbarLayout();
    showContextHint(getShape3dHint(activeShape3d));
    interaction = null;
    closeShapeSubmenus();
    renderCanvas();
}

function getShape3dHint(shape = activeShape3d) {
    const key = `hint_shape_${shape.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`)}`;
    return i18n[currentLang][key] || i18n.vi[key] || '';
}

function closeShapeSubmenus() {
    [shape2dMenu, shape3dMenu].forEach(menu => {
        menu?.classList.remove('show');
        menu?.setAttribute('aria-hidden', 'true');
    });
    shape2dKeyboardMode = false;
    getShape2dMenuItems().forEach(item => item.classList.remove('keyboard-selected'));
}

function toggleShapeSubmenu(toolName, forceOpen = false) {
    const targetMenu = toolName === 'shape2d' ? shape2dMenu : toolName === 'shape3d' ? shape3dMenu : null;
    if (!targetMenu) return;

    const shouldShow = forceOpen || !targetMenu.classList.contains('show');
    const keepShape2dKeyboardMode = shape2dKeyboardMode && toolName === 'shape2d';
    closeShapeSubmenus();
    if (shouldShow) {
        targetMenu.classList.add('show');
        targetMenu.setAttribute('aria-hidden', 'false');
        shape2dKeyboardMode = keepShape2dKeyboardMode;
        if (toolName === 'shape2d' && shape2dKeyboardMode) syncShape2dKeyboardSelection(activeShape2d);
    }
}

function showTopbarForTool(toolName) {
    if (toolName === 'hand') {
        setTopbarVisible(false);
        return;
    }

    setTopbarVisible(true);
    tbContents.forEach(content => content.classList.remove('active'));
    let targetId = 'tb-' + toolName;
    if(toolName === 'shape2d' || toolName === 'shape3d') targetId = 'tb-shape';
    const targetContent = document.getElementById(targetId);
    if(targetContent) targetContent.classList.add('active');
    if (toolName === 'shape2d') syncShapeOptionVisibility(activeShape2d);
    if (toolName === 'shape3d') syncShapeOptionVisibility(activeShape3d);
    scheduleTopbarLayout();
}

function selectTool(toolName, options = {}) {
    if (typeof hoveredTriangle !== 'undefined' && hoveredTriangle) {
        hoveredTriangle = null;
    }
    if (typeof hoveredCircle !== 'undefined' && hoveredCircle) {
        hoveredCircle = null;
    }
    if (typeof hoveredLine !== 'undefined' && hoveredLine) {
        hoveredLine = null;
    }
    const tool = document.querySelector(`.sidebar .tool-btn[data-tool="${toolName}"]`);
    if (!tool) return;

    tools.forEach(t => t.classList.remove('active'));
    tool.classList.add('active');
    activeTool = toolName;
    syncSidebarKeyboardSelection(toolName);

    showTopbarForTool(toolName);
    syncCreationModeControls();

    if (toolName === 'shape2d' || toolName === 'shape3d') {
        if (options.toggleSubmenu) toggleShapeSubmenu(toolName);
        else if (options.openSubmenu) toggleShapeSubmenu(toolName, true);
    } else {
        closeShapeSubmenus();
    }

    if (penHintTimeout) {
        clearTimeout(penHintTimeout);
        penHintTimeout = null;
    }
    if (highlightHintTimeout) {
        clearTimeout(highlightHintTimeout);
        highlightHintTimeout = null;
    }
    if (selectHintTimeout) {
        clearTimeout(selectHintTimeout);
        selectHintTimeout = null;
    }
    hideContextHint(true);

    if (toolName === 'select') {
        showContextHint(i18n[currentLang].hint_select || i18n.vi.hint_select);
        selectHintTimeout = setTimeout(() => {
            hideContextHint(true);
            selectHintTimeout = null;
        }, 3500);
    }
    if (toolName === 'pen') {
        showContextHint(i18n[currentLang].hint_pen || i18n.vi.hint_pen);
        penHintTimeout = setTimeout(() => {
            hideContextHint(true);
            penHintTimeout = null;
        }, 3000);
    }
    if (toolName === 'highlight') {
        showContextHint(i18n[currentLang].hint_highlight || i18n.vi.hint_highlight);
        highlightHintTimeout = setTimeout(() => {
            hideContextHint(true);
            highlightHintTimeout = null;
        }, 3000);
    }
    if (toolName === 'eraser') {
        const cfg = getEraserConfig();
        if (cfg.mode === 'gap') {
            showContextHint(i18n[currentLang].hint_gap_eraser || i18n.vi.hint_gap_eraser);
        }
    }

    closeTextFormatMenu('#text-format-picker-text');
    closeTextFormatMenu('#text-format-picker-note');

    if (toolName !== 'select' && selectedIds.size > 0) {
        selectedIds.clear();
        clearSelectionFrame();
        updatePropertyMenuForSelection();
        renderCanvas();
    }

    updateCanvasCursor();
}

tools.forEach(tool => {
    tool.addEventListener('click', () => {
        const toolName = tool.getAttribute('data-tool');
        selectTool(toolName, { toggleSubmenu: toolName === 'shape2d' || toolName === 'shape3d' });
    });
});

document.querySelectorAll('[data-shape2d]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectShape2dItem(item);
    });
});

document.querySelectorAll('[data-shape3d]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectShape3dItem(item);
    });
});

document.getElementById('btn-close-shortcuts')?.addEventListener('click', () => shortcutsModal?.classList.remove('show'));
shortcutsModal?.addEventListener('click', (e) => {
    if (e.target === shortcutsModal) shortcutsModal.classList.remove('show');
});

document.getElementById('btn-help-trigger')?.addEventListener('click', () => {
    shortcutsModal?.classList.add('show');
    settingsPanel?.classList.remove('show');
});
document.getElementById('btn-about-trigger')?.addEventListener('click', () => {
    aboutModal?.classList.add('show');
    settingsPanel?.classList.remove('show');
});
document.getElementById('btn-close-about')?.addEventListener('click', () => aboutModal?.classList.remove('show'));
aboutModal?.addEventListener('click', (e) => {
    if (e.target === aboutModal) aboutModal.classList.remove('show');
});

const btnToggleSettings = document.getElementById('btn-toggle-settings');
const settingsPanel = document.getElementById('settings-panel');
const zoomLevelBtn = document.getElementById('zoom-level');
const zoomMenu = document.getElementById('zoom-menu');
const contextHint = document.getElementById('context-hint');
const hintToggleBtn = document.getElementById('btn-hint-toggle');
let hintsEnabled = true;
let hintVisible = false;
let suppressNextHintHide = false;
let penHintTimeout = null;
let highlightHintTimeout = null;
let selectHintTimeout = null;

function showContextHint(message) {
    if (!contextHint || !hintsEnabled || !message) return;
    contextHint.textContent = message;
    contextHint.classList.add('show');
    hintVisible = true;
    suppressNextHintHide = true;
}

function hideContextHint(force = false) {
    if (force) suppressNextHintHide = false;
    if (!contextHint || !hintVisible) return;
    contextHint.classList.remove('show');
    hintVisible = false;
}

function syncHintToggle() {
    hintToggleBtn?.classList.toggle('active', hintsEnabled);
}

btnToggleSettings?.addEventListener('click', (e) => { settingsPanel.classList.toggle('show'); e.stopPropagation(); });
zoomLevelBtn?.addEventListener('click', (e) => {
    updateZoomMenuOptions();
    zoomMenu.classList.toggle('show');
    e.stopPropagation();
});

const btnA4Layout = document.getElementById('btn-a4-layout');
const a4LayoutMenu = document.getElementById('a4-layout-menu');

btnA4Layout?.addEventListener('click', (e) => {
    a4LayoutMenu?.classList.toggle('show');
    e.stopPropagation();
});

document.querySelectorAll('.layout-option').forEach(item => {
    item.addEventListener('click', (e) => {
        a4LayoutMenu?.classList.remove('show');
        const mode = item.getAttribute('data-layout');
        if (mode) {
            changeA4LayoutMode(mode);
        }
    });
});
zoomLevelBtn?.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    zoomMenu?.classList.remove('show');
    const targetScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    if (workspaceMode !== 'infinite') updateA4ZoomReferenceScale(targetScale);
    setZoom(targetScale, lastMouseScreen);
});
zoomLevelBtn?.addEventListener('dblclick', (e) => {
    e.preventDefault();
    e.stopPropagation();
    zoomMenu?.classList.remove('show');
    
    let currentPct = 100;
    if (workspaceMode !== 'infinite') {
        currentPct = Math.round((viewport.scale / getA4BaseScale()) * 100);
    } else {
        currentPct = Math.round(viewport.scale * 100);
    }
    
    const input = prompt("Nhập phần trăm thu phóng (4% - 200%):", currentPct);
    if (input === null) return;
    
    let val = parseFloat(input);
    if (isNaN(val)) return;
    
    if (val < 4) val = 4;
    if (val > 200) val = 200;
    
    const scaleValPct = val / 100;
    let targetScale = scaleValPct;
    if (workspaceMode !== 'infinite') {
        const baseScale = getA4BaseScale();
        updateA4ZoomReferenceScale(baseScale);
        targetScale = scaleValPct * baseScale;
    }
    setZoom(targetScale, lastMouseScreen);
});
document.addEventListener('click', (e) => {
    if (objectContextMenu && !e.target.closest('.object-context-menu')) closeObjectContextMenu();
    if (suppressNextHintHide) {
        suppressNextHintHide = false;
    } else {
        hideContextHint();
    }
    if (settingsPanel && !settingsPanel.contains(e.target) && e.target !== btnToggleSettings) settingsPanel.classList.remove('show');
    if (applicationsPanel && !applicationsPanel.contains(e.target) && !e.target.closest?.('#btn-applications')) {
        applicationsPanel.classList.remove('show');
        btnApplications?.classList.remove('active');
    }
    if (zoomMenu && !zoomMenu.contains(e.target) && e.target !== zoomLevelBtn) zoomMenu.classList.remove('show');
    const a4LayoutMenu = document.getElementById('a4-layout-menu');
    const btnA4Layout = document.getElementById('btn-a4-layout');
    if (a4LayoutMenu && !a4LayoutMenu.contains(e.target) && e.target !== btnA4Layout && !btnA4Layout?.contains(e.target)) {
        a4LayoutMenu.classList.remove('show');
    }
    if (!e.target.closest('.shape-submenu') && !e.target.closest('.sidebar .tool-btn[data-tool="shape2d"]') && !e.target.closest('.sidebar .tool-btn[data-tool="shape3d"]')) {
        closeShapeSubmenus();
    }
    if (activeEditor && !ignoreNextDocumentClick && !e.target.closest('.canvas-text-editor') && !e.target.closest('.note-editor-header') && !e.target.closest('.ui-layer')) {
        commitActiveEditor();
    }
    ignoreNextDocumentClick = false;
});
document.addEventListener('selectionchange', () => {
    saveActiveEditorSelection();
    updateActiveTextToolbarState();
});

function clearBrowserTextSelection() {
    const selection = window.getSelection?.();
    if (selection?.rangeCount) selection.removeAllRanges();
}

function resetBrowserFocusAndSelection() {
    clearBrowserTextSelection();
    if (document.activeElement && document.activeElement !== document.body) {
        document.activeElement.blur?.();
    }
    canvas?.focus?.({ preventScroll: true });
}

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    resetBrowserFocusAndSelection();
}, true);

hintToggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    hintsEnabled = !hintsEnabled;
    if (!hintsEnabled) hideContextHint(true);
    syncHintToggle();
});
syncHintToggle();

// SỬA ĐỔI TINH TẾ: Thuật toán đảo màu nâng cao kết hợp Opacity động chống lỗi mất lưới trên nền rực
function generateAdaptiveGridColor(hex) {
    hex = hex.replace(/^#/, '');
    if (hex.length === 3) hex = hex.split('').map(s => s + s).join('');
    
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);
    
    // Tính toán độ sáng toán học
    let luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    // Tạo màu nghịch đảo nhẹ nhàng của nền để không bao giờ bị trùng màu gốc
    let invR = 255 - r;
    let invG = 255 - g;
    let invB = 255 - b;

    // Nếu nền quá rực hoặc trung tính, ép grid lệch tông hẳn ra và phủ lớp alpha mỏng dịu mắt
    if (luminance > 0.5) {
        return `rgba(${Math.min(r, invR)}, ${Math.min(g, invG)}, ${Math.min(b, invB)}, 0.25)`;
    } else {
        return `rgba(${Math.max(r, invR)}, ${Math.max(g, invG)}, ${Math.max(b, invB)}, 0.20)`;
    }
}

// Giấy nền & Custom Background Color
document.querySelectorAll('.p-color').forEach(pc => {
    pc.addEventListener('click', () => {
        document.body.classList.remove('paper-yellow', 'paper-blue', 'paper-green', 'paper-black');
        document.body.style.removeProperty('--canvas-bg'); 
        document.body.style.removeProperty('--grid-color'); 
        const bgType = pc.getAttribute('data-bg');
        if(bgType !== 'default') document.body.classList.add('paper-' + bgType);
        renderCanvas();
    });
});

document.getElementById('custom-canvas-bg')?.addEventListener('input', (e) => {
    const customColor = e.target.value;
    document.body.classList.remove('paper-yellow', 'paper-blue', 'paper-green', 'paper-black');
    
    document.body.style.setProperty('--canvas-bg', customColor); 
    document.body.style.setProperty('--grid-color', generateAdaptiveGridColor(customColor));
    renderCanvas();
});

function updatePageIndicator() {
    const indicator = document.getElementById('page-indicator');
    if (indicator) {
        indicator.textContent = currentLang === 'vi' 
            ? `Trang ${currentPageIndex + 1} / ${pages.length}`
            : `Page ${currentPageIndex + 1} of ${pages.length}`;
    }
}

function setWorkspaceMode(mode, forceReset = false) {
    if (workspaceMode === mode && !forceReset) return;
    
    if (!forceReset && boardObjects.length > 0) {
        const url = window.location.href.split('?')[0] + '?mode=' + mode;
        window.open(url, '_blank');
        return;
    }
    
    executeWorkspaceModeChange(mode);
}

function executeWorkspaceModeChange(mode) {
    boardObjects = [];
    undoStack = [];
    redoStack = [];
    selectedIds.clear();
    clearSelectionFrame();
    interaction = null;
    hasUnsavedChanges = false;
    
    workspaceMode = mode;
    try {
        localStorage.setItem('eduboard:workspace-mode', mode);
    } catch (e) {}
    
    document.querySelectorAll('[data-ws]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-ws') === mode);
    });
    
    const pageNavBar = document.getElementById('page-nav-bar');
    const pageManagerPopover = document.getElementById('page-manager-popover');
    
    if (mode === 'infinite') {
        document.body.classList.remove('a4-mode');
        if (pageNavBar) pageNavBar.style.display = 'none';
        if (pageManagerPopover) pageManagerPopover.style.display = 'none';
        updateGridDisplay();
        
        pages = [{ id: 1, isLandscape: false, boardObjects: [], undoStack: [], redoStack: [] }];
        currentPageIndex = 0;
        viewport = { x: 0, y: 0, scale: 1 };
    } else {
        document.body.classList.add('a4-mode');
        if (pageNavBar) pageNavBar.style.display = 'flex';
        if (canvasContainer) {
            canvasContainer.style.backgroundImage = 'none';
        }
        
        pages = [{ id: 1, isLandscape: false, boardObjects: [], undoStack: [], redoStack: [] }];
        currentPageIndex = 0;
        
        updatePageIndicator();
        centerA4Page();
    }
    
    updateZoomMenuOptions();
    renderCanvas();
}

function constrainA4Viewport() {
    if (workspaceMode === 'infinite') return;
    if (pages.length === 0) return;
    
    const centers = getPageCenters();
    let visibleCenters = centers;
    
    if (a4LayoutMode === 'single-page') {
        const idx = (currentPageIndex >= 0 && currentPageIndex < centers.length) ? currentPageIndex : 0;
        visibleCenters = [centers[idx]];
    } else if (a4LayoutMode === '2-pages') {
        const startIdx = currentPageIndex - (currentPageIndex % 2);
        const idx1 = (startIdx >= 0 && startIdx < centers.length) ? startIdx : 0;
        const idx2 = idx1 + 1;
        visibleCenters = [centers[idx1]];
        if (idx2 < centers.length) {
            visibleCenters.push(centers[idx2]);
        }
    }
    
    const firstPage = visibleCenters[0];
    const lastPage = visibleCenters[visibleCenters.length - 1];
    
    const minPageX = Math.min(...visibleCenters.map(c => c.x - c.w / 2));
    const maxPageX = Math.max(...visibleCenters.map(c => c.x + c.w / 2));
    const totalW = maxPageX - minPageX;
    
    const viewW = canvasCssSize.width || window.innerWidth;
    const viewH = canvasCssSize.height || window.innerHeight;
    
    const paperW = totalW * viewport.scale;
    const stackH = lastPage.endY - firstPage.startY;
    const paperStackH = stackH * viewport.scale;
    
    const sidebarWidth = 65;
    const totalCenterX = (minPageX + maxPageX) / 2;
    if (paperW <= viewW - sidebarWidth) {
        viewport.x = (viewW + sidebarWidth) / 2 - totalCenterX * viewport.scale;
    } else {
        const minX = viewW - maxPageX * viewport.scale;
        const maxX = sidebarWidth - minPageX * viewport.scale;
        viewport.x = Math.max(minX, Math.min(maxX, viewport.x));
    }
    
    const stackCenterY = firstPage.startY + stackH / 2;
    if (paperStackH <= viewH) {
        viewport.y = viewH / 2 - stackCenterY * viewport.scale;
    } else {
        const verticalPadding = 120;
        const minY = viewH - verticalPadding - lastPage.endY * viewport.scale;
        const maxY = verticalPadding - firstPage.startY * viewport.scale;
        viewport.y = Math.max(minY, Math.min(maxY, viewport.y));
    }
}

let lastViewportY = 0;
let lastViewportScale = 1;

function updateCurrentPageFromScroll() {
    if (workspaceMode === 'infinite') return;
    const viewW = canvasCssSize.width || window.innerWidth;
    const viewH = canvasCssSize.height || window.innerHeight;
    const screenCenterWorldX = (viewW / 2 - viewport.x) / viewport.scale;
    const screenCenterWorldY = (viewH / 2 - viewport.y) / viewport.scale;
    
    const centers = getPageCenters();
    if (centers.length === 0) return;
    
    const viewportChanged = viewport.y !== lastViewportY || viewport.scale !== lastViewportScale;
    if (viewportChanged) {
        userSelectedPageExplicitly = false;
        lastViewportY = viewport.y;
        lastViewportScale = viewport.scale;
    }
    
    let bestIndex = 0;
    let minDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
        const dx = centers[i].x - screenCenterWorldX;
        const dy = centers[i].y - screenCenterWorldY;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
            minDist = dist;
            bestIndex = i;
        }
    }
    
    if (!userSelectedPageExplicitly && bestIndex !== currentPageIndex) {
        currentPageIndex = bestIndex;
        updatePageIndicator();
        if (document.getElementById('page-manager-popover')?.style.display === 'block') {
            renderPageManagerList();
        }
    }
}

function scrollToPage(targetIndex) {
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    const centers = getPageCenters();
    if (centers.length === 0) return;
    const viewH = canvasCssSize.height || window.innerHeight;
    viewport.y = viewH / 2 - centers[targetIndex].y * viewport.scale;
    constrainA4Viewport();
    renderCanvas();
}

function centerA4Page() {
    if (workspaceMode === 'infinite') return;
    if (pages.length === 0) return;
    
    const pageIndex = Math.max(0, Math.min(pages.length - 1, currentPageIndex));
    const p = pages[pageIndex];
    const w = p.isLandscape ? 1188 : 840;
    
    const viewW = canvasCssSize.width || window.innerWidth;
    
    const sidebarWidth = 65;
    const scale = (viewW - sidebarWidth) / w;
    
    viewport.scale = clampZoom(scale);
    updateA4ZoomReferenceScale(viewport.scale);
    
    constrainA4Viewport();
    
    updateZoomLabel();
    refreshActiveTextEditor();
    renderCanvas();
}

function rotateA4Page(pageIndex) {
    if (workspaceMode === 'infinite' || pageIndex < 0 || pageIndex >= pages.length) return;
    
    pushHistory();
    
    const centersBefore = getPageCenters();
    const pageY_old = centersBefore[pageIndex].y;
    
    pages[pageIndex].isLandscape = !pages[pageIndex].isLandscape;
    
    const centersAfter = getPageCenters();
    const pageY_new = centersAfter[pageIndex].y;
    
    const scaleFactor = 840 / 1188; // Always scale down content by A4 aspect ratio to fit inside rotated bounds without clipping
    
    boardObjects.forEach(obj => {
        const idx = getObjectPageIndex(obj);
        if (idx === pageIndex) {
            scaleAndTranslateObject(obj, scaleFactor, pageY_old, pageY_new);
        } else if (idx > pageIndex) {
            const verticalShift = pageY_new - pageY_old;
            shiftObjectCoordinates(obj, verticalShift);
        }
    });
    
    clearPageIndexCache();
    renderCanvas();
}

function scaleAndTranslateObject(obj, scaleFactor, pageY_old, pageY_new) {
    const transformPt = (pt) => {
        if (!pt) return;
        if (typeof pt.x === 'number') {
            pt.x = pt.x * scaleFactor;
        }
        if (typeof pt.y === 'number') {
            pt.y = (pt.y - pageY_old) * scaleFactor + pageY_new;
        }
    };
    
    if (obj.points) {
        obj.points.forEach(transformPt);
    }
    if (obj.constructionPoints) {
        obj.constructionPoints.forEach(transformPt);
    }
    
    if (typeof obj.x === 'number') {
        obj.x = obj.x * scaleFactor;
    }
    if (typeof obj.y === 'number') {
        obj.y = (obj.y - pageY_old) * scaleFactor + pageY_new;
    }
    
    if (typeof obj.width === 'number') {
        obj.width = obj.width * scaleFactor;
    }
    if (typeof obj.height === 'number') {
        obj.height = obj.height * scaleFactor;
    }
    
    if (obj.type === 'text' || obj.kind === 'note') {
        if (typeof obj.fontSize === 'number') {
            obj.fontSize = Math.max(8, Math.round(obj.fontSize * scaleFactor));
        }
    }
    
    if (typeof obj.size === 'number') {
        obj.size = Math.max(1, obj.size * scaleFactor);
    }
}

function updateA4PageControls() {
    const container = document.getElementById('a4-page-controls-container');
    if (container) container.innerHTML = '';
}

// Bind workspace selectors
document.querySelectorAll('[data-ws]').forEach(btn => {
    btn.addEventListener('click', () => {
        setWorkspaceMode(btn.getAttribute('data-ws'));
    });
});

const themeBtn = document.getElementById('btn-theme-toggle');
function updateThemeButton() {
    const isDark = document.body.classList.contains('dark-mode');
    if (themeBtn) {
        themeBtn.innerHTML = isDark
            ? `<i class="fa-solid fa-sun"></i> <span data-i18n="theme_light">${i18n[currentLang].theme_light}</span>`
            : `<i class="fa-solid fa-moon"></i> <span data-i18n="theme_dark">${i18n[currentLang].theme_dark}</span>`;
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    updateThemeButton();
    syncRandomNameApp();
    syncTimerApp();
}

themeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleTheme();
});

const langBtn = document.getElementById('btn-lang-toggle');
function updateLanguageButton() {
    if (langBtn) langBtn.innerHTML = `<i class="fa-solid fa-language"></i> <span>${currentLang === 'vi' ? 'EN' : 'VI'}</span>`;
}

function toggleLanguage() {
    currentLang = currentLang === 'vi' ? 'en' : 'vi';
    updateLanguageButton();
    updateLanguage();
    updateThemeButton();
}

langBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLanguage();
});

document.getElementById('btn-reset-default-config')?.addEventListener('click', (e) => {
    e.stopPropagation();
    try {
        localStorage.removeItem(APP_CONFIG_STORAGE_KEY);
    } catch (error) {}
    applyFactoryDefaultConfig({ persist: true, allowWorkspaceReset: true });
});

function getSnapGridButton() {
    return document.getElementById('btn-snap-grid-toggle');
}

function updateSnapGridButton() {
    const btn = getSnapGridButton();
    if (!btn) return;
    const label = i18n[currentLang].snap_grid || i18n.vi.snap_grid || 'Snap to grid';
    const shortcut = isMacPlatform ? 'Opt+G' : 'Alt+G';
    btn.classList.toggle('active', !!userPreferences.snapToGrid);
    btn.title = `${label} (${shortcut})`;
    btn.setAttribute('aria-label', `${label} (${shortcut})`);
}

function toggleSnapToGrid() {
    applyUserPreferences({ snapToGrid: !userPreferences.snapToGrid });
    updateSnapGridButton();
}

getSnapGridButton()?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSnapToGrid();
});
updateSnapGridButton();




// Nền lưới
const gridDot = document.getElementById('grid-dot');
const gridHor = document.getElementById('grid-horizontal');
const gridVer = document.getElementById('grid-vertical');
const canvasContainer = document.querySelector('.canvas-container');
const gridSizeContainer = document.getElementById('grid-size-container');
const gridSizeSlider = document.getElementById('grid-size-slider');
const gridSizeVal = document.getElementById('grid-size-val');
const btnResetGridSize = document.getElementById('btn-reset-grid-size');

function updateGridDisplay() {
    let bgLayers = [];
    const isDot = gridDot && gridDot.classList.contains('active');
    const isHor = gridHor && gridHor.classList.contains('active');
    const isVer = gridVer && gridVer.classList.contains('active');

    if (isDot) bgLayers.push('radial-gradient(circle at 1px 1px, var(--grid-color) 1.5px, transparent 1.5px)');
    if (isHor) bgLayers.push('linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px)');
    if (isVer) bgLayers.push('linear-gradient(to right, var(--grid-color) 1px, transparent 1px)');

    if (gridSizeContainer) {
        if (isDot || isHor || isVer) {
            gridSizeContainer.style.display = 'flex';
        } else {
            gridSizeContainer.style.display = 'none';
        }
    }

    if (canvasContainer) {
        if (bgLayers.length > 0 && workspaceMode === 'infinite') {
            canvasContainer.style.backgroundImage = bgLayers.join(', ');
            canvasContainer.style.backgroundSize = `${GRID_SIZE * (viewport?.scale || 1)}px ${GRID_SIZE * (viewport?.scale || 1)}px`;
        } else {
            canvasContainer.style.backgroundImage = 'none';
        }
    }
}
[gridDot, gridHor, gridVer].forEach(btn => {
    if(btn) btn.addEventListener('click', (e) => { e.stopPropagation(); btn.classList.toggle('active'); updateGridDisplay(); renderCanvas(); });
});

if (gridSizeSlider) {
    gridSizeSlider.addEventListener('input', (e) => {
        GRID_SIZE = parseInt(e.target.value) || 40;
        if (gridSizeVal) gridSizeVal.innerText = `${GRID_SIZE}px`;
        updateGridDisplay();
        renderCanvas();
    });
}

if (btnResetGridSize) {
    btnResetGridSize.addEventListener('click', (e) => {
        e.stopPropagation();
        GRID_SIZE = 40;
        if (gridSizeSlider) gridSizeSlider.value = 40;
        if (gridSizeVal) gridSizeVal.innerText = '40px';
        updateGridDisplay();
        renderCanvas();
    });
}

if(gridHor) gridHor.classList.add('active'); if(gridVer) gridVer.classList.add('active');
updateGridDisplay();

// Logic Fullscreen
const btnFullscreen = document.getElementById('btn-fullscreen');
btnFullscreen?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen();
    }
});
document.addEventListener('fullscreenchange', async () => {
    const icon = btnFullscreen?.querySelector('i');
    if (icon) {
        icon.className = document.fullscreenElement ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
    }
    if (document.fullscreenElement) {
        if (navigator.keyboard && typeof navigator.keyboard.lock === 'function') {
            try {
                await navigator.keyboard.lock(['Escape']);
            } catch (err) {
                console.warn('Keyboard lock failed:', err);
            }
        }
    } else {
        if (navigator.keyboard && typeof navigator.keyboard.unlock === 'function') {
            navigator.keyboard.unlock();
        }
    }
});

btnApplications?.addEventListener('click', () => {
    btnApplications.classList.toggle('active');
    applicationsPanel?.classList.toggle('show', btnApplications.classList.contains('active'));
});

function openRandomNameApp() {
    applicationsPanel?.classList.remove('show');
    btnApplications?.classList.remove('active');
    if (!randomAppWindow || !randomAppFrame) return;
    if (!randomAppFrame.getAttribute('src')) randomAppFrame.src = 'apps/random/index.html?v=20260527-dark-contrast';
    randomAppWindow.hidden = false;
    centerRandomWindow();
    syncRandomNameApp();
}

function syncRandomNameApp() {
    const frame = document.getElementById('random-app-frame');
    frame?.contentWindow?.postMessage?.({ type: 'random-name-language', lang: currentLang }, '*');
    frame?.contentWindow?.postMessage?.({
        type: 'random-name-theme',
        theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light'
    }, '*');
}

function centerRandomWindow() {
    if (!randomAppWindow) return;
    const rect = randomAppWindow.getBoundingClientRect();
    const left = Math.max(8, (window.innerWidth - rect.width) / 2);
    const top = Math.max(8, (window.innerHeight - rect.height) / 2);
    randomAppWindow.style.left = `${left}px`;
    randomAppWindow.style.top = `${top}px`;
}

function openTimerApp() {
    applicationsPanel?.classList.remove('show');
    btnApplications?.classList.remove('active');
    if (!timerAppWindow || !timerAppFrame) return;
    if (!timerAppFrame.getAttribute('src')) timerAppFrame.src = 'apps/timer/index.html?v=20260527-timer-theme';
    timerAppWindow.hidden = false;
    centerTimerWindow();
    syncTimerApp();
}

function centerTimerWindow() {
    if (!timerAppWindow) return;
    const rect = timerAppWindow.getBoundingClientRect();
    const left = Math.max(8, (window.innerWidth - rect.width) / 2);
    const top = Math.max(8, (window.innerHeight - rect.height) / 2);
    timerAppWindow.style.left = `${left}px`;
    timerAppWindow.style.top = `${top}px`;
}

function syncTimerApp() {
    const frame = document.getElementById('timer-app-frame');
    frame?.contentWindow?.postMessage?.({
        type: 'timer-sync',
        lang: currentLang,
        theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light'
    }, '*');
}

document.querySelector('[data-app="random-name"]')?.addEventListener('click', openRandomNameApp);
document.querySelector('[data-app="timer"]')?.addEventListener('click', openTimerApp);
randomAppFrame?.addEventListener('load', () => {
    syncRandomNameApp();
});
timerAppFrame?.addEventListener('load', syncTimerApp);
window.addEventListener('message', (event) => {
    if (event.data?.type === 'timer-close') {
        if (timerAppWindow) timerAppWindow.hidden = true;
    }
    if (event.data?.type === 'timer-drag-start' && timerAppWindow) {
        const rect = timerAppWindow.getBoundingClientRect();
        timerWindowDrag = {
            offsetX: (event.data.screenX ?? event.data.x) - rect.left,
            offsetY: (event.data.screenY ?? event.data.y) - rect.top
        };
    }
    if (event.data?.type === 'timer-drag-move' && timerAppWindow && timerWindowDrag) {
        const maxLeft = window.innerWidth - timerAppWindow.offsetWidth - 8;
        const maxTop = window.innerHeight - timerAppWindow.offsetHeight - 8;
        const left = Math.max(8, Math.min(maxLeft, (event.data.screenX ?? event.data.x) - timerWindowDrag.offsetX));
        const top = Math.max(8, Math.min(maxTop, (event.data.screenY ?? event.data.y) - timerWindowDrag.offsetY));
        timerAppWindow.style.left = `${left}px`;
        timerAppWindow.style.top = `${top}px`;
    }
    if (event.data?.type === 'timer-drag-end') timerWindowDrag = null;
});
btnRandomClose?.addEventListener('click', () => {
    if (randomAppWindow) randomAppWindow.hidden = true;
});
randomAppWindowHead?.addEventListener('pointerdown', (e) => {
    if (!randomAppWindow || e.target.closest('button')) return;
    const rect = randomAppWindow.getBoundingClientRect();
    randomWindowDrag = {
        pointerId: e.pointerId,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top
    };
    randomAppWindow.setPointerCapture?.(e.pointerId);
});
randomAppWindow?.addEventListener('pointermove', (e) => {
    if (!randomWindowDrag || randomWindowDrag.pointerId !== e.pointerId) return;
    const maxLeft = window.innerWidth - randomAppWindow.offsetWidth - 8;
    const maxTop = window.innerHeight - randomAppWindow.offsetHeight - 8;
    const left = Math.max(8, Math.min(maxLeft, e.clientX - randomWindowDrag.offsetX));
    const top = Math.max(8, Math.min(maxTop, e.clientY - randomWindowDrag.offsetY));
    randomAppWindow.style.left = `${left}px`;
    randomAppWindow.style.top = `${top}px`;
});
randomAppWindow?.addEventListener('pointerup', (e) => {
    if (randomWindowDrag?.pointerId === e.pointerId) {
        randomAppWindow.releasePointerCapture?.(e.pointerId);
        randomWindowDrag = null;
    }
});

// App modules are mounted from apps/* folders. See apps/graph and apps/random.

// ==============================================================================
// KHỐI 4: QUẢN LÝ BIẾN STATE (ĐỘ DÀY / MÀU SẮC NÉT) & ĐỒNG BỘ TOÀN DIỆN SLIDERS
// ==============================================================================
let penConfig = { color: '#111111', size: 3, dash: null, lineCap: 'round', style: 'solid', nib: 'ballpoint' };
const penColorDots = document.querySelectorAll('#tb-pen .color-dot');
const penCustomColor = document.querySelector('#tb-pen .custom-color');

function getDashArray(style, size) {
    if (style === 'dashed') return [size * 2.2, size * 1.45]; 
    if (style === 'dotted') return [0.1, size * 1.65]; 
    return null; 
}

// SỬA ĐỔI TOÀN DIỆN: Tự động kết nối hai chiều Slider và Ô số cho TẤT CẢ các Tool
document.querySelectorAll('.range-group').forEach(group => {
    const slider = group.querySelector('input[type="range"]');
    const numberInput = group.querySelector('input[type="number"]');
    
    if (slider && numberInput) {
        // Đồng bộ khi kéo thanh trượt
        slider.addEventListener('input', (e) => {
            numberInput.value = e.target.value;
            if (activeEditor) {
                if (group.classList.contains('font-size-group')) updateActiveEditorBaseConfig({ fontSize: Math.max(1, Number(e.target.value || 1)) });
                else updateActiveEditorBaseConfig({ bgOpacity: Math.max(0, Math.min(100, Number(e.target.value || 0))) / 100 });
            }
            refreshActiveTextEditor();
            applySelectedPropertiesFromUI(getRangeGroupPropertyKeys(group));
            if (group.closest('#tb-pen')) {
                penConfig.size = parseInt(e.target.value, 10);
                penConfig.dash = getDashArray(penConfig.style, penConfig.size);
            }
        });
        
        // Đồng bộ khi gõ hoặc bấm mũi tên ô số
        numberInput.addEventListener('input', (e) => {
            slider.value = e.target.value;
            if (activeEditor) {
                if (group.classList.contains('font-size-group')) updateActiveEditorBaseConfig({ fontSize: Math.max(1, Number(e.target.value || 1)) });
                else updateActiveEditorBaseConfig({ bgOpacity: Math.max(0, Math.min(100, Number(e.target.value || 0))) / 100 });
            }
            refreshActiveTextEditor();
            applySelectedPropertiesFromUI(getRangeGroupPropertyKeys(group));
            if (group.closest('#tb-pen')) {
                penConfig.size = parseInt(e.target.value, 10);
                penConfig.dash = getDashArray(penConfig.style, penConfig.size);
            }
        });
    } else if (numberInput) {
        numberInput.addEventListener('input', () => {
            if (activeEditor) {
                if (group.classList.contains('font-size-group')) updateActiveEditorBaseConfig({ fontSize: Math.max(1, Number(numberInput.value || 1)) });
                else updateActiveEditorBaseConfig({ bgOpacity: Math.max(0, Math.min(100, Number(numberInput.value || 0))) / 100 });
            }
            refreshActiveTextEditor();
            applySelectedPropertiesFromUI(getRangeGroupPropertyKeys(group));
        });
    }
});

let numberInputBlurredByPointer = false;
function blurActiveNumberInputFromOutsidePointer(e) {
    const active = document.activeElement;
    if (!active?.matches?.('input[type="number"]')) return;
    if (e.target === active) {
        numberInputBlurredByPointer = false;
        return;
    }
    active.blur();
    numberInputBlurredByPointer = true;
}
document.addEventListener('pointerdown', blurActiveNumberInputFromOutsidePointer, true);
document.addEventListener('mousedown', blurActiveNumberInputFromOutsidePointer, true);
document.addEventListener('focusin', (e) => {
    if (e.target?.matches?.('input[type="number"]')) numberInputBlurredByPointer = false;
});
document.addEventListener('input', (e) => {
    if (e.target?.matches?.('input[type="number"]')) numberInputBlurredByPointer = false;
});

penColorDots.forEach(dot => {
    dot.addEventListener('click', () => {
        penColorDots.forEach(d => d.classList.remove('active')); dot.classList.add('active');
        penConfig.color = getComputedStyle(dot).backgroundColor;
        updateCanvasCursor();
    });
});
penCustomColor?.addEventListener('input', (e) => {
    penColorDots.forEach(d => d.classList.remove('active')); penConfig.color = e.target.value;
    updateCanvasCursor();
});

document.querySelectorAll('.control-group').forEach(group => {
    const dots = group.querySelectorAll('.color-dot');
    const custom = group.querySelector('.custom-color');
    dots.forEach(dot => {
        dot.addEventListener('contextmenu', (e) => {
            const isTextBgDot = dot.closest('#tb-text') && getTextControlGroupRole(group) === 'background' && !dot.hasAttribute('data-transparent');
            const canEditPreset = (dot.dataset.fill !== 'none'
                && (group.classList.contains('shape-fill-colors') || getStrokePaletteGroupKey(group))) || isTextBgDot;
            if (!canEditPreset) return;
            e.preventDefault();
            e.stopPropagation();
            openPaletteEditor(dot, e.clientX, e.clientY);
        });
        dot.addEventListener('dblclick', (e) => {
            const isTextBgDot = dot.closest('#tb-text') && getTextControlGroupRole(group) === 'background' && !dot.hasAttribute('data-transparent');
            const canEditPreset = (dot.dataset.fill !== 'none'
                && (group.classList.contains('shape-fill-colors') || getStrokePaletteGroupKey(group))) || isTextBgDot;
            if (!canEditPreset) return;
            e.preventDefault();
            e.stopPropagation();
            openPaletteEditor(dot, e.clientX, e.clientY);
        });
        dot.addEventListener('mousedown', (e) => {
            if (activeEditor && isTextForegroundColorGroup(group)) e.preventDefault();
        });
        dot.addEventListener('click', () => {
            dots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            const textGroupRole = getTextControlGroupRole(group);
            if (activeEditor && textGroupRole === 'textColor') {
                applyActiveEditorTextColor(getComputedStyle(dot).backgroundColor);
                return;
            }
            if (activeEditor && textGroupRole === 'background') {
                const isTransparent = dot.hasAttribute('data-transparent');
                updateActiveEditorBaseConfig({
                    borderFill: !isTransparent,
                    bgColor: isTransparent ? 'transparent' : getComputedStyle(dot).backgroundColor
                });
                refreshActiveTextEditor();
                return;
            }
            refreshActiveTextEditor();
            applySelectedPropertiesFromUI(textGroupRole === 'textColor'
                ? ['color']
                : textGroupRole === 'background'
                    ? ['bgColor', 'borderFill']
                    : null);
            updateCanvasCursor();
        });
    });
    custom?.addEventListener('input', () => {
        dots.forEach(d => d.classList.remove('active'));
        const textGroupRole = getTextControlGroupRole(group);
        if (activeEditor && textGroupRole === 'textColor') {
            applyActiveEditorTextColor(custom.value);
            return;
        }
        if (activeEditor && textGroupRole === 'background') {
            updateActiveEditorBaseConfig({
                borderFill: true,
                bgColor: custom.value
            });
            refreshActiveTextEditor();
            return;
        }
        refreshActiveTextEditor();
        applySelectedPropertiesFromUI(textGroupRole === 'textColor'
            ? ['color']
            : textGroupRole === 'background'
                ? ['bgColor', 'borderFill']
                : null);
        updateCanvasCursor();
    });
});
document.querySelectorAll('#tb-text select, #tb-stickynote select, #tb-text input[type="checkbox"], #tb-stickynote input[type="checkbox"]').forEach(control => {
    const syncControl = () => {
        if (activeEditor) {
            if (control.matches('select')) updateActiveEditorBaseConfig({ font: control.value });
            else updateActiveEditorBaseConfig({ borderFill: !!control.checked });
        }
        refreshActiveTextEditor();
        applySelectedPropertiesFromUI(control.matches('select') ? ['font'] : ['borderFill']);
    };
    control.addEventListener('pointerdown', () => {
        suppressEditorSelectionRestore = true;
        setTimeout(() => { suppressEditorSelectionRestore = false; }, 600);
    });
    control.addEventListener('change', syncControl);
    control.addEventListener('input', syncControl);
});

function getSelectedFillStyle() {
    return document.querySelector('#shape-fill-style-picker .shape-fill-style-menu button.active')?.dataset.val || 'solid';
}

function getSelectedBucketFillStyle() {
    return document.querySelector('#bucket-fill-style-picker .shape-fill-style-menu button.active')?.dataset.val || 'solid';
}

function closeFillStyleMenu(selector = '#shape-fill-style-picker') {
    const picker = document.querySelector(selector);
    picker?.classList.remove('open');
    picker?.querySelector('.shape-fill-style-trigger')?.setAttribute('aria-expanded', 'false');
    picker?.querySelector('.shape-fill-style-menu')?.setAttribute('aria-hidden', 'true');
}

function bindFillStylePicker(selector, onChange) {
    document.querySelector(`${selector} .shape-fill-style-trigger`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        const picker = document.querySelector(selector);
        const nextOpen = !picker?.classList.contains('open');
        picker?.classList.toggle('open', nextOpen);
        picker?.querySelector('.shape-fill-style-trigger')?.setAttribute('aria-expanded', String(nextOpen));
        picker?.querySelector('.shape-fill-style-menu')?.setAttribute('aria-hidden', String(!nextOpen));
    });

    document.querySelectorAll(`${selector} .shape-fill-style-menu button`).forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            onChange(button.dataset.val || 'solid');
            closeFillStyleMenu(selector);
            renderCanvas();
        });
    });
}

bindFillStylePicker('#shape-fill-style-picker', (style) => {
    syncShapeFillStyleButtons(style);
    applySelectedPropertiesFromUI(['fillStyle']);
});

bindFillStylePicker('#bucket-fill-style-picker', (style) => {
    syncBucketFillStyleButtons(style);
    applySelectedPropertiesFromUI(['fillStyle']);
});

function closeTextFormatMenu(selector) {
    const picker = document.querySelector(selector);
    picker?.classList.remove('open');
    picker?.querySelector('.text-format-trigger')?.setAttribute('aria-expanded', 'false');
    picker?.querySelector('.text-format-menu')?.setAttribute('aria-hidden', 'true');
}

function bindTextFormatPicker(selector) {
    const picker = document.querySelector(selector);
    if (!picker) return;

    picker.querySelector('.text-format-trigger')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = !picker.classList.contains('open');
        picker.classList.toggle('open', nextOpen);
        picker.querySelector('.text-format-trigger')?.setAttribute('aria-expanded', String(nextOpen));
        picker.querySelector('.text-format-menu')?.setAttribute('aria-hidden', String(!nextOpen));

        const otherSelector = selector === '#text-format-picker-text' ? '#text-format-picker-note' : '#text-format-picker-text';
        closeTextFormatMenu(otherSelector);
    });

    picker.querySelector('.text-format-menu')?.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

bindTextFormatPicker('#text-format-picker-text');
bindTextFormatPicker('#text-format-picker-note');

document.getElementById('shape-point-style-select')?.addEventListener('change', () => {
    applySelectedPropertiesFromUI(['pointStyle']);
    renderCanvas();
});

/*
document.querySelector('#shape-fill-style-picker .shape-fill-style-trigger')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const picker = document.getElementById('shape-fill-style-picker');
    const nextOpen = !picker?.classList.contains('open');
    picker?.classList.toggle('open', nextOpen);
    picker?.querySelector('.shape-fill-style-trigger')?.setAttribute('aria-expanded', String(nextOpen));
    picker?.querySelector('.shape-fill-style-menu')?.setAttribute('aria-hidden', String(!nextOpen));
});

document.querySelectorAll('#shape-fill-style-picker .shape-fill-style-menu button').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        syncShapeFillStyleButtons(button.dataset.val || 'solid');
        closeFillStyleMenu();
        applySelectedPropertiesFromUI(['fillStyle']);
        renderCanvas();
    });
});
*/

// ==============================================================================
// KHỐI 5: ĐIỀU KHIỂN NÚT ICON TRỰC QUAN (SEGMENTED CONTROLS)
// ==============================================================================
document.querySelectorAll('.btn-group').forEach(group => {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
            if (group.classList.contains('text-style-group') || 
                (activeEditor && (isTextHorizontalAlignGroup(group) || isTextVerticalAlignGroup(group)))) {
                e.preventDefault();
            }
        });
        btn.addEventListener('click', () => {
            if (btn.id && (btn.id.startsWith('btn-') || btn.hasAttribute('data-type'))) return;

            if (group.classList.contains('text-style-group')) {
                if (activeEditor) {
                    applyActiveEditorTextStyle(btn.dataset.style);
                    return;
                } else {
                    btn.classList.toggle('active');
                }
            } else if (activeEditor && isTextHorizontalAlignGroup(group)) {
                applyActiveEditorAlignment(btn.dataset.val);
                return;
            } else if (activeEditor && isTextVerticalAlignGroup(group)) {
                updateActiveEditorBaseConfig({ valign: btn.dataset.val });
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                refreshActiveTextEditor();
                return;
            } else {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
            refreshActiveTextEditor();
            applySelectedPropertiesFromUI(group.classList.contains('text-style-group')
                ? [btn.dataset.style]
                : isTextHorizontalAlignGroup(group)
                    ? ['align']
                    : isTextVerticalAlignGroup(group)
                        ? ['valign']
                    : null);

            const val = btn.getAttribute('data-val');

            if (group.classList.contains('stroke-style-group')) {
                penConfig.style = val;
                penConfig.dash = getDashArray(val, penConfig.size);
                penConfig.lineCap = val === 'dotted' ? 'round' : (val === 'dashed' ? 'butt' : 'round');
                
                document.querySelectorAll('.stroke-style-group').forEach(g => {
                    const btns = g.querySelectorAll('button');
                    btns.forEach(b => {
                        if(b.getAttribute('data-val') === val) b.classList.add('active');
                        else b.classList.remove('active');
                    });
                });

            } else if (group.classList.contains('creation-mode-group')) {
                const target = getCreationScopeItem(group.dataset.createScope);
                if (target) setCreationMode(target.scope, target.item, val);
            } else if (group.classList.contains('eraser-mode-group')) {
                if (val === 'gap') {
                    showContextHint(i18n[currentLang].hint_gap_eraser || i18n.vi.hint_gap_eraser);
                } else {
                    hideContextHint();
                }
            }
        });
    });
});

// ==============================================================================
// KHỐI 5.5: WHITEBOARD ENGINE - OBJECTS, DRAWING, SELECT, PAN, ERASER, TEXT
// ==============================================================================
let boardObjects = [];
let hasUnsavedChanges = false;
const laserObjects = [];
let selectedIds = new Set();
let undoStack = [];
let redoStack = [];
let nextObjectId = 1;
let interaction = null;
let activeEditor = null;
let eraserPreview = null;
let selectionFrame = null;
let internalClipboard = [];
let noteHoverAction = null;
let notePressedAction = null;
let lastMouseScreen = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let lastRawPoint = null;
let laserAnimationRunning = false;
let ignoreNextDocumentClick = false;
function smoothPoints(points, iterations = 2) {
    if (points.length < 3) return points.map(clonePoint);
    let pts = points.map(clonePoint);
    for (let iter = 0; iter < iterations; iter++) {
        const nextPts = [clonePoint(pts[0])];
        for (let i = 1; i < pts.length - 1; i++) {
            const newPt = {
                x: 0.25 * pts[i-1].x + 0.5 * pts[i].x + 0.25 * pts[i+1].x,
                y: 0.25 * pts[i-1].y + 0.5 * pts[i].y + 0.25 * pts[i+1].y
            };
            if (pts[i].w !== undefined) {
                const prevW = pts[i-1].w !== undefined ? pts[i-1].w : pts[i].w;
                const nextW = pts[i+1].w !== undefined ? pts[i+1].w : pts[i].w;
                newPt.w = 0.25 * prevW + 0.5 * pts[i].w + 0.25 * nextW;
            }
            if (pts[i].rawW !== undefined) {
                const prevRaw = pts[i-1].rawW !== undefined ? pts[i-1].rawW : pts[i].rawW;
                const nextRaw = pts[i+1].rawW !== undefined ? pts[i+1].rawW : pts[i].rawW;
                newPt.rawW = 0.25 * prevRaw + 0.5 * pts[i].rawW + 0.25 * nextRaw;
            }
            nextPts.push(newPt);
        }
        nextPts.push(clonePoint(pts[pts.length - 1]));
        pts = nextPts;
    }
    return pts;
}

function getSmoothedStrokePoints(points, iterations = 2) {
    if (points.length < 4) return points.map(clonePoint);
    const pts = smoothPoints(points, iterations);
    if (pts.length > 140) return pts;
    const result = [clonePoint(pts[0])];

    for (let i = 1; i < pts.length - 1; i++) {
        const current = pts[i];
        const next = pts[i + 1];
        result.push(clonePoint(current));

        const mid = {
            x: (current.x + next.x) / 2,
            y: (current.y + next.y) / 2
        };
        if (current.w !== undefined || next.w !== undefined) {
            const currentW = current.w ?? next.w;
            const nextW = next.w ?? current.w;
            mid.w = (currentW + nextW) / 2;
        }
        if (current.rawW !== undefined || next.rawW !== undefined) {
            const currentRaw = current.rawW ?? next.rawW;
            const nextRaw = next.rawW ?? current.rawW;
            mid.rawW = (currentRaw + nextRaw) / 2;
        }
        result.push(mid);
    }

    result.push(clonePoint(pts[pts.length - 1]));
    return result;
}

const strokeRenderPointCache = new WeakMap();
function getVariableWidthRenderPoints(points) {
    if (points.length < 4) return points;
    const cached = strokeRenderPointCache.get(points);
    const firstPoint = points[0];
    const lastPoint = points[points.length - 1];
    if (
        cached
        && cached.length === points.length
        && cached.firstPoint === firstPoint
        && cached.lastPoint === lastPoint
        && cached.firstX === firstPoint.x
        && cached.firstY === firstPoint.y
        && cached.lastX === lastPoint.x
        && cached.lastY === lastPoint.y
    ) {
        return cached.points;
    }
    const smoothed = getSmoothedStrokePoints(points, points.length > 8 ? 2 : 1);
    strokeRenderPointCache.set(points, {
        length: points.length,
        firstPoint,
        lastPoint,
        firstX: firstPoint.x,
        firstY: firstPoint.y,
        lastX: lastPoint.x,
        lastY: lastPoint.y,
        points: smoothed
    });
    return smoothed;
}

function getPenTaperFactor(index, taperCount) {
    if (taperCount <= 0) return 1;
    const minFactor = 0.62;
    return minFactor + (1 - minFactor) * Math.min(1, index / taperCount);
}
let eraserPointerVisible = false;
let applyingEditorStyles = false;
let suppressEditorSelectionRestore = false;
let renderingBucketFillSource = false;
const bucketFillImageCache = new Map();
let objectContextMenu = null;
let objectContextMenuWorldPoint = null;
let pendingInsertTarget = null;
let lastRightClick = null;

const HIT_TOLERANCE = 8;
const TEXT_PADDING = 8;
const NOTE_PADDING = 12;
const TEXT_EDITOR_EXTRA_WIDTH = 14;
const TEXT_EDITOR_EXTRA_HEIGHT = 4;
const NOTE_MIN_WIDTH = 220;
const NOTE_MIN_HEIGHT = 140;
const NOTE_HEADER_HEIGHT = 34;
const NOTE_BUTTON_SIZE = 22;
const NOTE_PIN_BUTTON_WIDTH = 46;
const NOTE_BUTTON_MARGIN = 8;
const HANDLE_SIZE = 9;
const ROTATE_HANDLE_OFFSET = 34;
const MIN_TRANSFORM_SIZE = 8;
const MIN_ZOOM = 0.01;
const MAX_ZOOM = 5;
const DRAG_CREATE_MIN_DISTANCE = 3;
const PAN_DRAG_THRESHOLD = 3;
const RIGHT_DOUBLE_CLICK_MS = 420;
const eraserCursorEl = document.createElement('div');
eraserCursorEl.className = 'eraser-cursor circle';
document.body.appendChild(eraserCursorEl);

function updateEraserCursor(screenPoint = lastMouseScreen) {
    if (!eraserCursorEl) return;
    const shouldShow = activeTool === 'eraser' && eraserPointerVisible && interaction?.type !== 'pan';
    if (!shouldShow) {
        eraserCursorEl.classList.remove('show');
        return;
    }

    const cfg = getEraserConfig();
    const screenSize = Math.max(4, cfg.size * viewport.scale);
    eraserCursorEl.style.width = `${screenSize}px`;
    eraserCursorEl.style.height = `${screenSize}px`;
    eraserCursorEl.style.transform = `translate(${screenPoint.x}px, ${screenPoint.y}px) translate(-50%, -50%)`;
    eraserCursorEl.className = `eraser-cursor show ${cfg.shape === 'square' ? 'square' : 'circle'} ${cfg.mode}`;
}

function hideEraserCursor() {
    eraserPointerVisible = false;
    eraserCursorEl?.classList.remove('show');
}

function pushHistory() {
    undoStack.push(JSON.stringify(boardObjects));
    if (undoStack.length > 80) undoStack.shift();
    redoStack = [];
    hasUnsavedChanges = true;
}

function updatePaperPosition() {
    if (!canvasContainer) return;
    canvasContainer.style.backgroundPosition = `${viewport?.x || 0}px ${viewport?.y || 0}px`;
    canvasContainer.style.backgroundSize = `${GRID_SIZE * viewport.scale}px ${GRID_SIZE * viewport.scale}px`;
}

function cloneBoardObject(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function identityMatrix() {
    return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
}

function multiplyMatrix(m1, m2) {
    return {
        a: m1.a * m2.a + m1.c * m2.b,
        b: m1.b * m2.a + m1.d * m2.b,
        c: m1.a * m2.c + m1.c * m2.d,
        d: m1.b * m2.c + m1.d * m2.d,
        e: m1.a * m2.e + m1.c * m2.f + m1.e,
        f: m1.b * m2.e + m1.d * m2.f + m1.f
    };
}

function translateMatrix(dx, dy) {
    return { a: 1, b: 0, c: 0, d: 1, e: dx, f: dy };
}

function rotateMatrix(center, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
        a: cos,
        b: sin,
        c: -sin,
        d: cos,
        e: center.x - cos * center.x + sin * center.y,
        f: center.y - sin * center.x - cos * center.y
    };
}

function scaleMatrix(anchor, scaleX, scaleY) {
    return {
        a: scaleX,
        b: 0,
        c: 0,
        d: scaleY,
        e: anchor.x - anchor.x * scaleX,
        f: anchor.y - anchor.y * scaleY
    };
}

function transformPointByMatrix(point, matrix = identityMatrix()) {
    return {
        x: matrix.a * point.x + matrix.c * point.y + matrix.e,
        y: matrix.b * point.x + matrix.d * point.y + matrix.f
    };
}

function invertMatrix(matrix = identityMatrix()) {
    const det = matrix.a * matrix.d - matrix.b * matrix.c;
    if (Math.abs(det) < 0.000001) return identityMatrix();
    return {
        a: matrix.d / det,
        b: -matrix.b / det,
        c: -matrix.c / det,
        d: matrix.a / det,
        e: (matrix.c * matrix.f - matrix.d * matrix.e) / det,
        f: (matrix.b * matrix.e - matrix.a * matrix.f) / det
    };
}

function getParabolaTransform(obj) {
    return obj.parabolaTransform || identityMatrix();
}

function transformParabolaPoint(obj, point) {
    return transformPointByMatrix(point, getParabolaTransform(obj));
}

function inverseTransformParabolaPoint(obj, point) {
    return transformPointByMatrix(point, invertMatrix(getParabolaTransform(obj)));
}

function applyParabolaMatrix(obj, matrix) {
    obj.parabolaTransform = multiplyMatrix(matrix, getParabolaTransform(obj));
}

function transformParabolaSystem(obj, matrix, transformPoint = point => transformPointByMatrix(point, matrix), sizeScale = 1) {
    applyParabolaMatrix(obj, matrix);
    if (obj.eraseSamples) obj.eraseSamples = transformEraserSamples(obj.eraseSamples, transformPoint, sizeScale);
    if (obj.strokeEraseSamples) obj.strokeEraseSamples = transformEraserSamples(obj.strokeEraseSamples, transformPoint, sizeScale);
}

function getObjectsBounds(objects) {
    return unionBounds(objects.map(getObjectBounds));
}

function translateObjectGeometry(obj, dx, dy) {
    if (obj.type === 'graphImage') {
        obj.x += dx;
        obj.y += dy;
        return;
    }
    if (obj.type === 'bucketFill') {
        obj.x += dx;
        obj.y += dy;
        return;
    }
    if (obj.type === 'text') {
        obj.x += dx;
        obj.y += dy;
        return;
    }
    if (obj.type === 'shape2d' && obj.shape === 'parabola3') {
        transformParabolaSystem(obj, translateMatrix(dx, dy), point => ({ x: point.x + dx, y: point.y + dy }));
        return;
    }
    (obj.points || []).forEach(point => {
        point.x += dx;
        point.y += dy;
    });
    translateObjectAttachedGeometry(obj, dx, dy);
}

function copySelectedObjectsToClipboard() {
    const selected = getSelectedObjects();
    if (!selected.length) return false;
    const bounds = getObjectsBounds(selected);
    internalClipboard = selected.map(cloneBoardObject);
    internalClipboard.bounds = bounds ? { ...bounds } : null;
    return true;
}

function pasteClipboardAtPoint(cursor) {
    if (!internalClipboard.length) return false;
    const sourceBounds = internalClipboard.bounds || getObjectsBounds(internalClipboard) || { x: cursor.x, y: cursor.y, width: 0, height: 0 };
    const dx = cursor.x - (sourceBounds.x + sourceBounds.width / 2);
    const dy = cursor.y - (sourceBounds.y + sourceBounds.height / 2);
    pushHistory();
    const pasted = internalClipboard.map(source => {
        const obj = cloneBoardObject(source);
        obj.id = nextObjectId++;
        if (obj.locked) delete obj.locked;
        translateObjectGeometry(obj, dx, dy);
        delete obj.pageIndex;
        return obj;
    });
    boardObjects.push(...pasted);
    selectedIds = new Set(pasted.map(obj => obj.id));
    clearSelectionFrame();
    updatePropertyMenuForSelection();
    renderCanvas();
    return true;
}

function pasteClipboardAtCursor() {
    return pasteClipboardAtPoint(screenToWorld(lastMouseScreen.x, lastMouseScreen.y));
}

function pasteClipboardAtContextPoint() {
    return pasteClipboardAtPoint(objectContextMenuWorldPoint || screenToWorld(lastMouseScreen.x, lastMouseScreen.y));
}

function cutSelectedObjectsToClipboard() {
    if (!copySelectedObjectsToClipboard()) return false;
    deleteObjects(new Set(selectedIds));
    return true;
}

function getSelectedBoardIndexes() {
    const indexes = [];
    boardObjects.forEach((obj, index) => {
        if (selectedIds.has(obj.id)) indexes.push(index);
    });
    return indexes;
}

function moveSelectedLayer(direction) {
    const indexes = getSelectedBoardIndexes();
    if (!indexes.length) return false;
    let changed = false;
    if (direction === 'forward') {
        for (let i = indexes.length - 1; i >= 0; i--) {
            const index = indexes[i];
            if (index >= boardObjects.length - 1 || selectedIds.has(boardObjects[index + 1].id)) continue;
            [boardObjects[index], boardObjects[index + 1]] = [boardObjects[index + 1], boardObjects[index]];
            changed = true;
        }
    } else if (direction === 'backward') {
        for (const index of indexes) {
            if (index <= 0 || selectedIds.has(boardObjects[index - 1].id)) continue;
            [boardObjects[index - 1], boardObjects[index]] = [boardObjects[index], boardObjects[index - 1]];
            changed = true;
        }
    } else if (direction === 'front' || direction === 'back') {
        const selected = [];
        const rest = [];
        boardObjects.forEach(obj => (selectedIds.has(obj.id) ? selected : rest).push(obj));
        boardObjects.splice(0, boardObjects.length, ...(direction === 'front' ? [...rest, ...selected] : [...selected, ...rest]));
        changed = true;
    }
    if (!changed) return false;
    clearSelectionFrame();
    renderCanvas();
    return true;
}

function duplicateSelectedObjects() {
    const selected = getSelectedObjects();
    if (!selected.length) return false;
    pushHistory();
    const offset = 18 / Math.max(0.2, viewport.scale || 1);
    const clones = selected.map(source => {
        const obj = cloneBoardObject(source);
        obj.id = nextObjectId++;
        if (obj.locked) delete obj.locked;
        translateObjectGeometry(obj, offset, offset);
        delete obj.pageIndex;
        return obj;
    });
    boardObjects.push(...clones);
    selectedIds = new Set(clones.map(obj => obj.id));
    clearSelectionFrame();
    updatePropertyMenuForSelection();
    renderCanvas();
    return true;
}

function transformSelectedObjectsWithMatrix(matrix, options = {}) {
    const originals = cloneSelectedObjects();
    if (!originals.length) return false;
    const rotationDelta = options.rotationDelta || 0;
    const flipX = options.flipX ? -1 : 1;
    const flipY = options.flipY ? -1 : 1;
    const transformPoint = point => transformPointByMatrix(point, matrix);

    originals.forEach(original => {
        const target = getObjectById(original.id);
        if (!target) return;
        if (target.locked) return;
        if (target.type === 'graphImage' || target.type === 'bucketFill') {
            normalizeRectObjectTransform(original);
            const origin = transformPoint({ x: original.x, y: original.y });
            target.x = origin.x;
            target.y = origin.y;
            target.width = original.width;
            target.height = original.height;
            target.scaleX = (original.scaleX ?? 1) * flipX;
            target.scaleY = (original.scaleY ?? 1) * flipY;
            target.rotation = (original.rotation ?? 0) + rotationDelta;
        } else if (target.type === 'text') {
            normalizeObjectTransform(original);
            const origin = transformPoint({ x: original.x, y: original.y });
            target.x = origin.x;
            target.y = origin.y;
            target.scaleX = (original.scaleX ?? 1) * flipX;
            target.scaleY = (original.scaleY ?? 1) * flipY;
            target.rotation = (original.rotation ?? 0) + rotationDelta;
        } else if (target.type === 'shape2d' && target.shape === 'parabola3') {
            target.points = original.points.map(clonePoint);
            if (original.constructionPoints) target.constructionPoints = original.constructionPoints.map(clonePoint);
            target.parabolaTransform = original.parabolaTransform || identityMatrix();
            if (original.eraseSamples) target.eraseSamples = original.eraseSamples.map(sample => ({ ...sample }));
            if (original.strokeEraseSamples) target.strokeEraseSamples = original.strokeEraseSamples.map(sample => ({ ...sample }));
            transformParabolaSystem(target, matrix, transformPoint, 1);
        } else if (target.points) {
            target.points = original.points.map(transformPoint);
            transformObjectConstructionPoints(target, original, transformPoint);
            if (original.eraseSamples) target.eraseSamples = transformEraserSamples(original.eraseSamples, transformPoint);
            if (original.strokeEraseSamples) target.strokeEraseSamples = transformEraserSamples(original.strokeEraseSamples, transformPoint);
            if (rotationDelta) {
                target.rotation = (original.rotation ?? 0) + rotationDelta;
            } else if (options.flipX || options.flipY) {
                target.rotation = -(original.rotation ?? 0);
            }
            if (options.flipX) {
                target.flippedX = !original.flippedX;
            }
            if (options.flipY) {
                target.flippedY = !original.flippedY;
            }
            if (target.shape === 'sector' && typeof original.sectorDirection === 'number' && (options.flipX || options.flipY)) {
                target.sectorDirection = -original.sectorDirection;
            }
        }
    });
    clearSelectionFrame();
    renderCanvas();
    return true;
}

function transformSelectedAroundBounds(type) {
    const bounds = getSelectionBounds();
    if (!bounds) return false;
    const center = getRectCenter(bounds);
    if (type === 'flip-horizontal') {
        return transformSelectedObjectsWithMatrix(scaleMatrix(center, -1, 1), { flipX: true });
    }
    if (type === 'flip-vertical') {
        return transformSelectedObjectsWithMatrix(scaleMatrix(center, 1, -1), { flipY: true });
    }
    if (type === 'rotate-left') {
        const angle = -Math.PI / 2;
        return transformSelectedObjectsWithMatrix(rotateMatrix(center, angle), { rotationDelta: angle });
    }
    if (type === 'rotate-right') {
        const angle = Math.PI / 2;
        return transformSelectedObjectsWithMatrix(rotateMatrix(center, angle), { rotationDelta: angle });
    }
    return false;
}

function executeObjectContextAction(action) {
    if (action.startsWith('a4-rotate-page-')) {
        const pageIdx = parseInt(action.substring('a4-rotate-page-'.length), 10);
        rotateA4Page(pageIdx);
        return true;
    }
    if (action === 'a4-toggle-gaps') {
        const centersBefore = getPageCenters();
        
        isSeamlessPages = !isSeamlessPages;
        
        const centersAfter = getPageCenters();
        
        boardObjects.forEach(obj => {
            if (obj) {
                shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
            }
        });

        undoStack = undoStack.map(snapshot => {
            const list = JSON.parse(snapshot);
            list.forEach(obj => {
                if (obj) {
                    shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
                }
            });
            return JSON.stringify(list);
        });

        redoStack = redoStack.map(snapshot => {
            const list = JSON.parse(snapshot);
            list.forEach(obj => {
                if (obj) {
                    shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
                }
            });
            return JSON.stringify(list);
        });

        if (activeEditor) {
            refreshActiveTextEditor();
        }
        clearSelectionFrame();
        clearPageIndexCache();
        renderCanvas();
        return true;
    }

    if (action === 'paste') return pasteClipboardAtContextPoint();
    if (action === 'insert-image') return openImageInsertPicker(objectContextMenuWorldPoint);
    if (action === 'insert-pdf') return openPdfInsertPicker(objectContextMenuWorldPoint);
    if (action === 'select-all') { selectAllObjects(); return true; }
    if (action === 'toggle-sidebar') { document.body.classList.toggle('zen-mode'); return true; }
    if (action === 'toggle-topbar') { toggleTopbarCollapsed(); return true; }
    if (action === 'copy') return copySelectedObjectsToClipboard();
    if (action === 'toggle-points') {
        let shapes = getSelectedObjects().filter(obj => obj.type === 'shape2d');
        if (!shapes.length && objectContextMenuWorldPoint) {
            const hit = findTopObject(objectContextMenuWorldPoint, { includeLocked: true });
            if (hit && hit.type === 'shape2d') {
                shapes = [hit];
            }
        }
        if (!shapes.length) return false;
        pushHistory();
        const allPointsShown = shapes.every(obj => obj.showPoints);
        shapes.forEach(obj => {
            obj.showPoints = !allPointsShown;
        });
        renderCanvas();
        return true;
    }
    if (action === 'toggle-lock') {
        const selected = getSelectedObjects();
        if (!selected.length) return false;
        pushHistory();
        const shouldLock = !selected.every(obj => obj.locked);
        selected.forEach(obj => { obj.locked = shouldLock; });
        if (shouldLock) selectedIds.clear();
        clearSelectionFrame();
        updatePropertyMenuForSelection();
        renderCanvas();
        return true;
    }
    if (action === 'delete') {
        if (!selectedIds.size) return false;
        deleteObjects(new Set(selectedIds));
        return true;
    }
    if (!selectedIds.size) return false;
    let changed = false;
    if (['forward', 'backward', 'front', 'back'].includes(action)) {
        pushHistory();
        changed = moveSelectedLayer(action);
        if (!changed) undoStack.pop();
    } else if (action === 'duplicate') {
        changed = duplicateSelectedObjects();
    } else if (['flip-horizontal', 'flip-vertical', 'rotate-left', 'rotate-right'].includes(action)) {
        pushHistory();
        changed = transformSelectedAroundBounds(action);
        if (!changed) undoStack.pop();
    }
    if (changed) updatePropertyMenuForSelection();
    return changed;
}

function restoreSnapshot(snapshot) {
    boardObjects.splice(0, boardObjects.length, ...JSON.parse(snapshot));
    nextObjectId = Math.max(1, ...boardObjects.map(obj => obj.id || 0), ...laserObjects.map(obj => obj.id || 0)) + 1;
    selectedIds.clear();
    clearSelectionFrame();
    clearPageIndexCache();
    showTopbarForTool(activeTool);
    renderCanvas();
}

function undoBoard() {
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(boardObjects));
    restoreSnapshot(undoStack.pop());
    hasUnsavedChanges = true;
}

function redoBoard() {
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(boardObjects));
    restoreSnapshot(redoStack.pop());
    hasUnsavedChanges = true;
}

function serializeToolbarState() {
    const state = {};
    const panels = ['tb-select', 'tb-pen', 'tb-eraser', 'tb-fill', 'tb-highlight', 'tb-laser', 'tb-shape', 'tb-text', 'tb-stickynote'];
    panels.forEach(id => {
        const panel = document.getElementById(id);
        if (!panel) return;
        state[id] = {
            inputs: [],
            buttons: [],
            selects: [],
            colorDots: []
        };
        // 1. Inputs (range, number, color, etc.)
        panel.querySelectorAll('input').forEach((input, index) => {
            state[id].inputs.push({
                index,
                type: input.type,
                value: input.value
            });
        });
        // 2. Selects
        panel.querySelectorAll('select').forEach((sel, index) => {
            state[id].selects.push({
                index,
                value: sel.value
            });
        });
        // 3. Active buttons
        panel.querySelectorAll('button').forEach((btn, index) => {
            if (btn.classList.contains('active')) {
                state[id].buttons.push(index);
            }
        });
        // 4. Active color dots
        panel.querySelectorAll('.color-dot').forEach((dot, index) => {
            if (dot.classList.contains('active')) {
                state[id].colorDots.push(index);
            }
        });
    });
    return state;
}

function deserializeToolbarState(state) {
    if (!state) return;
    Object.keys(state).forEach(id => {
        const panel = document.getElementById(id);
        if (!panel) return;
        const s = state[id];
        
        // 1. Inputs
        if (s.inputs) {
            const inputs = panel.querySelectorAll('input');
            s.inputs.forEach(item => {
                const input = inputs[item.index];
                if (input && input.value !== item.value) {
                    input.value = item.value;
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
        }
        
        // 2. Selects
        if (s.selects) {
            const selects = panel.querySelectorAll('select');
            s.selects.forEach(item => {
                const select = selects[item.index];
                if (select && select.value !== item.value) {
                    select.value = item.value;
                    select.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
        }
        
        // 3. Active buttons
        if (s.buttons) {
            const buttons = panel.querySelectorAll('button');
            buttons.forEach((btn, idx) => {
                const isCurrentlyActive = btn.classList.contains('active');
                const shouldBeActive = s.buttons.includes(idx);
                if (isCurrentlyActive !== shouldBeActive) {
                    btn.click();
                }
            });
        }
        
        // 4. Active color dots
        if (s.colorDots) {
            const dots = panel.querySelectorAll('.color-dot');
            dots.forEach((dot, idx) => {
                const isCurrentlyActive = dot.classList.contains('active');
                const shouldBeActive = s.colorDots.includes(idx);
                if (isCurrentlyActive !== shouldBeActive) {
                    dot.click();
                }
            });
        }
    });
}

function getCurrentAppConfigPayload() {
    let paperBg = 'default';
    if (document.body.classList.contains('paper-yellow')) paperBg = 'yellow';
    else if (document.body.classList.contains('paper-blue')) paperBg = 'blue';
    else if (document.body.classList.contains('paper-green')) paperBg = 'green';
    else if (document.body.classList.contains('paper-black')) paperBg = 'black';
    return {
        version: 1,
        workspaceMode,
        viewport: { ...viewport },
        preferences: JSON.parse(JSON.stringify(userPreferences)),
        toolbarState: serializeToolbarState(),
        toolState: { activeTool, activeShape2d, activeShape3d },
        gridSize: GRID_SIZE,
        gridState: {
            dot: !!gridDot?.classList.contains('active'),
            hor: !!gridHor?.classList.contains('active'),
            ver: !!gridVer?.classList.contains('active')
        },
        paperBg: {
            preset: paperBg,
            customColor: document.body.style.getPropertyValue('--canvas-bg') || null,
            customInputValue: document.getElementById('custom-canvas-bg')?.value || null
        },
        theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light',
        lang: currentLang
    };
}

function persistAppConfig() {
    try {
        localStorage.setItem(APP_CONFIG_STORAGE_KEY, JSON.stringify(getCurrentAppConfigPayload()));
    } catch (e) {}
}

function loadPersistedAppConfig() {
    try {
        return JSON.parse(localStorage.getItem(APP_CONFIG_STORAGE_KEY) || 'null');
    } catch {
        return null;
    }
}

function applyPersistedAppConfig(config) {
    if (!config || typeof config !== 'object') return false;
    if (config.preferences) applyUserPreferences(config.preferences);
    if (config.toolbarState) deserializeToolbarState(config.toolbarState);
    if (config.gridSize) {
        GRID_SIZE = config.gridSize;
        if (gridSizeSlider) gridSizeSlider.value = GRID_SIZE;
        if (gridSizeVal) gridSizeVal.innerText = `${GRID_SIZE}px`;
    }
    if (config.gridState) {
        gridDot?.classList.toggle('active', !!config.gridState.dot);
        gridHor?.classList.toggle('active', !!config.gridState.hor);
        gridVer?.classList.toggle('active', !!config.gridState.ver);
    }
    if (config.paperBg) {
        document.body.classList.remove('paper-yellow', 'paper-blue', 'paper-green', 'paper-black');
        document.body.style.removeProperty('--canvas-bg');
        document.body.style.removeProperty('--grid-color');
        if (config.paperBg.preset && config.paperBg.preset !== 'default') document.body.classList.add(`paper-${config.paperBg.preset}`);
        if (config.paperBg.customColor) {
            document.body.style.setProperty('--canvas-bg', config.paperBg.customColor);
            document.body.style.setProperty('--grid-color', generateAdaptiveGridColor(config.paperBg.customColor));
        }
        const customBg = document.getElementById('custom-canvas-bg');
        if (customBg && config.paperBg.customInputValue) customBg.value = config.paperBg.customInputValue;
    }
    if (config.theme) {
        document.body.classList.toggle('dark-mode', config.theme === 'dark');
        updateThemeButton();
    }
    if (config.lang && config.lang !== currentLang) {
        currentLang = config.lang === 'en' ? 'en' : 'vi';
        updateLanguageButton();
        updateLanguage();
    }
    if (config.toolState?.activeShape2d) activeShape2d = config.toolState.activeShape2d;
    if (config.toolState?.activeShape3d) activeShape3d = config.toolState.activeShape3d;
    if (config.viewport?.scale) {
        viewport = {
            x: Number(config.viewport.x) || 0,
            y: Number(config.viewport.y) || 0,
            scale: clampZoom(Number(config.viewport.scale) || 1)
        };
    }
    syncCreationModeControls();
    syncActiveShapeIndicator();
    updateSnapGridButton();
    updateGridDisplay();
    updateZoomLabel();
    if (config.toolState?.activeTool) selectTool(config.toolState.activeTool);
    renderCanvas();
    return true;
}

let persistAppConfigTimer = null;
function schedulePersistAppConfig() {
    clearTimeout(persistAppConfigTimer);
    persistAppConfigTimer = setTimeout(persistAppConfig, 250);
}

document.addEventListener('input', (e) => {
    if (e.target?.closest?.('#main-topbar, #settings-panel')) schedulePersistAppConfig();
});
document.addEventListener('change', (e) => {
    if (e.target?.closest?.('#main-topbar, #settings-panel')) schedulePersistAppConfig();
});
document.addEventListener('click', (e) => {
    if (e.target?.closest?.('#main-topbar, #settings-panel, .sidebar')) schedulePersistAppConfig();
});
window.addEventListener('beforeunload', persistAppConfig);

function getBoardSavePayload() {
    let paperBg = 'default';
    if (document.body.classList.contains('paper-yellow')) paperBg = 'yellow';
    else if (document.body.classList.contains('paper-blue')) paperBg = 'blue';
    else if (document.body.classList.contains('paper-green')) paperBg = 'green';
    else if (document.body.classList.contains('paper-black')) paperBg = 'black';
    
    const canvasBgColor = document.body.style.getPropertyValue('--canvas-bg') || null;
    const customCanvasBgInputValue = document.getElementById('custom-canvas-bg')?.value || null;

    return {
        app: 'EduBoard',
        version: 2,
        savedAt: new Date().toISOString(),
        viewport: { ...viewport },
        preferences: JSON.parse(JSON.stringify(userPreferences)),
        toolState: {
            activeTool,
            activeShape2d,
            activeShape3d
        },
        objects: JSON.parse(JSON.stringify(boardObjects)),
        
        workspaceMode,
        pages: pages.map(p => ({ id: p.id, isLandscape: !!p.isLandscape })),
        currentPageIndex,
        a4LayoutMode,
        isSeamlessPages,
        gridSize: GRID_SIZE,
        gridState: {
            dot: !!(gridDot?.classList.contains('active')),
            hor: !!(gridHor?.classList.contains('active')),
            ver: !!(gridVer?.classList.contains('active'))
        },
        paperBg: {
            preset: paperBg,
            customColor: canvasBgColor,
            customInputValue: customCanvasBgInputValue
        },
        
        // Extended Freeze options
        toolbarState: serializeToolbarState(),
        theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light',
        lang: currentLang,
        hintsEnabled,
        shape2dConfig,
        shape3dConfig
    };
}

function normalizeLoadedBoardPayload(payload) {
    if (Array.isArray(payload)) return { objects: payload, preferences: null, viewport: null, toolState: null };
    if (!payload || typeof payload !== 'object') throw new Error('Invalid board JSON');
    const objects = payload.objects || payload.boardObjects || payload.items;
    if (!Array.isArray(objects)) throw new Error('Board JSON does not contain an object list');
    return {
        objects,
        preferences: payload.preferences || null,
        viewport: payload.viewport || null,
        toolState: payload.toolState || null,
        workspaceMode: payload.workspaceMode || null,
        pages: payload.pages || null,
        currentPageIndex: payload.currentPageIndex !== undefined ? payload.currentPageIndex : null,
        a4LayoutMode: payload.a4LayoutMode || null,
        isSeamlessPages: payload.isSeamlessPages !== undefined ? !!payload.isSeamlessPages : null,
        gridSize: payload.gridSize || null,
        gridState: payload.gridState || null,
        paperBg: payload.paperBg || null,
        
        // Extended Freeze options
        toolbarState: payload.toolbarState || null,
        theme: payload.theme || null,
        lang: payload.lang || null,
        hintsEnabled: payload.hintsEnabled !== undefined ? !!payload.hintsEnabled : null,
        shape2dConfig: payload.shape2dConfig || null,
        shape3dConfig: payload.shape3dConfig || null
    };
}

function saveBoardJson() {
    commitActiveEditor();
    const payload = getBoardSavePayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    link.href = url;
    link.download = `eduboard-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    hasUnsavedChanges = false;
}

function loadBoardJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const fileText = reader.result;
            if (boardObjects.length === 0) {
                loadBoardJsonFromText(fileText);
            } else {
                const loaded = normalizeLoadedBoardPayload(JSON.parse(fileText));
                const targetMode = loaded.workspaceMode || workspaceMode;
                try {
                    localStorage.setItem('eduboard:pending-json-load', fileText);
                } catch (e) {
                    alert('Không thể lưu tạm thời JSON (Local Storage không khả dụng).');
                    return;
                }
                const url = window.location.href.split('?')[0] + '?mode=' + targetMode + '&loadPendingJson=1';
                window.open(url, '_blank');
            }
        } catch (error) {
            alert(`Không thể tải JSON: ${error.message}`);
        }
    };
    reader.readAsText(file);
}

function loadBoardJsonFromText(text) {
    const loaded = normalizeLoadedBoardPayload(JSON.parse(text));
    commitActiveEditor();
    
    // 1. Change mode first if needed
    const targetMode = loaded.workspaceMode || workspaceMode;
    if (workspaceMode !== targetMode) {
        executeWorkspaceModeChange(targetMode);
    }
    
    // 2. Overwrite boardObjects
    boardObjects.splice(0, boardObjects.length, ...JSON.parse(JSON.stringify(loaded.objects)));
    
    // 3. Overwrite pages and A4 layout parameters if in A4 mode
    if (targetMode === 'a4') {
        if (loaded.pages && Array.isArray(loaded.pages)) {
            pages = loaded.pages.map(p => ({
                id: p.id,
                isLandscape: !!p.isLandscape,
                boardObjects: [],
                undoStack: [],
                redoStack: []
            }));
        } else {
            pages = [{ id: 1, isLandscape: false, boardObjects: [], undoStack: [], redoStack: [] }];
        }
        
        if (loaded.currentPageIndex !== null && loaded.currentPageIndex >= 0 && loaded.currentPageIndex < pages.length) {
            currentPageIndex = loaded.currentPageIndex;
        } else {
            currentPageIndex = 0;
        }
        
        if (loaded.a4LayoutMode) {
            a4LayoutMode = loaded.a4LayoutMode;
            // Sync layout option active states in the popup/picker
            document.querySelectorAll('.layout-option').forEach(opt => {
                opt.classList.toggle('active', opt.getAttribute('data-layout') === a4LayoutMode);
            });
            const activeOption = document.querySelector(`.layout-option[data-layout="${a4LayoutMode}"]`);
            const svg = activeOption?.querySelector('svg');
            const btnA4Layout = document.getElementById('btn-a4-layout');
            if (svg && btnA4Layout) {
                btnA4Layout.innerHTML = svg.outerHTML;
            }
        }
        
        if (loaded.isSeamlessPages !== null) {
            isSeamlessPages = loaded.isSeamlessPages;
        }
        
        updatePageIndicator();
    } else {
        pages = [{ id: 1, isLandscape: false, boardObjects: [], undoStack: [], redoStack: [] }];
        currentPageIndex = 0;
    }
    
    // 4. Grid display size and toggles
    if (loaded.gridSize) {
        GRID_SIZE = loaded.gridSize;
        if (gridSizeSlider) gridSizeSlider.value = GRID_SIZE;
        if (gridSizeVal) gridSizeVal.innerText = `${GRID_SIZE}px`;
    }
    if (loaded.gridState) {
        if (gridDot) gridDot.classList.toggle('active', !!loaded.gridState.dot);
        if (gridHor) gridHor.classList.toggle('active', !!loaded.gridState.hor);
        if (gridVer) gridVer.classList.toggle('active', !!loaded.gridState.ver);
    }
    updateGridDisplay();
    
    // 5. Paper background
    if (loaded.paperBg) {
        document.body.classList.remove('paper-yellow', 'paper-blue', 'paper-green', 'paper-black');
        document.body.style.removeProperty('--canvas-bg'); 
        document.body.style.removeProperty('--grid-color');
        
        const bgType = loaded.paperBg.preset;
        if (bgType && bgType !== 'default') {
            document.body.classList.add('paper-' + bgType);
        }
        if (loaded.paperBg.customColor) {
            document.body.style.setProperty('--canvas-bg', loaded.paperBg.customColor);
            document.body.style.setProperty('--grid-color', generateAdaptiveGridColor(loaded.paperBg.customColor));
        }
        if (loaded.paperBg.customInputValue && document.getElementById('custom-canvas-bg')) {
            document.getElementById('custom-canvas-bg').value = loaded.paperBg.customInputValue;
        }
    }
    
    // 6. Restore theme
    if (loaded.theme) {
        const isDarkCurrently = document.body.classList.contains('dark-mode');
        const shouldBeDark = loaded.theme === 'dark';
        if (isDarkCurrently !== shouldBeDark) {
            toggleTheme();
        }
    }
    
    // 7. Restore language
    if (loaded.lang && loaded.lang !== currentLang) {
        toggleLanguage();
    }
    
    // 8. Restore hints
    if (loaded.hintsEnabled !== null) {
        hintsEnabled = loaded.hintsEnabled;
        syncHintToggle();
        if (!hintsEnabled) hideContextHint(true);
    }
    
    // 9. Restore shape configurations
    if (loaded.shape2dConfig) {
        shape2dConfig = loaded.shape2dConfig;
        applyShape2dMenuCustomization();
    }
    if (loaded.shape3dConfig) {
        shape3dConfig = loaded.shape3dConfig;
        applyShape3dMenuCustomization();
    }

    if (loaded.preferences) applyUserPreferences(loaded.preferences);
    
    // 10. Restore toolbar state (inputs, selects, buttons, dots)
    if (loaded.toolbarState) {
        deserializeToolbarState(loaded.toolbarState);
    }
    
    if (loaded.viewport && Number.isFinite(loaded.viewport.scale)) {
        viewport = {
            x: Number(loaded.viewport.x) || 0,
            y: Number(loaded.viewport.y) || 0,
            scale: clampZoom(Number(loaded.viewport.scale) || 1)
        };
        if (targetMode === 'a4') {
            constrainA4Viewport();
        }
    }
    
    nextObjectId = Math.max(1, ...boardObjects.map(obj => obj.id || 0), ...laserObjects.map(obj => obj.id || 0)) + 1;
    undoStack = [];
    redoStack = [];
    selectedIds.clear();
    clearSelectionFrame();
    clearPageIndexCache();
    
    if (loaded.toolState?.activeShape2d) {
        const shapeItem = document.querySelector(`[data-shape2d="${loaded.toolState.activeShape2d}"]`);
        if (shapeItem) {
            activeShape2d = loaded.toolState.activeShape2d;
            getShape2dMenuItems().forEach(btn => btn.classList.toggle('active', btn === shapeItem));
            syncActiveShapeIndicator();
        }
    }
    if (loaded.toolState?.activeShape3d) {
        const shapeItem = document.querySelector(`[data-shape3d="${loaded.toolState.activeShape3d}"]`);
        if (shapeItem) {
            activeShape3d = loaded.toolState.activeShape3d;
            document.querySelectorAll('#shape3d-menu [data-shape3d]').forEach(btn => btn.classList.toggle('active', btn === shapeItem));
            syncActiveShapeIndicator();
        }
    }
    selectTool(loaded.toolState?.activeTool || 'select');
    updateZoomLabel();
    renderCanvas();
    persistAppConfig();
    hasUnsavedChanges = false;
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error || new Error('Cannot read file'));
        reader.readAsDataURL(file);
    });
}

function loadImageElement(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Cannot load image'));
        img.src = src;
    });
}

function getVisibleCenterWorld() {
    return screenToWorld(canvasCssSize.width / 2, canvasCssSize.height / 2);
}

function fitMediaSize(width, height, maxScreenWidth = 0.72, maxScreenHeight = 0.78) {
    const maxWidth = (canvasCssSize.width * maxScreenWidth) / Math.max(0.1, viewport.scale || 1);
    const maxHeight = (canvasCssSize.height * maxScreenHeight) / Math.max(0.1, viewport.scale || 1);
    const scale = Math.min(1, maxWidth / Math.max(1, width), maxHeight / Math.max(1, height));
    return {
        width: Math.max(1, width * scale),
        height: Math.max(1, height * scale)
    };
}

function makeGraphImageObject(dataUrl, width, height, centerPoint = getVisibleCenterWorld()) {
    const fitted = fitMediaSize(width, height);
    return {
        id: nextObjectId++,
        type: 'graphImage',
        imageDataUrl: dataUrl,
        x: centerPoint.x - fitted.width / 2,
        y: centerPoint.y - fitted.height / 2,
        width: fitted.width,
        height: fitted.height,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        alpha: 1
    };
}

async function insertImageFile(file, centerPoint = getVisibleCenterWorld()) {
    if (!file) return false;
    const dataUrl = await readFileAsDataUrl(file);
    const img = await loadImageElement(dataUrl);
    const obj = makeGraphImageObject(dataUrl, getBitmapWidth(img) || img.width, getBitmapHeight(img) || img.height, centerPoint);
    bucketFillImageCache.set(dataUrl, img);
    pushHistory();
    boardObjects.push(obj);
    selectedIds = new Set([obj.id]);
    clearSelectionFrame();
    selectTool('select');
    updatePropertyMenuForSelection();
    renderCanvas();
    return true;
}

function ensurePdfJsLibrary() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-eduboard-pdfjs]');
        if (existing) {
            existing.addEventListener('load', () => resolve(window.pdfjsLib));
            existing.addEventListener('error', reject);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.dataset.eduboardPdfjs = 'true';
        script.onload = () => resolve(window.pdfjsLib);
        script.onerror = () => reject(new Error('Cannot load PDF renderer'));
        document.head.appendChild(script);
    }).then(pdfjs => {
        if (!pdfjs) throw new Error('Cannot load PDF renderer');
        pdfjs.GlobalWorkerOptions ||= {};
        pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        return pdfjs;
    });
}

const PDF_POINT_TO_CSS_PIXEL = 96 / 72;
const PDF_RENDER_PIXEL_RATIO = 2;

function parsePdfPageSelection(value, pageCount) {
    const raw = String(value || '').trim();
    if (!raw) {
        return { error: currentLang === 'en' ? 'Enter pages to insert.' : 'Nhập trang cần chèn.' };
    }
    if (!/^[\d\s,;\-]+$/.test(raw)) {
        return { error: currentLang === 'en' ? 'Only numbers, comma, semicolon, and hyphen are allowed.' : 'Chỉ dùng số, dấu phẩy, chấm phẩy và dấu gạch ngang.' };
    }
    const parts = raw.split(/[;,]/);
    const pages = [];
    const seen = new Set();
    for (const rawPart of parts) {
        const part = rawPart.trim();
        if (!part) {
            return { error: currentLang === 'en' ? 'There is an empty page entry.' : 'Có một mục trang bị bỏ trống.' };
        }
        const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
        if (!match) {
            return { error: currentLang === 'en' ? `Invalid syntax: ${part}` : `Sai cú pháp: ${part}` };
        }
        const start = Number(match[1]);
        const end = Number(match[2] || match[1]);
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < 1) {
            return { error: currentLang === 'en' ? 'Page numbers must be positive.' : 'Số trang phải lớn hơn 0.' };
        }
        if (start > end) {
            return { error: currentLang === 'en' ? `Invalid range: ${part}` : `Khoảng trang không hợp lệ: ${part}` };
        }
        if (end > pageCount) {
            return { error: currentLang === 'en' ? `Page ${end} does not exist. This PDF has ${pageCount} page(s).` : `Trang ${end} không tồn tại. PDF này có ${pageCount} trang.` };
        }
        for (let pageNumber = start; pageNumber <= end; pageNumber++) {
            if (!seen.has(pageNumber)) {
                seen.add(pageNumber);
                pages.push(pageNumber);
            }
        }
    }
    return { pages };
}

function promptPdfImportSettings(pageCount) {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay pdf-insert-overlay show';
        
        const isInfinite = workspaceMode === 'infinite';
        const destinationHtml = isInfinite ? `
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-main); cursor: pointer;">
                        <input type="checkbox" name="pdf-dest-mode" value="current-viewport" checked style="accent-color: var(--primary); width: 16px; height: 16px; cursor: pointer;">
                        <span>${currentLang === 'vi' ? 'Chèn ngay vị trí hiện tại' : 'Insert at current position'}</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-main); cursor: pointer;">
                        <input type="checkbox" name="pdf-dest-mode" value="below-objects" style="accent-color: var(--primary); width: 16px; height: 16px; cursor: pointer;">
                        <span>${currentLang === 'vi' ? 'Chèn vào phía dưới các đối tượng' : 'Insert below all objects'}</span>
                    </label>
        ` : `
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-main); cursor: pointer;">
                        <input type="checkbox" name="pdf-dest-mode" value="after-current" checked style="accent-color: var(--primary); width: 16px; height: 16px; cursor: pointer;">
                        <span>${currentLang === 'vi' ? 'Chèn ngay sau vị trí trang hiện tại' : 'Insert right after the current page'}</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-main); cursor: pointer;">
                        <input type="checkbox" name="pdf-dest-mode" value="after-last" style="accent-color: var(--primary); width: 16px; height: 16px; cursor: pointer;">
                        <span>${currentLang === 'vi' ? 'Chèn ngay sau trang cuối cùng' : 'Insert right after the last page'}</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-main); cursor: pointer;">
                        <input type="checkbox" name="pdf-dest-mode" value="at-beginning" style="accent-color: var(--primary); width: 16px; height: 16px; cursor: pointer;">
                        <span>${currentLang === 'vi' ? 'Chèn ở đầu trang' : 'Insert at the beginning of document'}</span>
                    </label>
        `;

        overlay.innerHTML = `
            <div class="modal-content pdf-insert-modal" role="dialog" aria-modal="true" style="width: 420px; padding: 24px; border-radius: 16px; background: var(--panel-bg); border: 1px solid var(--panel-border); box-shadow: var(--shadow-lg); box-sizing: border-box;">
                <h3 style="margin-top: 0; margin-bottom: 12px; color: var(--text-main); font-size: 16px; font-weight: 600; text-align: center;">${currentLang === 'vi' ? 'Tùy chọn nhập PDF' : 'Import PDF Options'}</h3>
                <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px; text-align: center; line-height: 1.5;">
                    ${currentLang === 'vi' ? `Tệp PDF này có ${pageCount} trang.` : `This PDF has ${pageCount} page(s).`}
                </p>
                
                <!-- Page Range Section (Segmented Switch) -->
                <div class="pdf-import-section" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 0;">
                    <div class="pdf-page-mode-switch" style="display: flex; background: var(--hover-bg); padding: 4px; border-radius: 8px; border: 1px solid var(--panel-border); position: relative; height: 36px; box-sizing: border-box; align-items: center;">
                        <div class="pdf-switch-active-bg" style="position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); background: var(--panel-bg); border-radius: 6px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08); border: 1px solid var(--panel-border); box-sizing: border-box; transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none;"></div>
                        <button type="button" class="pdf-switch-btn active" data-value="all" style="flex: 1; border: none; background: transparent; padding: 0; font-size: 13px; font-weight: 600; cursor: pointer; color: var(--primary); transition: color 0.2s; position: relative; z-index: 1; outline: none; line-height: 28px;">
                            ${currentLang === 'vi' ? 'Chèn tất cả' : 'Insert all'}
                        </button>
                        <button type="button" class="pdf-switch-btn" data-value="custom" style="flex: 1; border: none; background: transparent; padding: 0; font-size: 13px; font-weight: 600; cursor: pointer; color: var(--text-muted); transition: color 0.2s; position: relative; z-index: 1; outline: none; line-height: 28px;">
                            ${currentLang === 'vi' ? 'Chèn tùy chỉnh' : 'Insert custom'}
                        </button>
                    </div>
                    <input type="hidden" id="pdf-page-mode-value" value="all">
                    
                    <input class="pdf-insert-input" type="text" placeholder="${currentLang === 'vi' ? 'Ví dụ: 1, 3, 5-8, 10' : 'Example: 1, 3, 5-8, 10'}" disabled style="width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--panel-border); background: var(--hover-bg); color: var(--text-main); font-size: 13px; outline: none; transition: all 0.2s ease; box-sizing: border-box; opacity: 0.5;">
                    <div class="pdf-insert-error" aria-live="polite" style="color: #ef4444; font-size: 12px; min-height: 0;"></div>
                </div>
                
                <hr style="border: 0; border-top: 1px solid var(--panel-border); margin: 0;">
                
                <!-- Destination Section -->
                <div class="pdf-import-destination-section" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 0;">
                    ${destinationHtml}
                </div>
                
                <!-- Action Buttons -->
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px;">
                    <button class="pdf-insert-cancel btn btn-secondary" type="button" style="background: var(--hover-bg); color: var(--text-main); padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px; font-weight: 500;">
                        ${currentLang === 'vi' ? 'Hủy bỏ' : 'Cancel'}
                    </button>
                    <button class="pdf-insert-submit btn btn-primary" type="button" style="background: var(--primary); color: white; padding: 8px 20px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px; font-weight: 600;">
                        ${currentLang === 'vi' ? 'Nhập' : 'Import'}
                    </button>
                </div>
            </div>
        </div>
        `;
        document.body.appendChild(overlay);
        
        const input = overlay.querySelector('.pdf-insert-input');
        const error = overlay.querySelector('.pdf-insert-error');
        const submitBtn = overlay.querySelector('.pdf-insert-submit');
        const switchBtns = overlay.querySelectorAll('.pdf-switch-btn');
        const activeBg = overlay.querySelector('.pdf-switch-active-bg');
        const pageModeInput = overlay.querySelector('#pdf-page-mode-value');
        
        switchBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                switchBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.color = 'var(--text-muted)';
                });
                btn.classList.add('active');
                btn.style.color = 'var(--primary)';
                
                const val = btn.getAttribute('data-value');
                pageModeInput.value = val;
                
                if (val === 'all') {
                    activeBg.style.transform = 'translateX(0)';
                    input.disabled = true;
                    input.style.opacity = '0.5';
                    input.style.background = 'var(--hover-bg)';
                    input.style.borderColor = 'var(--panel-border)';
                    input.style.boxShadow = 'none';
                    error.textContent = '';
                } else {
                    activeBg.style.transform = 'translateX(100%)';
                    input.disabled = false;
                    input.style.opacity = '1.0';
                    input.style.background = 'var(--panel-bg)';
                    input.style.borderColor = 'var(--primary)';
                    input.style.boxShadow = '0 0 8px rgba(92, 92, 255, 0.4)';
                    input.focus();
                }
            });
        });
        
        const destCheckboxes = overlay.querySelectorAll('input[name="pdf-dest-mode"]');
        destCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    destCheckboxes.forEach(other => {
                        if (other !== checkbox) other.checked = false;
                    });
                } else {
                    checkbox.checked = true;
                }
            });
        });
        
        const cleanup = result => {
            overlay.remove();
            resolve(result);
        };
        
        const submitSettings = () => {
            const pageMode = pageModeInput.value;
            let pages = [];
            
            if (pageMode === 'all') {
                pages = Array.from({ length: pageCount }, (_, index) => index + 1);
            } else {
                const parsed = parsePdfPageSelection(input.value, pageCount);
                if (parsed.error) {
                    error.textContent = parsed.error;
                    input.focus();
                    return;
                }
                pages = parsed.pages;
            }
            
            const checkedDest = overlay.querySelector('input[name="pdf-dest-mode"]:checked');
            const destination = checkedDest ? checkedDest.value : (isInfinite ? 'current-viewport' : 'after-current');
            
            cleanup({ pages, destination });
        };
        
        submitBtn.addEventListener('click', submitSettings);
        overlay.querySelector('.pdf-insert-cancel')?.addEventListener('click', () => cleanup(null));
        
        input.addEventListener('keydown', event => {
            if (event.key === 'Enter') submitSettings();
            if (event.key === 'Escape') cleanup(null);
        });
        
        overlay.addEventListener('click', e => {
            if (e.target === overlay) cleanup(null);
        });
    });
}

async function renderPdfPageToDataUrl(page, displayWidth = canvasCssSize.width) {
    const baseViewport = page.getViewport({ scale: PDF_POINT_TO_CSS_PIXEL });
    const displayScale = displayWidth / Math.max(1, baseViewport.width);
    const displayViewport = page.getViewport({ scale: PDF_POINT_TO_CSS_PIXEL * displayScale });
    
    // Calculate render scale dynamically to target at least 2400px width
    // for high resolution/sharp output, capped appropriately for larger display widths.
    const targetRenderWidth = Math.max(2400, displayWidth * 2.5);
    const renderViewport = page.getViewport({ scale: PDF_POINT_TO_CSS_PIXEL * (targetRenderWidth / Math.max(1, baseViewport.width)) });
    
    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = Math.ceil(renderViewport.width);
    pageCanvas.height = Math.ceil(renderViewport.height);
    const pageCtx = pageCanvas.getContext('2d');
    await page.render({ canvasContext: pageCtx, viewport: renderViewport }).promise;
    return {
        dataUrl: pageCanvas.toDataURL('image/png'),
        width: displayViewport.width,
        height: displayViewport.height
    };
}

async function insertPdfFile(file, centerPoint = getVisibleCenterWorld()) {
    if (!file) return false;
    try {
        const pdfjs = await ensurePdfJsLibrary();
        const data = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data }).promise;
        
        const settings = await promptPdfImportSettings(pdf.numPages);
        if (!settings) return false;
        
        const selectedPages = settings.pages;
        if (!selectedPages || selectedPages.length === 0) return false;
        
        if (workspaceMode !== 'infinite') {
            const destination = settings.destination;
            
            pushHistory();
            
            // Determine insertion index in the pages array
            let insertIdx = pages.length;
            if (destination === 'at-beginning') {
                insertIdx = 0;
            } else if (destination === 'after-current') {
                insertIdx = pages.length > 0 ? currentPageIndex + 1 : 0;
            }
            
            // Render the PDF pages
            const renderedPages = [];
            for (const pageNumber of selectedPages) {
                const page = await pdf.getPage(pageNumber);
                const baseViewport = page.getViewport({ scale: 1 });
                const isLandscape = baseViewport.width > baseViewport.height;
                const w = isLandscape ? 1188 : 840;
                const h = isLandscape ? 840 : 1188;
                const rendered = await renderPdfPageToDataUrl(page, w);
                renderedPages.push({
                    dataUrl: rendered.dataUrl,
                    isLandscape,
                    w,
                    h
                });
            }
            
            // Shift existing board objects downwards
            const isSeamless = typeof isSeamlessPages === 'boolean' ? isSeamlessPages : false;
            const pageGap = isSeamless ? 0 : 40;
            let totalShift = 0;
            renderedPages.forEach(pageInfo => {
                totalShift += pageInfo.h + pageGap;
            });
            
            if (totalShift > 0) {
                boardObjects.forEach(obj => {
                    const idx = getObjectPageIndex(obj);
                    if (idx >= insertIdx) {
                        shiftObjectCoordinates(obj, totalShift);
                    }
                });
            }
            
            // Create and insert new pages
            let maxPageId = pages.length > 0 ? Math.max(...pages.map(p => p.id)) : 0;
            const newPages = renderedPages.map(pageInfo => {
                return {
                    id: ++maxPageId,
                    isLandscape: pageInfo.isLandscape,
                    boardObjects: [],
                    undoStack: [],
                    redoStack: []
                };
            });
            pages.splice(insertIdx, 0, ...newPages);
            
            // Re-calculate page centers and insert page backgrounds
            clearPageIndexCache();
            const centers = getPageCenters();
            renderedPages.forEach((pageInfo, i) => {
                const pageIdx = insertIdx + i;
                const currentCenter = centers[pageIdx];
                const pageY = currentCenter.y;
                const w = currentCenter.w;
                const h = currentCenter.h;
                
                const bgObj = {
                    id: nextObjectId++,
                    type: 'graphImage',
                    imageDataUrl: pageInfo.dataUrl,
                    x: -w / 2,
                    y: pageY - h / 2,
                    width: w,
                    height: h,
                    scaleX: 1,
                    scaleY: 1,
                    rotation: 0,
                    alpha: 1,
                    locked: true,
                    pageIndex: pageIdx
                };
                boardObjects.push(bgObj);
            });
            
            currentPageIndex = insertIdx;
            scrollToPage(insertIdx);
            updatePageIndicator();
            renderPageManagerList();
            renderCanvas();
            return true;
        } else {
            const renderedPages = [];
            for (const pageNumber of selectedPages) {
                const page = await pdf.getPage(pageNumber);
                renderedPages.push(await renderPdfPageToDataUrl(page, canvasCssSize.width));
            }
            if (!renderedPages.length) return false;

            const gap = 20 / Math.max(0.1, viewport.scale || 1);
            
            let startY;
            const viewportCenterX = screenToWorld(canvasCssSize.width / 2, 0).x;
            
            if (settings.destination === 'below-objects') {
                const allBounds = getObjectsBounds(boardObjects);
                if (allBounds) {
                    const screenTopY = screenToWorld(0, 20).y;
                    startY = Math.max(screenTopY, allBounds.y + allBounds.height + gap);
                } else {
                    startY = screenToWorld(0, 20).y;
                }
            } else {
                // Default: 'current-viewport'
                startY = screenToWorld(0, 20).y;
            }

            let y = startY;
            const objects = renderedPages.map(page => {
                const obj = {
                    id: nextObjectId++,
                    type: 'graphImage',
                    imageDataUrl: page.dataUrl,
                    x: viewportCenterX - page.width / 2,
                    y,
                    width: page.width,
                    height: page.height,
                    scaleX: 1,
                    scaleY: 1,
                    rotation: 0,
                    alpha: 1
                };
                y += page.height + gap;
                return obj;
            });
            pushHistory();
            boardObjects.push(...objects);
            selectedIds = new Set(objects.map(obj => obj.id));
            clearSelectionFrame();
            selectTool('select');
            updatePropertyMenuForSelection();
            renderCanvas();
            return true;
        }
    } catch (error) {
        alert(currentLang === 'en'
            ? `Cannot insert PDF: ${error.message}`
            : `Không thể chèn PDF: ${error.message}`);
        return false;
    }
}

function openImageInsertPicker(centerPoint = getVisibleCenterWorld()) {
    pendingInsertTarget = centerPoint || getVisibleCenterWorld();
    imageFileInput.value = '';
    imageFileInput.click();
    return true;
}

function openPdfInsertPicker(centerPoint = getVisibleCenterWorld()) {
    pendingInsertTarget = centerPoint || getVisibleCenterWorld();
    pdfFileInput.value = '';
    pdfFileInput.click();
    return true;
}

function screenToWorld(x, y) {
    return { x: (x - viewport.x) / viewport.scale, y: (y - viewport.y) / viewport.scale };
}

function worldToScreen(point) {
    return { x: point.x * viewport.scale + viewport.x, y: point.y * viewport.scale + viewport.y };
}

function getPinnedNoteScreenPositions() {
    return boardObjects
        .filter(obj => obj.type === 'text' && obj.kind === 'note' && obj.pinned)
        .map(obj => ({ id: obj.id, screen: worldToScreen({ x: obj.x, y: obj.y }) }));
}

function restorePinnedNoteScreenPositions(pinnedPositions) {
    pinnedPositions.forEach(({ id, screen }) => {
        const obj = getObjectById(id);
        if (!obj) return;
        const point = screenToWorld(screen.x, screen.y);
        obj.x = point.x;
        obj.y = point.y;
    });
}

let isSeamlessPages = false;

function getPageCenters() {
    const isSeamless = typeof isSeamlessPages === 'boolean' ? isSeamlessPages : false;
    const pageGap = isSeamless ? 0 : 40;
    const horizontalGap = isSeamless ? 0 : 40;
    
    let centers = [];
    
    if (a4LayoutMode === '2-pages-continuous' || a4LayoutMode === '2-pages') {
        let currentCenterY = 0;
        let prevRowH = 0;
        
        for (let i = 0; i < pages.length; i += 2) {
            const p1 = pages[i];
            const p2 = pages[i+1];
            
            const isLandscape1 = !!p1.isLandscape;
            const h1 = isLandscape1 ? 840 : 1188;
            const w1 = isLandscape1 ? 1188 : 840;
            
            const isLandscape2 = p2 ? !!p2.isLandscape : false;
            const h2 = p2 ? (isLandscape2 ? 840 : 1188) : 0;
            const w2 = p2 ? (isLandscape2 ? 1188 : 840) : 0;
            
            const rowH = Math.max(h1, h2);
            
            if (i > 0) {
                currentCenterY += prevRowH / 2 + pageGap + rowH / 2;
            } else {
                currentCenterY = 0;
            }
            prevRowH = rowH;
            
            // Left page
            centers.push({
                index: i,
                x: -w1 / 2 - horizontalGap / 2,
                y: currentCenterY,
                w: w1,
                h: h1,
                startY: currentCenterY - h1 / 2,
                endY: currentCenterY + h1 / 2
            });
            
            // Right page (if it exists)
            if (p2) {
                centers.push({
                    index: i + 1,
                    x: w2 / 2 + horizontalGap / 2,
                    y: currentCenterY,
                    w: w2,
                    h: h2,
                    startY: currentCenterY - h2 / 2,
                    endY: currentCenterY + h2 / 2
                });
            }
        }
    } else {
        // '1-page-continuous' or 'single-page'
        let currentCenterY = 0;
        for (let i = 0; i < pages.length; i++) {
            const isPageLandscape = !!pages[i].isLandscape;
            const pageH = isPageLandscape ? 840 : 1188;
            const pageW = isPageLandscape ? 1188 : 840;
            
            if (i > 0) {
                const prevPageH = !!pages[i-1].isLandscape ? 840 : 1188;
                currentCenterY += prevPageH / 2 + pageGap + pageH / 2;
            } else {
                currentCenterY = 0;
            }
            
            centers.push({
                index: i,
                x: 0,
                y: currentCenterY,
                w: pageW,
                h: pageH,
                startY: currentCenterY - pageH / 2,
                endY: currentCenterY + pageH / 2
            });
        }
    }
    return centers;
}

function getPointPageIndex(point) {
    if (workspaceMode === 'infinite') return 0;
    const centers = getPageCenters();
    if (centers.length === 0) return 0;
    
    let bestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
        const dx = centers[i].x - point.x;
        const dy = centers[i].y - point.y;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
            minDist = dist;
            bestIdx = i;
        }
    }
    return bestIdx;
}

let userSelectedPageExplicitly = false;

function getPageIndexAtPoint(point) {
    if (workspaceMode === 'infinite' || pages.length === 0) return -1;
    const centers = getPageCenters();
    for (let i = 0; i < centers.length; i++) {
        const p = centers[i];
        if (point.x >= p.x - p.w / 2 && point.x <= p.x + p.w / 2 &&
            point.y >= p.y - p.h / 2 && point.y <= p.y + p.h / 2) {
            return i;
        }
    }
    return -1;
}

function getPageBoundaryIntersection(pStart, pEnd, xMin, xMax, yMin, yMax) {
    let tMin = 1.0;
    let intersect = null;
    const dx = pEnd.x - pStart.x;
    const dy = pEnd.y - pStart.y;

    // Left border (x = xMin)
    if (Math.abs(dx) > 1e-6) {
        const t = (xMin - pStart.x) / dx;
        if (t >= 0 && t <= 1) {
            const y = pStart.y + t * dy;
            if (y >= yMin - 1e-4 && y <= yMax + 1e-4) {
                if (t < tMin) { tMin = t; intersect = { x: xMin, y: Math.max(yMin, Math.min(yMax, y)) }; }
            }
        }
        // Right border (x = xMax)
        const t2 = (xMax - pStart.x) / dx;
        if (t2 >= 0 && t2 <= 1) {
            const y = pStart.y + t2 * dy;
            if (y >= yMin - 1e-4 && y <= yMax + 1e-4) {
                if (t2 < tMin) { tMin = t2; intersect = { x: xMax, y: Math.max(yMin, Math.min(yMax, y)) }; }
            }
        }
    }

    // Top border (y = yMin)
    if (Math.abs(dy) > 1e-6) {
        const t = (yMin - pStart.y) / dy;
        if (t >= 0 && t <= 1) {
            const x = pStart.x + t * dx;
            if (x >= xMin - 1e-4 && x <= xMax + 1e-4) {
                if (t < tMin) { tMin = t; intersect = { x: Math.max(xMin, Math.min(xMax, x)), y: yMin }; }
            }
        }
        // Bottom border (y = yMax)
        const t2 = (yMax - pStart.y) / dy;
        if (t2 >= 0 && t2 <= 1) {
            const x = pStart.x + t2 * dx;
            if (x >= xMin - 1e-4 && x <= xMax + 1e-4) {
                if (t2 < tMin) { tMin = t2; intersect = { x: Math.max(xMin, Math.min(xMax, x)), y: yMax }; }
            }
        }
    }

    return intersect;
}

function selectPageWithoutScroll(targetIndex) {
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    if (currentPageIndex === targetIndex && userSelectedPageExplicitly) return;
    
    currentPageIndex = targetIndex;
    userSelectedPageExplicitly = true;
    updatePageIndicator();
    if (document.getElementById('page-manager-popover')?.style.display === 'block') {
        renderPageManagerList();
    }
    renderCanvas();
}

function isPageIndexVisibleInView(i) {
    if (a4LayoutMode === '1-page-continuous' || a4LayoutMode === '2-pages-continuous') {
        return true;
    }
    if (a4LayoutMode === 'single-page') {
        return i === currentPageIndex;
    }
    if (a4LayoutMode === '2-pages') {
        const startIdx = currentPageIndex - (currentPageIndex % 2);
        return i === startIdx || i === startIdx + 1;
    }
    return true;
}

function constrainPointToSpecificPage(point, pageIndex) {
    const centers = getPageCenters();
    if (centers.length === 0 || pageIndex < 0 || pageIndex >= centers.length) return point;
    const p = centers[pageIndex];
    const w = p.w;
    const h = p.h;
    const pageY = p.y;
    const pageX = p.x;
    return {
        x: Math.max(pageX - w / 2, Math.min(pageX + w / 2, point.x)),
        y: Math.max(pageY - h / 2, Math.min(pageY + h / 2, point.y))
    };
}

function getObjectPageIndex(obj) {
    if (workspaceMode === 'infinite') return 0;
    if (obj.pageIndex !== undefined) return obj.pageIndex;
    
    let midX = 0;
    let midY = 0;
    let count = 0;
    
    const accum = (pt) => {
        if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
            midX += pt.x;
            midY += pt.y;
            count++;
        }
    };
    
    if (obj.points && obj.points.length > 0) {
        obj.points.forEach(accum);
    } else if (obj.constructionPoints && obj.constructionPoints.length > 0) {
        obj.constructionPoints.forEach(accum);
    } else if (typeof obj.x === 'number' && typeof obj.y === 'number') {
        midX = obj.x + (obj.width || 0) / 2;
        midY = obj.y + (obj.height || 0) / 2;
        count = 1;
    }
    
    if (count > 0) {
        midX /= count;
        midY /= count;
    } else {
        midX = obj.x || 0;
        midY = obj.y || 0;
    }
    
    const centers = getPageCenters();
    if (centers.length === 0) return 0;
    
    let bestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
        const dx = centers[i].x - midX;
        const dy = centers[i].y - midY;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
            minDist = dist;
            bestIdx = i;
        }
    }
    obj.pageIndex = bestIdx;
    return bestIdx;
}

function clearPageIndexCache() {
    boardObjects.forEach(obj => {
        if (obj) delete obj.pageIndex;
    });
}

function isObjectOnPage(obj, pageIndex) {
    if (workspaceMode === 'infinite') return pageIndex === 0;
    
    const centers = getPageCenters();
    if (centers.length === 0 || pageIndex < 0 || pageIndex >= centers.length) return false;
    const p = centers[pageIndex];
    
    let minY = Infinity, maxY = -Infinity;
    let minX = Infinity, maxX = -Infinity;
    
    const scanPts = (pts) => {
        pts.forEach(pt => {
            if (pt) {
                if (typeof pt.x === 'number') {
                    if (pt.x < minX) minX = pt.x;
                    if (pt.x > maxX) maxX = pt.x;
                }
                if (typeof pt.y === 'number') {
                    if (pt.y < minY) minY = pt.y;
                    if (pt.y > maxY) maxY = pt.y;
                }
            }
        });
    };
    
    if (obj.points && obj.points.length > 0) {
        scanPts(obj.points);
    } else if (obj.constructionPoints && obj.constructionPoints.length > 0) {
        scanPts(obj.constructionPoints);
    } else if (typeof obj.x === 'number' && typeof obj.y === 'number') {
        minX = obj.x;
        maxX = obj.x + (obj.width || 0);
        minY = obj.y;
        maxY = obj.y + (obj.height || 0);
    } else {
        return getObjectPageIndex(obj) === pageIndex;
    }
    
    if (minY === Infinity || maxY === -Infinity || minX === Infinity || maxX === -Infinity) {
        return getObjectPageIndex(obj) === pageIndex;
    }
    
    const verticalOverlap = minY <= p.endY && maxY >= p.startY;
    const horizontalOverlap = minX <= p.x + p.w / 2 && maxX >= p.x - p.w / 2;
    return verticalOverlap && horizontalOverlap;
}

function isPointInsideVisiblePage(point) {
    if (workspaceMode === 'infinite') return true;
    const centers = getPageCenters();
    for (let i = 0; i < centers.length; i++) {
        if (isPageIndexVisibleInView(i)) {
            const c = centers[i];
            if (point.x >= c.x - c.w / 2 && point.x <= c.x + c.w / 2 &&
                point.y >= c.y - c.h / 2 && point.y <= c.y + c.h / 2) {
                return true;
            }
        }
    }
    return false;
}

function splitA4StrokeOrObject(obj) {
    if (workspaceMode !== 'a4') return [obj];
    const centers = getPageCenters();
    if (centers.length === 0) return [obj];
    
    if (obj.type === 'stroke') {
        const points = obj.points || [];
        if (points.length <= 1) return [obj];
        
        const splitStrokes = [];
        let currentPoints = [];
        let currentPageIdx = getObjectPageIndex(obj);
        
        const getPointPage = (pt, currentIdx) => {
            if (currentIdx !== -1 && currentIdx >= 0 && currentIdx < centers.length) {
                const c = centers[currentIdx];
                if (pt.y >= c.startY - 1e-4 && pt.y <= c.endY + 1e-4) {
                    return currentIdx;
                }
            }
            for (let i = 0; i < centers.length; i++) {
                const c = centers[i];
                if (pt.y >= c.startY - 1e-4 && pt.y <= c.endY + 1e-4) {
                    return i;
                }
            }
            return -1; // in gap
        };
        
        points.forEach((pt) => {
            const pageIdx = getPointPage(pt, currentPageIdx);
            if (pageIdx !== -1) {
                if (currentPageIdx === -1) {
                    currentPageIdx = pageIdx;
                    currentPoints = [pt];
                } else if (currentPageIdx === pageIdx) {
                    currentPoints.push(pt);
                } else {
                    if (currentPoints.length > 1) {
                        const newStroke = JSON.parse(JSON.stringify(obj));
                        newStroke.id = nextObjectId++;
                        newStroke.points = currentPoints;
                        splitStrokes.push(newStroke);
                    }
                    currentPageIdx = pageIdx;
                    currentPoints = [pt];
                }
            } else {
                if (currentPageIdx !== -1) {
                    if (currentPoints.length > 1) {
                        const newStroke = JSON.parse(JSON.stringify(obj));
                        newStroke.id = nextObjectId++;
                        newStroke.points = currentPoints;
                        splitStrokes.push(newStroke);
                    }
                    currentPageIdx = -1;
                    currentPoints = [];
                }
            }
        });
        
        if (currentPageIdx !== -1 && currentPoints.length > 1) {
            const newStroke = JSON.parse(JSON.stringify(obj));
            newStroke.id = nextObjectId++;
            newStroke.points = currentPoints;
            splitStrokes.push(newStroke);
        }
        
        if (splitStrokes.length > 0) {
            splitStrokes[0].id = obj.id; // Preserve original ID for first segment
            return splitStrokes;
        }
    }
    
    if (obj.type === 'shape2d' && obj.shape === 'line') {
        const points = obj.points || [];
        if (points.length !== 2) return [obj];
        const p1 = points[0];
        const p2 = points[1];
        
        const mainPageIdx = getObjectPageIndex(obj);
        
        const getPointPage = (pt, preferredIdx) => {
            if (preferredIdx !== -1 && preferredIdx >= 0 && preferredIdx < centers.length) {
                const c = centers[preferredIdx];
                if (pt.y >= c.startY - 1e-4 && pt.y <= c.endY + 1e-4) return preferredIdx;
            }
            for (let i = 0; i < centers.length; i++) {
                const c = centers[i];
                if (pt.y >= c.startY - 1e-4 && pt.y <= c.endY + 1e-4) return i;
            }
            return -1;
        };
        
        const page1 = getPointPage(p1, mainPageIdx);
        const page2 = getPointPage(p2, mainPageIdx);
        
        if (page1 === page2) return [obj];
        
        const splitLines = [];
        const isP1Top = p1.y < p2.y;
        const topPt = isP1Top ? p1 : p2;
        const botPt = isP1Top ? p2 : p1;
        const dy = botPt.y - topPt.y;
        const dx = botPt.x - topPt.x;
        
        const getXAtY = (y) => {
            if (dy === 0) return topPt.x;
            return topPt.x + (dx / dy) * (y - topPt.y);
        };
        
        const topPageIdx = getPointPage(topPt, mainPageIdx);
        const botPageIdx = getPointPage(botPt, mainPageIdx);
        
        if (topPageIdx !== -1) {
            const c = centers[topPageIdx];
            const bottomY = c.endY;
            const intersectX = getXAtY(bottomY);
            const newLine = JSON.parse(JSON.stringify(obj));
            newLine.id = nextObjectId++;
            newLine.points = [
                { x: topPt.x, y: topPt.y },
                { x: intersectX, y: bottomY }
            ];
            splitLines.push(newLine);
        }
        
        if (botPageIdx !== -1) {
            const c = centers[botPageIdx];
            const topY = c.startY;
            const intersectX = getXAtY(topY);
            const newLine = JSON.parse(JSON.stringify(obj));
            newLine.id = nextObjectId++;
            newLine.points = [
                { x: intersectX, y: topY },
                { x: botPt.x, y: botPt.y }
            ];
            splitLines.push(newLine);
        }
        
        if (splitLines.length > 0) {
            splitLines[0].id = obj.id;
            return splitLines;
        }
    }
    
    return [obj];
}

function shiftObjectCoordinates(obj, deltaY) {
    if (obj.points) {
        obj.points.forEach(pt => {
            if (pt && typeof pt.y === 'number') pt.y += deltaY;
        });
    }
    if (obj.constructionPoints) {
        obj.constructionPoints.forEach(pt => {
            if (pt && typeof pt.y === 'number') pt.y += deltaY;
        });
    }
    if (typeof obj.y === 'number') {
        obj.y += deltaY;
    }
}



function shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter) {
    let pageIdx = -1;
    let minY = Infinity, maxY = -Infinity;
    if (obj.points && obj.points.length > 0) {
        obj.points.forEach(pt => {
            if (pt && typeof pt.y === 'number') {
                if (pt.y < minY) minY = pt.y;
                if (pt.y > maxY) maxY = pt.y;
            }
        });
    } else if (obj.constructionPoints && obj.constructionPoints.length > 0) {
        obj.constructionPoints.forEach(pt => {
            if (pt && typeof pt.y === 'number') {
                if (pt.y < minY) minY = pt.y;
                if (pt.y > maxY) maxY = pt.y;
            }
        });
    } else if (typeof obj.y === 'number') {
        minY = obj.y;
        maxY = obj.y + (obj.height || 0);
    }
    
    if (minY !== Infinity && maxY !== -Infinity) {
        let maxOverlap = 0;
        let candidates = [];
        for (let i = 0; i < centersBefore.length; i++) {
            const p = centersBefore[i];
            const overlap = Math.max(0, Math.min(maxY, p.endY) - Math.max(minY, p.startY));
            if (overlap > maxOverlap) {
                maxOverlap = overlap;
            }
        }
        if (maxOverlap > 0) {
            for (let i = 0; i < centersBefore.length; i++) {
                const p = centersBefore[i];
                const overlap = Math.max(0, Math.min(maxY, p.endY) - Math.max(minY, p.startY));
                if (overlap >= maxOverlap * 0.9) {
                    candidates.push(i);
                }
            }
        }
        
        if (candidates.length === 1) {
            pageIdx = candidates[0];
        } else if (candidates.length > 1) {
            let midX = 0;
            let count = 0;
            if (obj.points && obj.points.length > 0) {
                obj.points.forEach(pt => { if (pt && typeof pt.x === 'number') { midX += pt.x; count++; } });
            } else if (obj.constructionPoints && obj.constructionPoints.length > 0) {
                obj.constructionPoints.forEach(pt => { if (pt && typeof pt.x === 'number') { midX += pt.x; count++; } });
            } else if (typeof obj.x === 'number') {
                midX = obj.x + (obj.width || 0) / 2;
                count = 1;
            }
            if (count > 0) {
                midX = midX / count;
            } else {
                midX = obj.x || 0;
            }
            
            let bestXDist = Infinity;
            candidates.forEach(idx => {
                const dist = Math.abs(centersBefore[idx].x - midX);
                if (dist < bestXDist) {
                    bestXDist = dist;
                    pageIdx = idx;
                }
            });
        }
    }
    
    if (pageIdx === -1) {
        const midY = (minY !== Infinity && maxY !== -Infinity) ? (minY + maxY) / 2 : (obj.y || 0);
        let bestIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < centersBefore.length; i++) {
            const dist = Math.abs(centersBefore[i].y - midY);
            if (dist < minDist) {
                minDist = dist;
                bestIdx = i;
            }
        }
        pageIdx = bestIdx;
    }
    
    if (pageIdx < 0 || pageIdx >= centersBefore.length || pageIdx >= centersAfter.length) return;
    
    const dx = centersAfter[pageIdx].x - centersBefore[pageIdx].x;
    const dy = centersAfter[pageIdx].y - centersBefore[pageIdx].y;
    
    if (dx === 0 && dy === 0) return;
    
    const shiftPt = (pt) => {
        if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
            pt.x += dx;
            pt.y += dy;
        }
    };
    
    if (obj.points) obj.points.forEach(shiftPt);
    if (obj.constructionPoints) obj.constructionPoints.forEach(shiftPt);
    if (obj.eraseSamples) obj.eraseSamples.forEach(shiftPt);
    if (obj.strokeEraseSamples) obj.strokeEraseSamples.forEach(shiftPt);
    if (typeof obj.x === 'number') obj.x += dx;
    if (typeof obj.y === 'number') obj.y += dy;
}

function changeA4LayoutMode(mode) {
    if (a4LayoutMode === mode) return;
    
    const centersBefore = getPageCenters();
    a4LayoutMode = mode;
    const centersAfter = getPageCenters();
    
    boardObjects.forEach(obj => {
        if (obj) {
            shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
        }
    });
    
    undoStack = undoStack.map(snapshot => {
        const list = JSON.parse(snapshot);
        list.forEach(obj => {
            if (obj) {
                shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
            }
        });
        return JSON.stringify(list);
    });
    
    redoStack = redoStack.map(snapshot => {
        const list = JSON.parse(snapshot);
        list.forEach(obj => {
            if (obj) {
                shiftObjectCoordinatesForLayoutChange(obj, centersBefore, centersAfter);
            }
        });
        return JSON.stringify(list);
    });
    
    userSelectedPageExplicitly = false;
    
    // Sync UI components
    document.querySelectorAll('.layout-option').forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-layout') === mode);
    });
    const activeOption = document.querySelector(`.layout-option[data-layout="${mode}"]`);
    const svg = activeOption?.querySelector('svg');
    const btnA4Layout = document.getElementById('btn-a4-layout');
    if (svg && btnA4Layout) {
        btnA4Layout.innerHTML = svg.outerHTML;
    }
    
    centerA4Page();
    renderCanvas();
}

function constrainPointToPaper(point) {
    if (workspaceMode === 'infinite') return point;
    const centers = getPageCenters();
    if (centers.length === 0) return point;
    
    const pageIdx = getPointPageIndex(point);
    const p = centers[pageIdx];
    
    // Clamp horizontally to page bounds
    const x = Math.max(p.x - p.w / 2, Math.min(p.x + p.w / 2, point.x));
    
    // Clamp vertically to layout boundaries
    let minY = Infinity, maxY = -Infinity;
    centers.forEach(c => {
        if ((a4LayoutMode === 'single-page' || a4LayoutMode === '2-pages') && !isPageIndexVisibleInView(c.index)) return;
        if (c.startY < minY) minY = c.startY;
        if (c.endY > maxY) maxY = c.endY;
    });
    
    if (minY === Infinity) {
        minY = p.startY;
        maxY = p.endY;
    }
    
    const y = Math.max(minY, Math.min(maxY, point.y));
    return { x, y };
}

function getCanvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const rawPoint = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    return constrainPointToPaper(rawPoint);
}

function snapPointToGrid(point) {
    if (workspaceMode !== 'infinite') {
        const pageIdx = getPointPageIndex(point);
        const centers = getPageCenters();
        if (centers.length === 0) return point;
        const p = centers[pageIdx];
        const w = p.w;
        const h = p.h;
        const pageY = p.y;
        
        const gSizeX = getAdjustedA4GridSize();
        const gSizeY = getAdjustedA4GridSize();
        const left = p.x - w / 2;
        const top = pageY - h / 2;
        return {
            x: Math.round((point.x - left) / gSizeX) * gSizeX + left,
            y: Math.round((point.y - top) / gSizeY) * gSizeY + top
        };
    }
    return {
        x: Math.round(point.x / GRID_SIZE) * GRID_SIZE,
        y: Math.round(point.y / GRID_SIZE) * GRID_SIZE
    };
}

function getShapeCanvasPoint(e) {
    const point = getCanvasPoint(e);
    return userPreferences.snapToGrid ? snapPointToGrid(point) : point;
}

function getScreenPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function cssColorToRgba(color) {
    const swatch = document.createElement('canvas');
    swatch.width = 1;
    swatch.height = 1;
    const swatchCtx = swatch.getContext('2d');
    swatchCtx.clearRect(0, 0, 1, 1);
    swatchCtx.fillStyle = color || '#000000';
    swatchCtx.fillRect(0, 0, 1, 1);
    return [...swatchCtx.getImageData(0, 0, 1, 1).data];
}

function renderBucketSourceImageData(width, height) {
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = width;
    sourceCanvas.height = height;
    const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });
    const previousCtx = ctx;
    ctx = sourceCtx;
    renderingBucketFillSource = true;
    try {
        ctx.save();
        ctx.translate(viewport.x, viewport.y);
        ctx.scale(viewport.scale, viewport.scale);
        boardObjects.forEach(drawBoardObject);
        ctx.restore();
    } finally {
        renderingBucketFillSource = false;
        ctx = previousCtx;
    }
    return { imageData: sourceCtx.getImageData(0, 0, width, height), sourceCanvas };
}

function pixelsMatch(data, index, target) {
    return data[index] === target[0]
        && data[index + 1] === target[1]
        && data[index + 2] === target[2]
        && data[index + 3] === target[3];
}

function createBucketFillObject(screenPoint) {
    const width = Math.max(1, Math.round(canvasCssSize.width));
    const height = Math.max(1, Math.round(canvasCssSize.height));
    const startX = Math.floor(screenPoint.x);
    const startY = Math.floor(screenPoint.y);
    if (startX < 0 || startY < 0 || startX >= width || startY >= height) return null;

    const cfg = getBucketFillConfig();
    const fill = cssColorToRgba(cfg.color);
    const { imageData } = renderBucketSourceImageData(width, height);
    const data = imageData.data;
    const maskImageData = new ImageData(width, height);
    const maskData = maskImageData.data;
    const startIndex = (startY * width + startX) * 4;
    const target = [data[startIndex], data[startIndex + 1], data[startIndex + 2], data[startIndex + 3]];
    if (cfg.fillStyle === 'solid' && cfg.fillAlpha >= 1 && pixelsMatch(fill, 0, target)) return null;

    // Calculate page bounds in screen coordinates to limit color bucket filling in A4 mode
    let limitMinX = 0, limitMaxX = width, limitMinY = 0, limitMaxY = height;
    let restrictToPage = false;
    
    if (workspaceMode === 'a4') {
        const worldPt = screenToWorld(startX, startY);
        const pageIdx = getPointPageIndex(worldPt);
        const centers = getPageCenters();
        const p = centers[pageIdx];
        if (p) {
            restrictToPage = (worldPt.x >= -p.w / 2 && worldPt.x <= p.w / 2 && worldPt.y >= p.startY && worldPt.y <= p.endY);
            if (restrictToPage) {
                limitMinX = Math.floor(-p.w / 2 * viewport.scale + viewport.x);
                limitMaxX = Math.ceil(p.w / 2 * viewport.scale + viewport.x);
                limitMinY = Math.floor(p.startY * viewport.scale + viewport.y);
                limitMaxY = Math.ceil(p.endY * viewport.scale + viewport.y);
            }
        }
    }

    const stack = new Int32Array(width * height);
    const visited = new Uint8Array(width * height);
    let stackLength = 0;
    let count = 0;
    let minX = startX;
    let maxX = startX;
    let minY = startY;
    let maxY = startY;
    const pushPixel = (pixel) => {
        if (visited[pixel]) return;
        if (restrictToPage) {
            const px = pixel % width;
            const py = (pixel - px) / width;
            if (px < limitMinX || px > limitMaxX || py < limitMinY || py > limitMaxY) {
                return;
            }
        }
        visited[pixel] = 1;
        stack[stackLength++] = pixel;
    };
    pushPixel(startY * width + startX);

    while (stackLength > 0) {
        const pixel = stack[--stackLength];
        const x = pixel % width;
        const y = (pixel - x) / width;
        const index = pixel * 4;
        if (!pixelsMatch(data, index, target)) continue;

        data[index] = fill[0];
        data[index + 1] = fill[1];
        data[index + 2] = fill[2];
        data[index + 3] = fill[3];
        maskData[index] = 255;
        maskData[index + 1] = 255;
        maskData[index + 2] = 255;
        maskData[index + 3] = 255;
        count++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;

        if (x > 0) pushPixel(pixel - 1);
        if (x < width - 1) pushPixel(pixel + 1);
        if (y > 0) pushPixel(pixel - width);
        if (y < height - 1) pushPixel(pixel + width);
    }

    if (!count) return null;
    const cropWidth = maxX - minX + 1;
    const cropHeight = maxY - minY + 1;
    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = cropWidth;
    cropCanvas.height = cropHeight;
    const cropCtx = cropCanvas.getContext('2d');
    cropCtx.putImageData(maskImageData, -minX, -minY);
    const topLeft = screenToWorld(minX, minY);
    const bottomRight = screenToWorld(maxX + 1, maxY + 1);
    return {
        id: nextObjectId++,
        type: 'bucketFill',
        x: topLeft.x,
        y: topLeft.y,
        width: bottomRight.x - topLeft.x,
        height: bottomRight.y - topLeft.y,
        sourceScale: viewport.scale,
        pixelWidth: cropWidth,
        pixelHeight: cropHeight,
        color: cfg.color,
        fillColor: cfg.color,
        fillStyle: cfg.fillStyle,
        fillAlpha: cfg.fillAlpha,
        fillRotation: cfg.fillRotation,
        maskDataUrl: cropCanvas.toDataURL('image/png')
    };
}

function clampZoom(value) {
    return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
}

function setZoom(nextScale, screenCenter = { x: canvasCssSize.width / 2, y: canvasCssSize.height / 2 }) {
    const pinnedPositions = getPinnedNoteScreenPositions();
    const worldBefore = screenToWorld(screenCenter.x, screenCenter.y);
    viewport.scale = clampZoom(nextScale);
    viewport.x = screenCenter.x - worldBefore.x * viewport.scale;
    viewport.y = screenCenter.y - worldBefore.y * viewport.scale;
    restorePinnedNoteScreenPositions(pinnedPositions);
    updateZoomLabel();
    refreshActiveTextEditor();
    renderCanvas();
    updateEraserCursor(screenCenter);
}

function zoomBy(factor, screenCenter) {
    setZoom(viewport.scale * factor, screenCenter);
}

function getA4BaseScale() {
    if (workspaceMode === 'infinite' || pages.length === 0) return 1.0;
    const pageIndex = Math.max(0, Math.min(pages.length - 1, currentPageIndex));
    const w = pages[pageIndex].isLandscape ? 1188 : 840;
    const viewW = canvasCssSize.width || window.innerWidth;
    const sidebarWidth = 65;
    return (viewW - sidebarWidth) / w;
}

function updateA4ZoomReferenceScale(scale = getA4BaseScale()) {
    a4ZoomReferenceScale = Math.max(0.001, Number(scale) || 1);
}

function getA4ZoomReferenceScale() {
    if (!Number.isFinite(a4ZoomReferenceScale) || a4ZoomReferenceScale <= 0) {
        updateA4ZoomReferenceScale();
    }
    return a4ZoomReferenceScale;
}

function updateZoomMenuOptions() {
    const fitOption = document.querySelector('.zoom-option[data-zoom="fit"]');
    const zoom400Option = document.querySelector('.zoom-option[data-zoom="4"]');
    if (workspaceMode === 'a4') {
        if (fitOption) fitOption.style.display = 'none';
        if (zoom400Option) zoom400Option.style.display = 'none';
    } else {
        if (fitOption) fitOption.style.display = '';
        if (zoom400Option) zoom400Option.style.display = '';
    }
}

function fitA4PageToAxis(axis) {
    if (workspaceMode !== 'a4' || pages.length === 0) return;
    
    const pageIndex = Math.max(0, Math.min(pages.length - 1, currentPageIndex));
    const centers = getPageCenters();
    if (centers.length === 0 || pageIndex >= centers.length) return;
    
    const p = centers[pageIndex];
    const viewW = canvasCssSize.width || window.innerWidth;
    const viewH = canvasCssSize.height || window.innerHeight;
    const sidebarWidth = 65;
    
    const pinnedPositions = getPinnedNoteScreenPositions();
    
    let totalWidth = p.w;
    let totalHeight = p.h;
    let midX = p.x;
    let midY = p.y;
    
    if (axis === 'width') {
        if (a4LayoutMode === '2-pages-continuous' || a4LayoutMode === '2-pages') {
            const leftIdx = Math.floor(pageIndex / 2) * 2;
            const rightIdx = leftIdx + 1;
            const leftPage = centers[leftIdx];
            const rightPage = (rightIdx < centers.length) ? centers[rightIdx] : leftPage;
            
            const leftEdge = leftPage.x - leftPage.w / 2;
            const rightEdge = rightPage.x + rightPage.w / 2;
            
            totalWidth = rightEdge - leftEdge;
            midX = (leftEdge + rightEdge) / 2;
        }
        
        viewport.scale = clampZoom((viewW - sidebarWidth) / totalWidth);
        updateA4ZoomReferenceScale(viewport.scale);
    } else {
        viewport.scale = clampZoom(viewH / p.h);
    }
    
    viewport.x = (viewW + sidebarWidth) / 2 - midX * viewport.scale;
    viewport.y = viewH / 2 - midY * viewport.scale;
    
    constrainA4Viewport();
    restorePinnedNoteScreenPositions(pinnedPositions);
    updateZoomLabel();
    refreshActiveTextEditor();
    renderCanvas();
}

function updateZoomLabel() {
    const label = document.getElementById('zoom-level');
    if (label) {
        if (workspaceMode !== 'infinite') {
            const relZoom = viewport.scale / getA4ZoomReferenceScale();
            label.textContent = `${Math.round(relZoom * 100)}%`;
        } else {
            label.textContent = `${Math.round(viewport.scale * 100)}%`;
        }
    }
}

function fitToObjects() {
    const bounds = unionBounds(boardObjects.map(getObjectBounds));
    if (!bounds || bounds.width === 0 || bounds.height === 0) {
        viewport = { x: 0, y: 0, scale: 1 };
        updateZoomLabel();
        renderCanvas();
        return;
    }
    const padding = 80;
    const scaleX = (canvasCssSize.width - padding * 2) / bounds.width;
    const scaleY = (canvasCssSize.height - padding * 2) / bounds.height;
    viewport.scale = clampZoom(Math.min(scaleX, scaleY));
    viewport.x = canvasCssSize.width / 2 - (bounds.x + bounds.width / 2) * viewport.scale;
    viewport.y = canvasCssSize.height / 2 - (bounds.y + bounds.height / 2) * viewport.scale;
    updateZoomLabel();
    refreshActiveTextEditor();
    renderCanvas();
}

function fitObjectsToAxis(axis) {
    const bounds = unionBounds(boardObjects.map(getObjectBounds));
    const dimension = axis === 'width' ? bounds?.width : bounds?.height;
    if (!bounds || !dimension) {
        viewport = { x: 0, y: 0, scale: 1 };
        updateZoomLabel();
        refreshActiveTextEditor();
        renderCanvas();
        return;
    }
    const pinnedPositions = getPinnedNoteScreenPositions();
    if (axis === 'width') {
        viewport.scale = clampZoom(canvasCssSize.width / bounds.width);
        viewport.x = -bounds.x * viewport.scale;
        viewport.y = canvasCssSize.height / 2 - (bounds.y + bounds.height / 2) * viewport.scale;
    } else {
        viewport.scale = clampZoom(canvasCssSize.height / bounds.height);
        viewport.y = -bounds.y * viewport.scale;
        viewport.x = canvasCssSize.width / 2 - (bounds.x + bounds.width / 2) * viewport.scale;
    }
    restorePinnedNoteScreenPositions(pinnedPositions);
    updateZoomLabel();
    refreshActiveTextEditor();
    renderCanvas();
}

function getActiveValue(selector, fallback) {
    return document.querySelector(`${selector} .active`)?.getAttribute('data-val') || fallback;
}

function getRangeValue(selector, fallback) {
    const value = document.querySelector(`${selector} .range-group input[type="range"]`)?.value;
    return Number(value ?? fallback);
}

function getColorValue(selector, fallback) {
    const custom = document.querySelector(`${selector} .custom-color`);
    const activeDot = document.querySelector(`${selector} .color-dot.active`);
    if (custom && document.activeElement === custom) return custom.value;
    return activeDot ? getComputedStyle(activeDot).backgroundColor : (custom?.value || fallback);
}

function getControlGroupColor(selector, index, fallback) {
    const group = document.querySelectorAll(`${selector} .control-group`)[index];
    if (!group) return fallback;
    const activeDot = group.querySelector('.color-dot.active');
    const custom = group.querySelector('.custom-color');
    return activeDot ? getComputedStyle(activeDot).backgroundColor : (custom?.value || fallback);
}

function getShapeFillGroup() {
    return document.querySelector('#tb-shape .shape-fill-colors');
}

function isHexColor(value) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
}

function sanitizeShapeFillPalette(colors) {
    const normalized = Array.isArray(colors)
        ? colors.filter(isHexColor).slice(0, DEFAULT_SHAPE_FILL_PALETTE.length)
        : [];
    return [
        ...normalized,
        ...DEFAULT_SHAPE_FILL_PALETTE.slice(normalized.length)
    ];
}

function sanitizeStrokePalettes(palettes = {}) {
    return Object.fromEntries(Object.entries(DEFAULT_STROKE_PALETTES).map(([key, defaults]) => {
        const colors = Array.isArray(palettes?.[key]) ? palettes[key] : [];
        const normalized = colors.filter(isHexColor).slice(0, defaults.length);
        return [key, [...normalized, ...defaults.slice(normalized.length)]];
    }));
}

function getStrokePaletteGroupKey(group) {
    if (group.closest('#tb-pen')) return 'pen';
    if (group.closest('#tb-highlight')) return 'highlight';
    if (group.closest('#tb-laser')) return 'laser';
    if (group.closest('#tb-fill')) return 'bucketFill';
    if (group.classList.contains('shape-stroke-colors')) return 'shape';
    if (group.closest('#tb-text') && [...group.parentElement.querySelectorAll('.control-group')].indexOf(group) === 0) return 'text';
    if (group.closest('#tb-stickynote') && [...group.parentElement.querySelectorAll('.control-group')].indexOf(group) === 0) return 'note';
    return null;
}

function getPaletteDotsForGroup(group) {
    return [...group.querySelectorAll('.color-dot:not([data-fill="none"])')];
}

function applyDotColor(dot, color, key = null) {
    dot.style.backgroundColor = color;
    if (key === 'laser') dot.style.boxShadow = `0 0 7px ${color}`;
    dot.title = color;
}

function syncStrokePaletteDots() {
    document.querySelectorAll('.control-group').forEach(group => {
        const key = getStrokePaletteGroupKey(group);
        if (!key) return;
        const palette = sanitizeStrokePalettes(userPreferences?.strokePalettes)[key];
        getPaletteDotsForGroup(group).forEach((dot, index) => {
            applyDotColor(dot, palette[index] || DEFAULT_STROKE_PALETTES[key][index], key);
            dot.dataset.paletteKey = key;
            dot.dataset.paletteIndex = String(index);
        });
        const custom = group.querySelector('.custom-color');
        if (custom && palette[0]) custom.value = palette[0];
    });
}

function setStrokePaletteColor(key, index, color) {
    if (!DEFAULT_STROKE_PALETTES[key] || !Number.isInteger(index) || !isHexColor(color)) return;
    const palettes = sanitizeStrokePalettes(userPreferences.strokePalettes);
    if (!palettes[key]?.[index]) return;
    palettes[key][index] = color;
    applyUserPreferences({ strokePalettes: palettes });
}

function getShapeFillPresetDots() {
    return [...getShapeFillGroup()?.querySelectorAll('.color-dot:not([data-fill="none"])') || []];
}

function syncShapeFillPaletteDots() {
    const palette = sanitizeShapeFillPalette(userPreferences?.shapeFillPalette);
    getShapeFillPresetDots().forEach((dot, index) => {
        const color = palette[index] || DEFAULT_SHAPE_FILL_PALETTE[index];
        applyDotColor(dot, color);
        dot.dataset.paletteIndex = String(index);
        dot.title = color;
    });
    const custom = getShapeFillGroup()?.querySelector('.custom-color');
    if (custom && palette[0]) custom.value = palette[0];
}

function setShapeFillPaletteColor(index, color) {
    if (!Number.isInteger(index) || !isHexColor(color)) return;
    const palette = sanitizeShapeFillPalette(userPreferences.shapeFillPalette);
    if (!palette[index]) return;
    palette[index] = color;
    applyUserPreferences({ shapeFillPalette: palette });
}

function getTextBgPresetDots() {
    const textPanel = document.getElementById('tb-text');
    if (!textPanel) return [];
    const groups = [...textPanel.querySelectorAll('.control-group')];
    const bgGroup = groups[1];
    if (!bgGroup) return [];
    return [...bgGroup.querySelectorAll('.color-dot:not([data-transparent="true"])')];
}

function syncTextBgPaletteDots() {
    const palette = sanitizeTextBgPalette(userPreferences?.textBgPalette);
    getTextBgPresetDots().forEach((dot, index) => {
        const color = palette[index] || DEFAULT_TEXT_BG_PALETTE[index];
        applyDotColor(dot, color);
        dot.dataset.paletteIndex = String(index);
        dot.title = color;
    });
}

function setTextBgPaletteColor(index, color) {
    if (!Number.isInteger(index) || !isHexColor(color)) return;
    const palette = sanitizeTextBgPalette(userPreferences.textBgPalette);
    if (!palette[index]) return;
    palette[index] = color;
    applyUserPreferences({ textBgPalette: palette });
}

function isShapeFillEnabled() {
    const activeDot = getShapeFillGroup()?.querySelector('.color-dot.active');
    return activeDot?.dataset.fill !== 'none';
}

function syncShapeFillSwatch(obj) {
    const group = getShapeFillGroup();
    if (!group) return;
    const dots = [...group.querySelectorAll('.color-dot')];
    dots.forEach(dot => dot.classList.remove('active'));
    if (!obj.fill) {
        group.querySelector('[data-fill="none"]')?.classList.add('active');
        return;
    }
    const fillHex = rgbToHex(obj.fillColor)?.toLowerCase();
    const solidDot = dots.find(dot => dot.dataset.fill !== 'none' && rgbToHex(getComputedStyle(dot).backgroundColor)?.toLowerCase() === fillHex);
    solidDot?.classList.add('active');
    const custom = group.querySelector('.custom-color');
    if (custom && fillHex) custom.value = fillHex;
}

function syncBucketFillSwatch(obj) {
    const group = document.querySelector('#tb-fill .control-group');
    if (!group) return;
    const dots = [...group.querySelectorAll('.color-dot')];
    dots.forEach(dot => dot.classList.remove('active'));
    const fillHex = rgbToHex(obj.fillColor || obj.color)?.toLowerCase();
    const solidDot = dots.find(dot => rgbToHex(getComputedStyle(dot).backgroundColor)?.toLowerCase() === fillHex);
    if (solidDot) solidDot.classList.add('active');
    const custom = group.querySelector('.custom-color');
    if (custom && fillHex) custom.value = fillHex;
}

function syncShapeFillStyleButtons(style = 'solid') {
    const picker = document.getElementById('shape-fill-style-picker');
    if (!picker) return;
    const activeButton = picker.querySelector(`[data-val="${style}"]`) || picker.querySelector('[data-val="solid"]');
    picker.querySelectorAll('.shape-fill-style-menu button').forEach(button => {
        button.classList.toggle('active', button === activeButton);
    });
    const trigger = picker.querySelector('.shape-fill-style-trigger');
    const icon = activeButton?.querySelector('i')?.cloneNode(true);
    if (trigger && icon) trigger.replaceChildren(icon);
}

function syncBucketFillStyleButtons(style = 'solid') {
    const picker = document.getElementById('bucket-fill-style-picker');
    if (!picker) return;
    const activeButton = picker.querySelector(`[data-val="${style}"]`) || picker.querySelector('[data-val="solid"]');
    picker.querySelectorAll('.shape-fill-style-menu button').forEach(button => {
        button.classList.toggle('active', button === activeButton);
    });
    const trigger = picker.querySelector('.shape-fill-style-trigger');
    const icon = activeButton?.querySelector('i')?.cloneNode(true);
    if (trigger && icon) trigger.replaceChildren(icon);
}

let activePalettePopover = null;
let activePaletteState = null;

function closePaletteEditor() {
    activePalettePopover?.remove();
    activePalettePopover = null;
    activePaletteState = null;
}

function openPaletteEditor(dot, clientX, clientY) {
    if (dot.dataset.fill === 'none' || dot.hasAttribute('data-transparent')) return;
    const fillIndex = dot.closest('.shape-fill-colors') ? Number(dot.dataset.paletteIndex) : null;
    const strokeKey = dot.dataset.paletteKey;
    const strokeIndex = Number(dot.dataset.paletteIndex);
    const isFillDot = Number.isInteger(fillIndex);
    const isStrokeDot = strokeKey && Number.isInteger(strokeIndex);
    
    const isTextBgDot = dot.closest('#tb-text') && !dot.hasAttribute('data-transparent') && Number.isInteger(Number(dot.dataset.paletteIndex));
    const textBgIndex = isTextBgDot ? Number(dot.dataset.paletteIndex) : null;
    const isTextBg = Number.isInteger(textBgIndex);
    
    if (!isFillDot && !isStrokeDot && !isTextBg) return;

    closePaletteEditor();
    const rect = dot.getBoundingClientRect();
    const popover = document.createElement('div');
    popover.className = 'inline-color-popover';
    popover.innerHTML = `
        <div class="inline-color-sv"><div class="inline-color-cursor"></div></div>
        <input class="inline-color-hue" type="range" min="0" max="360" value="0">
        <div class="inline-color-row">
            <div class="inline-color-preview"></div>
            <input class="inline-color-hex" maxlength="7" spellcheck="false">
        </div>
    `;
    document.body.appendChild(popover);
    popover.style.left = `${Math.min(rect.left, window.innerWidth - popover.offsetWidth - 8)}px`;
    popover.style.top = `${Math.min(rect.bottom + 8, window.innerHeight - popover.offsetHeight - 8)}px`;
    activePalettePopover = popover;

    const initial = hexToHsv(rgbToHex(getComputedStyle(dot).backgroundColor) || '#000000');
    activePaletteState = { dot, fillIndex, strokeKey, strokeIndex, isFillDot, isStrokeDot, textBgIndex, isTextBg, ...initial };
    syncInlineColorPopover();
}

function applyInlinePaletteColor(hex) {
    const state = activePaletteState;
    if (!state) return;
    const { dot, fillIndex, strokeKey, strokeIndex, isFillDot, isStrokeDot, textBgIndex, isTextBg } = state;
    if (isFillDot) setShapeFillPaletteColor(fillIndex, hex);
    if (isStrokeDot) setStrokePaletteColor(strokeKey, strokeIndex, hex);
    if (isTextBg) setTextBgPaletteColor(textBgIndex, hex);
    if (strokeKey === 'pen' && dot.classList.contains('active')) {
        penConfig.color = hex;
        updateCanvasCursor();
    }
    if (dot.classList.contains('active')) {
        refreshActiveTextEditor();
        applySelectedPropertiesFromUI(isFillDot ? ['fillColor'] : (isTextBg ? ['bgColor'] : ['color']));
    }
}

function syncInlineColorPopover(apply = false) {
    const state = activePaletteState;
    const popover = activePalettePopover;
    if (!state || !popover) return;
    const hex = hsvToHex(state.h, state.s, state.v);
    popover.style.setProperty('--picker-hue', state.h);
    const cursor = popover.querySelector('.inline-color-cursor');
    if (cursor) {
        cursor.style.left = `${state.s * 100}%`;
        cursor.style.top = `${(1 - state.v) * 100}%`;
    }
    const hue = popover.querySelector('.inline-color-hue');
    if (hue) hue.value = String(Math.round(state.h));
    const preview = popover.querySelector('.inline-color-preview');
    if (preview) preview.style.backgroundColor = hex;
    const hexInput = popover.querySelector('.inline-color-hex');
    if (hexInput) hexInput.value = hex.toUpperCase();
    if (apply) applyInlinePaletteColor(hex);
}

function setInlineColorFromPointer(e) {
    const state = activePaletteState;
    const sv = activePalettePopover?.querySelector('.inline-color-sv');
    if (!state || !sv) return;
    const rect = sv.getBoundingClientRect();
    state.s = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.v = 1 - Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    syncInlineColorPopover(true);
}

document.addEventListener('pointerdown', (e) => {
    if (activePalettePopover && !activePalettePopover.contains(e.target)) closePaletteEditor();
    if (!e.target.closest?.('#shape-fill-style-picker')) closeFillStyleMenu();
    if (!e.target.closest?.('#bucket-fill-style-picker')) closeFillStyleMenu('#bucket-fill-style-picker');
    if (!e.target.closest?.('#text-format-picker-text')) closeTextFormatMenu('#text-format-picker-text');
    if (!e.target.closest?.('#text-format-picker-note')) closeTextFormatMenu('#text-format-picker-note');
});

document.addEventListener('input', (e) => {
    if (!activePalettePopover?.contains(e.target) || !activePaletteState) return;
    if (e.target.matches('.inline-color-hue')) {
        activePaletteState.h = Number(e.target.value) || 0;
        syncInlineColorPopover(true);
    } else if (e.target.matches('.inline-color-hex') && isHexColor(e.target.value)) {
        Object.assign(activePaletteState, hexToHsv(e.target.value));
        syncInlineColorPopover(true);
    }
});

document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest?.('.inline-color-sv')) return;
    e.preventDefault();
    setInlineColorFromPointer(e);
    const move = event => setInlineColorFromPointer(event);
    const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
});

function hexToHsv(hex) {
    const normalized = isHexColor(hex) ? hex : '#000000';
    const r = parseInt(normalized.slice(1, 3), 16) / 255;
    const g = parseInt(normalized.slice(3, 5), 16) / 255;
    const b = parseInt(normalized.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    if (delta) {
        if (max === r) h = ((g - b) / delta) % 6;
        else if (max === g) h = (b - r) / delta + 2;
        else h = (r - g) / delta + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    return { h, s: max ? delta / max : 0, v: max };
}

function hsvToHex(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return `#${[r, g, b].map(channel => Math.round((channel + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

function rgbToHex(color) {
    if (!color) return null;
    if (color.startsWith('#')) return color;
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return null;
    return `#${match.slice(1, 4).map(value => Number(value).toString(16).padStart(2, '0')).join('')}`;
}

function rgbaFromColor(color, alpha) {
    if (color.startsWith('rgba')) {
        return color.replace(/rgba\(([^)]+)\)/, (_, values) => {
            const parts = values.split(',').map(v => v.trim()).slice(0, 3);
            return `rgba(${parts.join(', ')}, ${alpha})`;
        });
    }
    if (color.startsWith('rgb')) {
        return color.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
    }
    const hex = color.replace('#', '');
    const full = hex.length === 3 ? hex.split('').map(ch => ch + ch).join('') : hex;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function rgbPartsFromColor(color) {
    if (color.startsWith('rgb')) {
        const values = color.match(/rgba?\(([^)]+)\)/)?.[1]?.split(',').map(v => Number(v.trim())) || [];
        return { r: values[0] || 255, g: values[1] || 255, b: values[2] || 255 };
    }
    const hex = color.replace('#', '');
    const full = hex.length === 3 ? hex.split('').map(ch => ch + ch).join('') : hex;
    return {
        r: parseInt(full.slice(0, 2), 16),
        g: parseInt(full.slice(2, 4), 16),
        b: parseInt(full.slice(4, 6), 16)
    };
}

function darkenColor(color, amount = 0.14) {
    const { r, g, b } = rgbPartsFromColor(color);
    return `rgb(${Math.max(0, Math.round(r * (1 - amount)))}, ${Math.max(0, Math.round(g * (1 - amount)))}, ${Math.max(0, Math.round(b * (1 - amount)))})`;
}

function escapeHtml(text = '') {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getEditorPlainText(editor) {
    return editor?.innerText?.replace(/\u00a0/g, ' ') || '';
}

function getEditorHtml(editor) {
    return editor?.innerHTML || '';
}

function editorHasTextSelection() {
    if (!activeEditor) return false;
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return false;
    const range = selection.getRangeAt(0);
    return activeEditor.editor.contains(range.commonAncestorContainer);
}

function activeEditorSavedSelectionHasText() {
    return !!activeEditor?.savedRange && !activeEditor.savedRange.collapsed;
}

function saveActiveEditorSelection() {
    if (!activeEditor) return;
    const selection = window.getSelection();
    if (!selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    if (activeEditor.editor.contains(range.commonAncestorContainer)) {
        activeEditor.savedRange = range.cloneRange();
    }
}

function restoreActiveEditorSelection() {
    if (!activeEditor?.savedRange) return false;
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(activeEditor.savedRange);
    return true;
}

function selectActiveEditorContents() {
    if (!activeEditor) return;
    const range = document.createRange();
    range.selectNodeContents(activeEditor.editor);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    activeEditor.savedRange = range.cloneRange();
}

function applyEditorCommand(command, value = null) {
    if (!activeEditor) return false;
    activeEditor.editor.focus();
    restoreActiveEditorSelection();
    const hadSelection = editorHasTextSelection();
    if (!hadSelection) selectActiveEditorContents();
    document.execCommand(command, false, value);
    saveActiveEditorSelection();
    return hadSelection;
}

function unwrapElement(element) {
    const parent = element.parentNode;
    if (!parent) return;
    while (element.firstChild) parent.insertBefore(element.firstChild, element);
    parent.removeChild(element);
}

function removeUnderlineFromNode(root) {
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) elements.push(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) elements.push(walker.currentNode);

    elements.forEach(element => {
        if (element.style) {
            const decoration = `${element.style.textDecoration || ''} ${element.style.textDecorationLine || ''}`;
            if (decoration.includes('underline')) {
                element.style.textDecoration = '';
                element.style.textDecorationLine = '';
                if (!element.getAttribute('style')) element.removeAttribute('style');
            }
        }
    });

    elements
        .filter(element => element.tagName === 'U')
        .reverse()
        .forEach(unwrapElement);
}

function removeUnderlineFromAncestors(node) {
    let current = node.parentNode;
    const underlinedAncestors = [];
    while (current && current !== activeEditor?.editor) {
        if (current.nodeType === Node.ELEMENT_NODE) {
            const decoration = `${current.style?.textDecoration || ''} ${current.style?.textDecorationLine || ''}`;
            if (current.tagName === 'U' || decoration.includes('underline')) underlinedAncestors.push(current);
        }
        current = current.parentNode;
    }

    underlinedAncestors.forEach(element => {
        if (element.style) {
            element.style.textDecoration = '';
            element.style.textDecorationLine = '';
            if (!element.getAttribute('style')) element.removeAttribute('style');
        }
    });
    underlinedAncestors
        .filter(element => element.tagName === 'U')
        .reverse()
        .forEach(unwrapElement);
}

function nodeHasUnderline(root) {
    const checkElement = (element) => {
        if (element.tagName === 'U') return true;
        const decoration = `${element.style?.textDecoration || ''} ${element.style?.textDecorationLine || ''}`;
        return decoration.includes('underline');
    };
    if (root.nodeType === Node.ELEMENT_NODE && checkElement(root)) return true;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) {
        if (checkElement(walker.currentNode)) return true;
    }
    return false;
}

function selectedRangeHasUnderline(options = {}) {
    if (!activeEditor) return false;
    if (options.restore && !restoreActiveEditorSelection()) return false;
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return false;
    const range = selection.getRangeAt(0);
    if (!activeEditor.editor.contains(range.commonAncestorContainer)
        && !activeEditor.editor.contains(range.startContainer)
        && !activeEditor.editor.contains(range.endContainer)) return false;
    const fragment = range.cloneContents();
    if (nodeHasUnderline(fragment)) return true;
    return document.queryCommandState('underline');
}

function applyUnderlineToSelectedRange() {
    if (!activeEditor) return false;
    activeEditor.editor.focus();
    restoreActiveEditorSelection();
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed || !editorHasTextSelection()) return false;

    const range = selection.getRangeAt(0);
    const shouldUnderline = !selectedRangeHasUnderline({ restore: true });
    restoreActiveEditorSelection();
    const activeRange = window.getSelection().getRangeAt(0);
    const fragment = activeRange.extractContents();
    removeUnderlineFromNode(fragment);

    const holder = document.createElement('span');
    if (shouldUnderline) holder.style.textDecoration = 'underline';
    holder.appendChild(fragment);
    activeRange.insertNode(holder);
    if (!shouldUnderline) removeUnderlineFromAncestors(holder);

    const nextRange = document.createRange();
    nextRange.selectNodeContents(holder);
    selection.removeAllRanges();
    selection.addRange(nextRange);
    saveActiveEditorSelection();
    updateActiveTextToolbarState();
    return true;
}

function removeStrikethroughFromNode(root) {
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) elements.push(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) elements.push(walker.currentNode);

    elements.forEach(element => {
        if (element.style) {
            const decoration = `${element.style.textDecoration || ''} ${element.style.textDecorationLine || ''}`;
            if (decoration.includes('line-through')) {
                element.style.textDecoration = '';
                element.style.textDecorationLine = '';
                if (!element.getAttribute('style')) element.removeAttribute('style');
            }
        }
    });

    elements
        .filter(element => ['S', 'STRIKE', 'DEL'].includes(element.tagName))
        .reverse()
        .forEach(unwrapElement);
}

function removeStrikethroughFromAncestors(node) {
    let current = node.parentNode;
    const struckAncestors = [];
    while (current && current !== activeEditor?.editor) {
        if (current.nodeType === Node.ELEMENT_NODE) {
            const decoration = `${current.style?.textDecoration || ''} ${current.style?.textDecorationLine || ''}`;
            if (['S', 'STRIKE', 'DEL'].includes(current.tagName) || decoration.includes('line-through')) struckAncestors.push(current);
        }
        current = current.parentNode;
    }

    struckAncestors.forEach(element => {
        if (element.style) {
            element.style.textDecoration = '';
            element.style.textDecorationLine = '';
            if (!element.getAttribute('style')) element.removeAttribute('style');
        }
    });
    struckAncestors
        .filter(element => ['S', 'STRIKE', 'DEL'].includes(element.tagName))
        .reverse()
        .forEach(unwrapElement);
}

function nodeHasStrikethrough(root) {
    const checkElement = (element) => {
        if (['S', 'STRIKE', 'DEL'].includes(element.tagName)) return true;
        const decoration = `${element.style?.textDecoration || ''} ${element.style?.textDecorationLine || ''}`;
        return decoration.includes('line-through');
    };
    if (root.nodeType === Node.ELEMENT_NODE && checkElement(root)) return true;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) {
        if (checkElement(walker.currentNode)) return true;
    }
    return false;
}

function selectedRangeHasStrikethrough(options = {}) {
    if (!activeEditor) return false;
    if (options.restore && !restoreActiveEditorSelection()) return false;
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return false;
    const range = selection.getRangeAt(0);
    if (!activeEditor.editor.contains(range.commonAncestorContainer)
        && !activeEditor.editor.contains(range.startContainer)
        && !activeEditor.editor.contains(range.endContainer)) return false;
    const fragment = range.cloneContents();
    if (nodeHasStrikethrough(fragment)) return true;
    return document.queryCommandState('strikeThrough');
}

function applyStrikethroughToSelectedRange() {
    if (!activeEditor) return false;
    activeEditor.editor.focus();
    restoreActiveEditorSelection();
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed || !editorHasTextSelection()) return false;

    const range = selection.getRangeAt(0);
    const shouldStrike = !selectedRangeHasStrikethrough({ restore: true });
    restoreActiveEditorSelection();
    const activeRange = window.getSelection().getRangeAt(0);
    const fragment = activeRange.extractContents();
    removeStrikethroughFromNode(fragment);

    const holder = document.createElement('span');
    if (shouldStrike) holder.style.textDecoration = 'line-through';
    holder.appendChild(fragment);
    activeRange.insertNode(holder);
    if (!shouldStrike) removeStrikethroughFromAncestors(holder);

    const nextRange = document.createRange();
    nextRange.selectNodeContents(holder);
    selection.removeAllRanges();
    selection.addRange(nextRange);
    saveActiveEditorSelection();
    updateActiveTextToolbarState();
    return true;
}

function applyActiveEditorTextColor(color) {
    const hadSelection = applyEditorCommand('foreColor', color);
    if (hadSelection) {
        updateActiveEditorBaseConfig({ color: activeEditor.config?.color || color });
    } else {
        updateActiveEditorBaseConfig({ color });
    }
    applyTextEditorStyles();
    return true;
}

function applyActiveEditorTextStyle(style) {
    const commandMap = { bold: 'bold', italic: 'italic', underline: 'underline', strikethrough: 'strikeThrough' };
    if (!commandMap[style]) return false;
    const originalValue = !!activeEditor?.config?.[style];
    const hadSelection = activeEditorSavedSelectionHasText();
    if (!hadSelection) {
        updateActiveEditorBaseConfig({ [style]: !originalValue });
        applyTextEditorStyles();
        updateActiveTextToolbarState();
        return false;
    }

    if (style === 'underline') {
        return applyUnderlineToSelectedRange();
    }
    if (style === 'strikethrough') {
        return applyStrikethroughToSelectedRange();
    }

    applyEditorCommand(commandMap[style]);
    updateActiveEditorBaseConfig({ [style]: originalValue });
    updateActiveTextToolbarState();
    return hadSelection;
}

function applyActiveEditorAlignment(align) {
    const commandMap = { left: 'justifyLeft', center: 'justifyCenter', right: 'justifyRight' };
    if (!activeEditor || !commandMap[align]) return false;
    const originalAlign = activeEditor.config?.align;
    const hadSelection = activeEditorSavedSelectionHasText();
    if (!hadSelection) {
        updateActiveEditorBaseConfig({ align });
        applyTextEditorStyles();
        updateActiveTextToolbarState();
        return false;
    }

    activeEditor.editor.focus();
    restoreActiveEditorSelection();
    document.execCommand(commandMap[align], false, null);
    updateActiveEditorBaseConfig({ align: originalAlign });
    saveActiveEditorSelection();
    updateActiveTextToolbarState();
    return true;
}

function handleTextFormattingShortcut(e, key, primaryDown) {
    if (!activeEditor || !primaryDown || e.altKey) return false;
    const styleShortcuts = { b: 'bold', i: 'italic', u: 'underline' };
    const alignShortcuts = { l: 'left', e: 'center', r: 'right' };

    if (styleShortcuts[key]) {
        e.preventDefault();
        applyActiveEditorTextStyle(styleShortcuts[key]);
        return true;
    }

    if (alignShortcuts[key]) {
        e.preventDefault();
        applyActiveEditorAlignment(alignShortcuts[key]);
        return true;
    }

    return false;
}

function handleSelectedTextFormattingShortcut(e, key, primaryDown) {
    if (activeEditor || !primaryDown || e.altKey) return false;
    const toolName = getSelectionToolName();
    if (toolName !== 'text' && toolName !== 'stickynote') return false;

    const selected = getSelectedObjects();
    if (!selected.length) return false;

    const styleShortcuts = { b: 'bold', i: 'italic', u: 'underline' };
    const alignShortcuts = { l: 'left', e: 'center', r: 'right' };
    const style = styleShortcuts[key];
    const align = alignShortcuts[key];
    if (!style && !align) return false;

    e.preventDefault();
    pushHistory();
    if (style) {
        const nextValue = !selected.every(obj => !!obj[style]);
        selected.forEach(obj => {
            if (obj.locked) return;
            obj[style] = nextValue;
        });
    } else {
        selected.forEach(obj => {
            if (obj.locked) return;
            obj.align = align;
        });
    }
    syncPropertyMenuForSelection(toolName);
    renderCanvas();
    return true;
}

function getSelectionPanelSelector() {
    if (activeEditor) return activeEditor.kind === 'note' ? '#tb-stickynote' : '#tb-text';
    const toolName = getSelectionToolName();
    if (toolName === 'stickynote') return '#tb-stickynote';
    if (toolName === 'text') return '#tb-text';
    return null;
}

function normalizeCommandAlign(value) {
    const align = String(value || '').toLowerCase();
    if (align.includes('right')) return 'right';
    if (align.includes('center')) return 'center';
    return 'left';
}

function updateActiveTextToolbarState() {
    if (!activeEditor) return;
    const selector = getSelectionPanelSelector();
    if (!selector) return;
    if (suppressEditorSelectionRestore) return;
    const focusedToolbarControl = document.activeElement?.closest?.('#tb-text, #tb-stickynote');
    if (focusedToolbarControl && !document.activeElement.closest('.text-style-group, .text-align-group, .note-align-group, .note-valign-group')) return;
    
    let align = activeEditor.baseConfig?.align || 'left';
    let bold = activeEditor.baseConfig?.bold || false;
    let italic = activeEditor.baseConfig?.italic || false;
    let underline = activeEditor.baseConfig?.underline || false;
    let strikethrough = activeEditor.baseConfig?.strikethrough || false;

    const selection = window.getSelection();
    const hasSelectionInEditor = selection?.anchorNode && activeEditor.editor.contains(selection.anchorNode);

    if (hasSelectionInEditor) {
        try {
            bold = document.queryCommandState('bold');
            italic = document.queryCommandState('italic');
            underline = selectedRangeHasUnderline();
            strikethrough = selectedRangeHasStrikethrough();
            
            // Only read alignment from computed paragraph styles if selection is not collapsed (i.e. has active text selection)
            if (!selection.isCollapsed) {
                const selectionBlock = getSelectionBlockElement();
                align = normalizeCommandAlign(selectionBlock ? getComputedStyle(selectionBlock).textAlign : 'left');
            }
        } catch (error) {
            // Browsers may reject command state reads when selection is outside the editor.
        }
    }

    try {
        document.querySelector(`${selector} .text-style-group [data-style="bold"]`)?.classList.toggle('active', bold);
        document.querySelector(`${selector} .text-style-group [data-style="italic"]`)?.classList.toggle('active', italic);
        document.querySelector(`${selector} .text-style-group [data-style="underline"]`)?.classList.toggle('active', underline);
        document.querySelector(`${selector} .text-style-group [data-style="strikethrough"]`)?.classList.toggle('active', strikethrough);
        
        document.querySelectorAll(`${selector} .${activeEditor.kind === 'note' ? 'note' : 'text'}-align-group button`).forEach(btn => {
            btn.classList.toggle('active', btn.dataset.val === align);
        });

        if (activeEditor.kind === 'note') {
            const valign = activeEditor.baseConfig?.valign || 'middle';
            document.querySelectorAll(`${selector} .note-valign-group button`).forEach(btn => {
                btn.classList.toggle('active', btn.dataset.val === valign);
            });
        }
    } catch (error) {
    }
}

function getSelectionBlockElement() {
    const selection = window.getSelection();
    let node = selection?.anchorNode;
    while (node && node !== activeEditor?.editor) {
        if (node.nodeType === Node.ELEMENT_NODE && ['DIV', 'P'].includes(node.tagName)) return node;
        node = node.parentNode;
    }
    return activeEditor?.editor;
}

function getActiveEditorConfig() {
    if (!activeEditor) return null;
    return {
        ...getTextConfig(activeEditor.kind),
        ...(activeEditor.baseConfig || {})
    };
}

function updateActiveEditorBaseConfig(patch) {
    if (!activeEditor) return;
    activeEditor.baseConfig = {
        ...(activeEditor.baseConfig || getTextConfig(activeEditor.kind)),
        ...patch
    };
}

function isTextForegroundColorGroup(group) {
    const panel = group.closest('#tb-text, #tb-stickynote');
    return !!panel && panel.querySelector('.control-group') === group;
}

function getTextControlGroupRole(group) {
    const panel = group.closest('#tb-text, #tb-stickynote');
    if (!panel) return null;
    const groups = [...panel.querySelectorAll('.control-group')];
    if (groups[0] === group) return 'textColor';
    if (groups[1] === group) return 'background';
    return null;
}

function getRangeGroupPropertyKeys(group) {
    if (group.closest('#tb-shape')) {
        if (group.classList.contains('shape-fill-opacity')) return ['fillAlpha'];
        if (group.classList.contains('shape-fill-rotation')) return ['fillRotation'];
    }
    if (group.closest('#tb-text, #tb-stickynote')) {
        if (group.classList.contains('font-size-group')) return ['fontSize'];
        return ['bgOpacity'];
    }
    return null;
}

function isTextHorizontalAlignGroup(group) {
    return group.classList.contains('text-align-group') || group.classList.contains('note-align-group');
}

function isTextVerticalAlignGroup(group) {
    return group.classList.contains('note-valign-group');
}

function fontForTextStyle(obj, style = {}) {
    const weight = (style.bold ?? obj.bold) ? 'bold' : 'normal';
    const slant = (style.italic ?? obj.italic) ? 'italic' : 'normal';
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const fontSize = obj.fontSize / baseScale;
    return `${slant} ${weight} ${fontSize}px ${obj.font}`;
}

function getRichTextSegmentsFromHtml(html, fallbackStyle = {}) {
    const root = document.createElement('div');
    root.innerHTML = html || '';
    const segments = [];
    const pushText = (text, style) => {
        if (!text) return;
        segments.push({ text: text.replace(/\u00a0/g, ' '), style: { ...style } });
    };
    const pushLineBreak = (style, force = false) => {
        if (!force && segments.at(-1)?.text.endsWith('\n')) return;
        pushText('\n', style);
    };
    const walk = (node, inheritedStyle) => {
        if (node.nodeType === Node.TEXT_NODE) {
            pushText(node.nodeValue || '', inheritedStyle);
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const el = node;
        if (el.tagName === 'BR') {
            pushLineBreak(inheritedStyle, true);
            return;
        }
        const style = { ...inheritedStyle };
        const tag = el.tagName.toLowerCase();
        const decoration = `${el.style.textDecoration || ''} ${el.style.textDecorationLine || ''}`;
        const textAlign = el.style.textAlign || el.getAttribute('align');
        const fontFamily = el.style.fontFamily;
        const isBlock = ['div', 'p'].includes(tag);
        if (tag === 'b' || tag === 'strong' || el.style.fontWeight === 'bold' || Number(el.style.fontWeight) >= 600) style.bold = true;
        if (tag === 'i' || tag === 'em' || el.style.fontStyle === 'italic') style.italic = true;
        if (tag === 'u' || decoration.includes('underline')) style.underline = true;
        if (['s', 'strike', 'del'].includes(tag) || decoration.includes('line-through')) style.strikethrough = true;
        if (el.style.color) style.color = el.style.color;
        if (tag === 'font' && el.getAttribute('color')) style.color = el.getAttribute('color');
        if (fontFamily) style.font = fontFamily.replace(/["']/g, '').split(',')[0].trim();
        if (textAlign) style.align = normalizeCommandAlign(textAlign);
        if (isBlock && segments.length) pushLineBreak(style);
        el.childNodes.forEach(child => walk(child, style));
    };
    root.childNodes.forEach(child => walk(child, fallbackStyle));
    if (segments.at(-1)?.text === '\n') segments.pop();
    return segments.length ? segments : [{ text: '', style: { ...fallbackStyle } }];
}

function getRichTextSegments(obj) {
    const fallbackStyle = {
        color: obj.color,
        font: obj.font,
        bold: !!obj.bold,
        italic: !!obj.italic,
        underline: !!obj.underline,
        strikethrough: !!obj.strikethrough,
        align: obj.align || 'center'
    };
    if (obj.html) return getRichTextSegmentsFromHtml(obj.html, fallbackStyle);
    return [{ text: obj.text || '', style: fallbackStyle }];
}

function normalizeEditorHtmlForBaseConfig(html) {
    const root = document.createElement('div');
    root.innerHTML = html || '';
    root.querySelectorAll('[style]').forEach(el => {
        el.style.fontFamily = '';
        if (!el.getAttribute('style')) el.removeAttribute('style');
    });
    root.querySelectorAll('font[face]').forEach(el => el.removeAttribute('face'));
    return root.innerHTML;
}

function parseStyledRichTextTokens(obj) {
    const tokens = [];
    getRichTextSegments(obj).forEach(segment => {
        parseRichTextTokens(segment.text).forEach(token => {
            tokens.push({ ...token, style: { ...segment.style } });
        });
    });
    return tokens;
}

function cloneSelectedObjects() {
    return boardObjects
        .filter(obj => selectedIds.has(obj.id))
        .map(obj => JSON.parse(JSON.stringify(obj)));
}

function getObjectById(id) {
    return boardObjects.find(obj => obj.id === id);
}

function normalizeRectObjectTransform(obj) {
    if (obj.type !== 'graphImage' && obj.type !== 'bucketFill') return obj;
    obj.scaleX ??= 1;
    obj.scaleY ??= 1;
    obj.rotation ??= 0;
    return obj;
}

function normalizeObjectTransform(obj) {
    if (obj.type !== 'text') return obj;
    obj.scaleX ??= 1;
    obj.scaleY ??= 1;
    obj.rotation ??= 0;
    return obj;
}

function rotatePoint(point, center, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    return {
        x: center.x + dx * cos - dy * sin,
        y: center.y + dx * sin + dy * cos
    };
}

function scalePoint(point, anchor, scaleX, scaleY) {
    return {
        x: anchor.x + (point.x - anchor.x) * scaleX,
        y: anchor.y + (point.y - anchor.y) * scaleY
    };
}

function getRectCenter(rect) {
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

function getRectCorners(rect) {
    return [
        { x: rect.x, y: rect.y },
        { x: rect.x + rect.width, y: rect.y },
        { x: rect.x + rect.width, y: rect.y + rect.height },
        { x: rect.x, y: rect.y + rect.height }
    ];
}

function getTransformedRectObjectCorners(obj) {
    normalizeRectObjectTransform(obj);
    return getRectCorners({ x: 0, y: 0, width: obj.width, height: obj.height })
        .map(point => ({ x: point.x * obj.scaleX, y: point.y * obj.scaleY }))
        .map(point => rotatePoint({ x: obj.x + point.x, y: obj.y + point.y }, { x: obj.x, y: obj.y }, obj.rotation || 0));
}

function getRectObjectLocalPoint(obj, point) {
    normalizeRectObjectTransform(obj);
    const unrotated = rotatePoint(point, { x: obj.x, y: obj.y }, -(obj.rotation || 0));
    return {
        x: (unrotated.x - obj.x) / (obj.scaleX || 1),
        y: (unrotated.y - obj.y) / (obj.scaleY || 1)
    };
}

function boundsFromPoints(points) {
    if (!points.length) return null;
    const xs = points.map(point => point.x);
    const ys = points.map(point => point.y);
    return {
        x: Math.min(...xs),
        y: Math.min(...ys),
        width: Math.max(...xs) - Math.min(...xs),
        height: Math.max(...ys) - Math.min(...ys)
    };
}

function unionBounds(boundsList) {
    const valid = boundsList.filter(Boolean);
    if (!valid.length) return null;
    const x1 = Math.min(...valid.map(box => box.x));
    const y1 = Math.min(...valid.map(box => box.y));
    const x2 = Math.max(...valid.map(box => box.x + box.width));
    const y2 = Math.max(...valid.map(box => box.y + box.height));
    return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

function getStrokeConfig(toolName) {
    if (toolName === 'highlight') {
        const size = getRangeValue('#tb-highlight', 15);
        const style = getActiveValue('#tb-highlight .stroke-style-group', 'solid');
        return {
            color: rgbaFromColor(getColorValue('#tb-highlight', '#f1c40f'), 0.38),
            size,
            style,
            dash: getDashArray(style, size),
            lineCap: style === 'dashed' ? 'butt' : 'round',
            alpha: 1,
            composite: 'multiply'
        };
    }

    if (toolName === 'laser') {
        return {
            color: getColorValue('#tb-laser', '#ff0000'),
            size: getRangeValue('#tb-laser', 5),
            style: 'solid',
            dash: null,
            lineCap: 'round',
            alpha: 1,
            composite: 'source-over'
        };
    }

    const size = getRangeValue('#tb-pen', 3);
    const style = getActiveValue('#tb-pen .stroke-style-group', penConfig.style || 'solid');
    const baseConfig = {
        color: penConfig.color || getColorValue('#tb-pen', '#111111'),
        size,
        style,
        dash: getDashArray(style, size),
        lineCap: style === 'dotted' ? 'round' : (val => val === 'dashed' ? 'butt' : 'round')(style),
        alpha: 1,
        composite: 'source-over',
        nib: penConfig.nib || 'ballpoint'
    };

    return baseConfig;
}

function getShapeConfig() {
    const size = getRangeValue('#tb-shape', 2);
    const style = getActiveValue('#tb-shape .stroke-style-group', 'solid');
    const rangeGroups = document.querySelectorAll('#tb-shape .range-group');
    const opacityInput = rangeGroups[1]?.querySelector('input[type="number"], input[type="range"]');
    const rotationInput = rangeGroups[2]?.querySelector('input[type="number"], input[type="range"]');
    const fillColorInput = document.querySelector('#tb-shape .fill-color') || document.querySelectorAll('#tb-shape input[type="color"]')[1];
    const canFill = shapeSupportsFill(activeShape2d);
    const arrowHeads = getActiveValue('#tb-shape .arrow-head-option', 'single');
    const interpolationPointMode = getActiveValue('#tb-shape .interpolation-point-option', 'hide');
    const pointStyle = document.getElementById('shape-point-style-select')?.value || 'circle';
    return {
        color: getControlGroupColor('#tb-shape', 0, '#111111'),
        size,
        style,
        dash: getDashArray(style, size),
        lineCap: style === 'dotted' ? 'round' : (style === 'dashed' ? 'butt' : 'round'),
        alpha: 1,
        composite: 'source-over',
        fill: canFill && isShapeFillEnabled(),
        fillColor: getControlGroupColor('#tb-shape', 1, fillColorInput?.value || '#ffffff'),
        fillStyle: getSelectedFillStyle(),
        fillAlpha: Math.max(0, Math.min(100, Number(opacityInput?.value ?? 30))) / 100,
        fillRotation: Math.max(0, Math.min(360, Number(rotationInput?.value ?? 0))),
        arrowHeads,
        showInterpolationPoints: interpolationPointMode === 'show',
        pointStyle
    };
}

function getEraserConfig() {
    return {
        mode: getActiveValue('#tb-eraser .eraser-mode-group', 'stroke'),
        shape: getActiveValue('#tb-eraser .eraser-shape-group', 'circle'),
        size: getRangeValue('#tb-eraser', 15)
    };
}

function getBucketFillConfig() {
    const rangeGroups = document.querySelectorAll('#tb-fill .range-group');
    const opacityInput = rangeGroups[0]?.querySelector('input[type="range"], input[type="number"]');
    const rotationInput = rangeGroups[1]?.querySelector('input[type="range"], input[type="number"]');
    return {
        color: getColorValue('#tb-fill', '#f1c40f'),
        fillStyle: getSelectedBucketFillStyle(),
        fillAlpha: Math.max(0, Math.min(100, Number(opacityInput?.value ?? 100))) / 100,
        fillRotation: Math.max(0, Math.min(360, Number(rotationInput?.value ?? 0)))
    };
}

function getTextConfig(kind) {
    const selector = kind === 'note' ? '#tb-stickynote' : '#tb-text';
    const rangeGroups = document.querySelectorAll(`${selector} .range-group`);
    const fontSizeInput = document.querySelector(`${selector} .font-size-group input[type="number"]`);
    const fontSizeRange = rangeGroups[0]?.querySelector('input[type="range"]');
    const bgOpacity = kind === 'note' ? 100 : Number(rangeGroups[1]?.querySelector('input[type="range"]')?.value ?? 100);
    let borderFill = true;
    let bgColor = '#ffffff';
    if (kind === 'note') {
        bgColor = getControlGroupColor('#tb-stickynote', 1, '#ffff88');
    } else {
        const bgGroup = document.querySelectorAll('#tb-text .control-group')[1];
        const activeDot = bgGroup?.querySelector('.color-dot.active');
        const custom = bgGroup?.querySelector('.custom-color');
        const isTransparent = activeDot ? activeDot.hasAttribute('data-transparent') : false;
        
        borderFill = !isTransparent;
        bgColor = isTransparent ? 'transparent' : (activeDot ? getComputedStyle(activeDot).backgroundColor : (custom?.value || '#ffffff'));
    }

    return {
        kind,
        color: getColorValue(selector, '#111111'),
        font: document.querySelector(`${selector} select`)?.value || 'Noto Serif',
        fontSize: Math.max(1, Number(fontSizeInput?.value ?? fontSizeRange?.value ?? (kind === 'note' ? 16 : 24))),
        bold: !!document.querySelector(`${selector} .text-style-group [data-style="bold"]`)?.classList.contains('active'),
        italic: !!document.querySelector(`${selector} .text-style-group [data-style="italic"]`)?.classList.contains('active'),
        underline: !!document.querySelector(`${selector} .text-style-group [data-style="underline"]`)?.classList.contains('active'),
        strikethrough: !!document.querySelector(`${selector} .text-style-group [data-style="strikethrough"]`)?.classList.contains('active'),
        align: getActiveValue(`${selector} .${kind === 'note' ? 'note' : 'text'}-align-group`, 'center'),
        valign: kind === 'note' ? getActiveValue(`${selector} .note-valign-group`, 'middle') : 'middle',
        borderFill,
        bgColor,
        bgOpacity: bgOpacity / 100
    };
}

function getTextKindFromTool() {
    return activeTool === 'stickynote' ? 'note' : 'text';
}

function getObjectToolName(obj) {
    if (obj.type === 'stroke') return obj.tool || 'pen';
    if (obj.type === 'bucketFill') return 'fill';
    if (obj.type === 'shape2d') return 'shape2d';
    if (obj.type === 'graphImage') return 'select';
    if (obj.type === 'text') return obj.kind === 'note' ? 'stickynote' : 'text';
    return obj.type;
}

function getSelectedObjects() {
    return boardObjects.filter(obj => selectedIds.has(obj.id));
}

function getSelectionToolName() {
    const selected = getSelectedObjects();
    if (!selected.length) return null;
    const toolName = getObjectToolName(selected[0]);
    return selected.every(obj => getObjectToolName(obj) === toolName) ? toolName : null;
}

function updatePropertyMenuForSelection() {
    const toolName = getSelectionToolName();
    if (toolName) {
        showTopbarForTool(toolName);
        syncPropertyMenuForSelection(toolName);
    } else if (selectedIds.size > 1) setTopbarVisible(false);
}

function syncPropertyMenuForSelection(toolName) {
    const selected = getSelectedObjects();
    if (selected.length !== 1) return;
    const obj = selected[0];
    if (toolName === 'pen' || toolName === 'highlight' || toolName === 'laser') {
        const selector = toolName === 'pen' ? '#tb-pen' : toolName === 'highlight' ? '#tb-highlight' : '#tb-laser';
        const size = Math.round(obj.size || 1);
        const sizeInput = document.querySelector(`${selector} .range-group input[type="number"]`);
        const sizeRange = document.querySelector(`${selector} .range-group input[type="range"]`);
        if (sizeInput) sizeInput.value = size;
        if (sizeRange) sizeRange.value = size;
        if (toolName === 'pen') {
            penConfig.size = size;
            penConfig.dash = getDashArray(penConfig.style, penConfig.size);
        }
        return;
    }

    if (toolName === 'shape2d') {
        activeShape2d = obj.shape || activeShape2d;
        syncActiveShapeIndicator();
        document.querySelectorAll('[data-shape2d]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-shape2d') === activeShape2d);
        });
        syncShapeOptionVisibility(obj.shape);
        const size = Math.round(obj.size || 1);
        const sizeInput = document.querySelector('#tb-shape .range-group input[type="number"]');
        const sizeRange = document.querySelector('#tb-shape .range-group input[type="range"]');
        const opacityValue = Math.round((obj.fillAlpha ?? 0.5) * 100);
        const fillOpacityGroup = document.querySelectorAll('#tb-shape .range-group')[1];
        const fillOpacityInput = fillOpacityGroup?.querySelector('input[type="number"]');
        const fillOpacityRange = fillOpacityGroup?.querySelector('input[type="range"]');
        const fillRotationGroup = document.querySelectorAll('#tb-shape .range-group')[2];
        const fillRotationInput = fillRotationGroup?.querySelector('input[type="number"]');
        const fillRotationRange = fillRotationGroup?.querySelector('input[type="range"]');
        const rotationValue = Math.round(obj.fillRotation || 0);
        if (sizeInput) sizeInput.value = size;
        if (sizeRange) sizeRange.value = size;
        if (fillOpacityInput) fillOpacityInput.value = opacityValue;
        if (fillOpacityRange) fillOpacityRange.value = opacityValue;
        if (fillRotationInput) fillRotationInput.value = rotationValue;
        if (fillRotationRange) fillRotationRange.value = rotationValue;
        document.querySelectorAll('#tb-shape .arrow-head-option button').forEach(button => {
            const value = obj.arrowHeads || (obj.shiftMode ? 'double' : 'single');
            button.classList.toggle('active', button.dataset.val === value);
        });
        document.querySelectorAll('#tb-shape .interpolation-point-option button').forEach(button => {
            const value = obj.showInterpolationPoints ? 'show' : 'hide';
            button.classList.toggle('active', button.dataset.val === value);
        });
        const pointStyleSelect = document.getElementById('shape-point-style-select');
        if (pointStyleSelect) pointStyleSelect.value = obj.pointStyle || 'circle';
        syncShapeFillSwatch(obj);
        syncShapeFillStyleButtons(obj.fillStyle || 'solid');
        return;
    }

    if (toolName === 'fill') {
        const rangeGroups = document.querySelectorAll('#tb-fill .range-group');
        const opacityValue = Math.round((obj.fillAlpha ?? 1) * 100);
        const opacityInput = rangeGroups[0]?.querySelector('input[type="number"]');
        const opacityRange = rangeGroups[0]?.querySelector('input[type="range"]');
        const rotationValue = Math.round(obj.fillRotation || 0);
        const rotationInput = rangeGroups[1]?.querySelector('input[type="number"]');
        const rotationRange = rangeGroups[1]?.querySelector('input[type="range"]');
        if (opacityInput) opacityInput.value = opacityValue;
        if (opacityRange) opacityRange.value = opacityValue;
        if (rotationInput) rotationInput.value = rotationValue;
        if (rotationRange) rotationRange.value = rotationValue;
        syncBucketFillSwatch(obj);
        syncBucketFillStyleButtons(obj.fillStyle || 'solid');
        return;
    }

    if (toolName === 'text' || toolName === 'stickynote') {
        const selector = toolName === 'stickynote' ? '#tb-stickynote' : '#tb-text';
        const fontSelect = document.querySelector(`${selector} select`);
        if (fontSelect && obj.font) fontSelect.value = obj.font;
        const fontInput = document.querySelector(`${selector} .font-size-group input[type="number"]`)
            || document.querySelector(`${selector} .range-group input[type="number"]`);
        const fontRange = document.querySelector(`${selector} .range-group input[type="range"]`);
        if (fontInput) fontInput.value = Math.round(obj.fontSize || (toolName === 'stickynote' ? 16 : 24));
        if (fontRange && toolName === 'stickynote') fontRange.value = fontInput?.value || fontRange.value;
        document.querySelector(`${selector} .text-style-group [data-style="bold"]`)?.classList.toggle('active', !!obj.bold);
        document.querySelector(`${selector} .text-style-group [data-style="italic"]`)?.classList.toggle('active', !!obj.italic);
        document.querySelector(`${selector} .text-style-group [data-style="underline"]`)?.classList.toggle('active', !!obj.underline);
        document.querySelector(`${selector} .text-style-group [data-style="strikethrough"]`)?.classList.toggle('active', !!obj.strikethrough);

        // Synchronize foreground text color dots
        const fgGroup = document.querySelectorAll(`${selector} .control-group`)[0];
        if (fgGroup) {
            const fgDots = fgGroup.querySelectorAll('.color-dot');
            const fgCustom = fgGroup.querySelector('.custom-color');
            let matched = false;
            fgDots.forEach(dot => {
                const bg = rgbToHex(getComputedStyle(dot).backgroundColor)?.toLowerCase();
                const fgColorHex = rgbToHex(obj.color || '#111111')?.toLowerCase();
                if (bg && bg === fgColorHex) {
                    dot.classList.add('active');
                    matched = true;
                } else {
                    dot.classList.remove('active');
                }
            });
            if (!matched && fgCustom) {
                fgCustom.value = rgbToHex(obj.color || '#111111');
            }
        }

        // Synchronize background/fill color dots for Text Tool
        if (toolName === 'text') {
            const bgGroup = document.querySelectorAll('#tb-text .control-group')[1];
            if (bgGroup) {
                const bgDots = bgGroup.querySelectorAll('.color-dot');
                const bgCustom = bgGroup.querySelector('.custom-color');
                let matched = false;
                
                const isTransparent = !obj.borderFill;
                
                bgDots.forEach(dot => {
                    const hasTransparentAttr = dot.hasAttribute('data-transparent');
                    if (isTransparent) {
                        if (hasTransparentAttr) {
                            dot.classList.add('active');
                            matched = true;
                        } else {
                            dot.classList.remove('active');
                        }
                    } else {
                        if (hasTransparentAttr) {
                            dot.classList.remove('active');
                        } else {
                            const bgDotColor = rgbToHex(getComputedStyle(dot).backgroundColor)?.toLowerCase();
                            const objBgColor = rgbToHex(obj.bgColor || '#ffffff')?.toLowerCase();
                            if (bgDotColor && bgDotColor === objBgColor) {
                                dot.classList.add('active');
                                matched = true;
                            } else {
                                dot.classList.remove('active');
                            }
                        }
                    }
                });
                
                if (!isTransparent && !matched && bgCustom) {
                    bgCustom.value = rgbToHex(obj.bgColor || '#ffffff');
                }
            }
            
            // Synchronize opacity range and number inputs
            const bgOpacityGroup = document.querySelectorAll('#tb-text .range-group')[1];
            const bgOpacityInput = bgOpacityGroup?.querySelector('input[type="number"]');
            const bgOpacityRange = bgOpacityGroup?.querySelector('input[type="range"]');
            const opacityPct = Math.round((obj.bgOpacity ?? 1) * 100);
            if (bgOpacityInput) bgOpacityInput.value = opacityPct;
            if (bgOpacityRange) bgOpacityRange.value = opacityPct;
        }
    }
}

function applySelectedPropertiesFromUI(propertyKeys = null) {
    if (activeEditor) return;
    const toolName = getSelectionToolName();
    if (!toolName) return;
    const selected = getSelectedObjects();
    if (!selected.length) return;

    if (toolName === 'pen' || toolName === 'highlight' || toolName === 'laser') {
        const cfg = getStrokeConfig(toolName);
        selected.forEach(obj => {
            if (obj.locked) return;
            Object.assign(obj, {
                color: cfg.color,
                size: cfg.size,
                style: cfg.style,
                dash: cfg.dash,
                lineCap: cfg.lineCap,
                composite: cfg.composite,
                alpha: cfg.alpha
            });
        });
        renderCanvas();
        return;
    }

    if (toolName === 'shape2d') {
        const cfg = getShapeConfig();
        selected.forEach(obj => {
            if (obj.locked) return;
            const canFill = shapeSupportsFill(obj.shape);
            Object.assign(obj, {
                color: cfg.color,
                size: cfg.size,
                style: cfg.style,
                dash: cfg.dash,
                lineCap: cfg.lineCap,
                alpha: cfg.alpha,
                composite: cfg.composite,
                fill: canFill && cfg.fill,
                fillColor: cfg.fillColor,
                fillStyle: canFill ? cfg.fillStyle : 'solid',
                fillAlpha: cfg.fillAlpha,
                fillRotation: cfg.fillRotation,
                arrowHeads: cfg.arrowHeads,
                showInterpolationPoints: cfg.showInterpolationPoints,
                pointStyle: cfg.pointStyle
            });
        });
        renderCanvas();
        return;
    }

    if (toolName === 'fill') {
        const cfg = getBucketFillConfig();
        selected.forEach(obj => {
            if (obj.locked) return;
            Object.assign(obj, {
                color: cfg.color,
                fillColor: cfg.color,
                fillStyle: cfg.fillStyle,
                fillAlpha: cfg.fillAlpha,
                fillRotation: cfg.fillRotation
            });
        });
        renderCanvas();
        return;
    }

    if (toolName === 'text' || toolName === 'stickynote') {
        const kind = toolName === 'stickynote' ? 'note' : 'text';
        const cfg = getTextConfig(kind);
        const keys = propertyKeys || ['color', 'font', 'fontSize', 'bold', 'italic', 'underline', 'strikethrough', 'align', 'valign', 'borderFill', 'bgColor', 'bgOpacity'];
        selected.forEach(obj => {
            if (obj.locked) return;
            keys.forEach(key => {
                if (key in cfg) obj[key] = cfg[key];
            });
        });
        renderCanvas();
    }
}

function getStrokePointWidth(baseSize, speed, pressure, pointerType, prevWidth = null, dx = 0, dy = 0) {
    const movementDist = Math.hypot(dx, dy);
    if (movementDist <= 0.5 && prevWidth !== null) {
        return prevWidth;
    }

    const pressureFactor = (pressure !== undefined && pressure !== 0.5 && pressure > 0) ? (0.82 + 0.32 * pressure) : 1.0;
    const velocityFactor = 0.86 + 0.22 * Math.exp(-speed / 1.8);
    
    let calligraphyFactor = 1.0;
    if (movementDist > 0.5) {
        const angle = Math.atan2(dy, dx);
        const chiselAngle = -Math.PI / 4;
        const angleDiff = angle - chiselAngle;
        const sinVal = Math.abs(Math.sin(angleDiff));
        calligraphyFactor = 0.92 + 0.16 * sinVal;
    }
    
    let widthFactor = velocityFactor * pressureFactor * calligraphyFactor;
    widthFactor = Math.max(0.78, Math.min(1.18, widthFactor));
    
    const targetW = baseSize * widthFactor;
    if (prevWidth !== null) {
        return prevWidth * 0.88 + targetW * 0.12;
    }
    return targetW;
}

function drawVariableWidthStroke(ctx, points, color, baseSize, baseScale, options = {}) {
    if (points.length === 0) return;
    points = options.skipRenderSmoothing ? points : getVariableWidthRenderPoints(points);
    
    if (points.length === 1) {
        const p = points[0];
        const w = (p.w ?? baseSize) / baseScale;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, w / 2), 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        return;
    }

    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    if (points.length < 3) {
        for (let i = 1; i < points.length; i++) {
            const width = (((points[i - 1].w ?? baseSize) + (points[i].w ?? baseSize)) / 2) / baseScale;
            ctx.lineWidth = Math.max(0.5, width);
            ctx.beginPath();
            ctx.moveTo(points[i - 1].x, points[i - 1].y);
            ctx.lineTo(points[i].x, points[i].y);
            ctx.stroke();
        }
    } else {
        let from = points[0];
        for (let i = 1; i < points.length - 1; i++) {
            const midX = (points[i].x + points[i + 1].x) / 2;
            const midY = (points[i].y + points[i + 1].y) / 2;
            const width = (((from.w ?? baseSize) + (points[i].w ?? baseSize)) / 2) / baseScale;
            ctx.lineWidth = Math.max(0.5, width);
            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
            ctx.stroke();
            from = { x: midX, y: midY, w: points[i].w };
        }
        const last = points[points.length - 1];
        const width = (((from.w ?? baseSize) + (last.w ?? baseSize)) / 2) / baseScale;
        ctx.lineWidth = Math.max(0.5, width);
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
    }
    return;
}

function drawStrokeObject(obj) {
    if (!obj.points.length) return;
    ctx.save();
    ctx.globalCompositeOperation = obj.composite || 'source-over';
    ctx.globalAlpha = obj.alpha ?? 1;

    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const scaledSize = obj.size / baseScale;

    const isPen = obj.tool === 'pen' || obj.tool === 'laser';
    const isStyledPen = obj.tool === 'pen' && (obj.style === 'dashed' || obj.style === 'dotted' || (obj.dash && obj.dash.length));
    const hasWidths = obj.points.some(p => p.w !== undefined);

    if (isPen && !isStyledPen && (hasWidths || obj.points.length > 1)) {
        drawVariableWidthStroke(ctx, obj.points, obj.color, obj.size, baseScale, {
            skipRenderSmoothing: obj.curveSmoothed === true
        });
    } else {
        const dash = obj.dash || (obj.style && obj.style !== 'solid' ? getDashArray(obj.style, obj.size || 3) : []);
        ctx.strokeStyle = obj.color;
        ctx.lineWidth = scaledSize;
        ctx.lineCap = obj.lineCap || 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash(renderingBucketFillSource ? [] : dash);

        ctx.beginPath();
        if (obj.points.length === 1) {
            const point = obj.points[0];
            ctx.arc(point.x, point.y, Math.max(0.5, scaledSize / 2), 0, Math.PI * 2);
            ctx.fillStyle = obj.color;
            ctx.fill();
        } else if (obj.points.length < 3) {
            ctx.moveTo(obj.points[0].x, obj.points[0].y);
            obj.points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            ctx.stroke();
        } else {
            ctx.moveTo(obj.points[0].x, obj.points[0].y);
            for (let i = 1; i < obj.points.length - 1; i++) {
                const mid = {
                    x: (obj.points[i].x + obj.points[i + 1].x) / 2,
                    y: (obj.points[i].y + obj.points[i + 1].y) / 2
                };
                ctx.quadraticCurveTo(obj.points[i].x, obj.points[i].y, mid.x, mid.y);
            }
            const last = obj.points[obj.points.length - 1];
            ctx.lineTo(last.x, last.y);
            ctx.stroke();
        }
    }

    if (obj.points.length >= 2) {
        const arrowSize = Math.max(10, (obj.size || 2) * 4);
        if (obj.hasArrowHeadStart) {
            drawArrowHead(obj.points[1], obj.points[0], arrowSize);
        }
        if (obj.hasArrowHeadEnd) {
            const lastIdx = obj.points.length - 1;
            drawArrowHead(obj.points[lastIdx - 1], obj.points[lastIdx], arrowSize);
        }
    }

    ctx.restore();
}

const mathSvgCache = new Map();
let mathMeasureHost = null;

function getMathMeasureHost() {
    if (mathMeasureHost) return mathMeasureHost;
    mathMeasureHost = document.createElement('div');
    mathMeasureHost.style.cssText = [
        'position: fixed',
        'left: -10000px',
        'top: -10000px',
        'visibility: hidden',
        'pointer-events: none',
        'white-space: nowrap'
    ].join(';');
    document.body.appendChild(mathMeasureHost);
    return mathMeasureHost;
}

function isEscapedDelimiter(text, index) {
    let slashes = 0;
    for (let i = index - 1; i >= 0 && text[i] === '\\'; i--) slashes++;
    return slashes % 2 === 1;
}

function findClosingDelimiter(text, start, delimiter) {
    for (let i = start; i <= text.length - delimiter.length; i++) {
        if (text.startsWith(delimiter, i) && !isEscapedDelimiter(text, i)) return i;
    }
    return -1;
}

function looksLikeInlineMath(math) {
    const trimmed = math.trim();
    if (!trimmed) return false;
    const withoutCommands = trimmed.replace(/\\[a-zA-Z]+/g, '');
    if (/[^\x00-\x7F]/.test(withoutCommands)) return false;
    if (/\s{2,}/.test(trimmed)) return false;
    return /[a-zA-Z\\_^=+\-*/<>()[\]{}]|\d/.test(trimmed);
}

function parseRichTextTokens(text = '') {
    const tokens = [];
    let buffer = '';
    let i = 0;

    const flushText = () => {
        if (!buffer) return;
        tokens.push({ type: 'text', text: buffer.replace(/\\\$/g, '$') });
        buffer = '';
    };

    while (i < text.length) {
        const escapedDollar = text.startsWith('\\$', i);
        if (escapedDollar) {
            buffer += '\\$';
            i += 2;
            continue;
        }

        const displayBracket = text.startsWith('\\[', i);
        const inlineBracket = text.startsWith('\\(', i);
        const displayDollar = text.startsWith('$$', i) && !isEscapedDelimiter(text, i);
        const inlineDollar = text[i] === '$' && !displayDollar && !isEscapedDelimiter(text, i);

        let open = '';
        let close = '';
        if (displayBracket) {
            open = '\\[';
            close = '\\]';
        } else if (inlineBracket) {
            open = '\\(';
            close = '\\)';
        } else if (displayDollar) {
            open = '$$';
            close = '$$';
        } else if (inlineDollar) {
            open = '$';
            close = '$';
        }

        if (!open) {
            buffer += text[i];
            i++;
            continue;
        }

        const closeIndex = findClosingDelimiter(text, i + open.length, close);
        if (closeIndex < 0) {
            buffer += text[i];
            i++;
            continue;
        }

        const math = text.slice(i + open.length, closeIndex).trim();
        if (!math) {
            buffer += open + close;
            i = closeIndex + close.length;
            continue;
        }
        if (open === '$' && !looksLikeInlineMath(math)) {
            buffer += text[i];
            i++;
            continue;
        }

        flushText();
        tokens.push({ type: 'math', math, displayMode: false, source: text.slice(i, closeIndex + close.length) });
        i = closeIndex + close.length;
    }

    flushText();
    return tokens;
}

function getMathFallbackMetrics(token, fontSize) {
    const text = token.source || token.math || '';
    ctx.save();
    ctx.font = `${fontSize}px Noto Serif, serif`;
    const textMetrics = ctx.measureText(text || ' ');
    const width = Math.max(8, ctx.measureText(text).width);
    const ascent = textMetrics.actualBoundingBoxAscent || fontSize * 0.82;
    const descent = textMetrics.actualBoundingBoxDescent || fontSize * 0.24;
    ctx.restore();
    return {
        width,
        height: ascent + descent,
        baseline: ascent,
        ready: false,
        fallbackText: text
    };
}

function normalizeSerializedSvg(svgText, color) {
    const colorStyle = `color: ${color};`;
    const withNamespace = svgText.includes('xmlns=')
        ? svgText
        : svgText.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    const withColorStyle = withNamespace.includes(' style=')
        ? withNamespace.replace(/ style="([^"]*)"/, (_, style) => ` style="${colorStyle} ${style}"`)
        : withNamespace.replace('<svg ', `<svg style="${colorStyle}" `);
    return withColorStyle
        .replace(/currentColor/g, color);
}

function getMathSvgRender(token, fontSize, color) {
    if (!window.MathJax?.tex2svg) return getMathFallbackMetrics(token, fontSize);

    const key = `inline|${fontSize}|${color}|${token.math}`;
    const cached = mathSvgCache.get(key);
    if (cached) return cached;

    const entry = getMathFallbackMetrics(token, fontSize);
    mathSvgCache.set(key, entry);

    try {
        const node = window.MathJax.tex2svg(token.math, {
            display: false,
            em: fontSize,
            ex: fontSize / 2,
            containerWidth: 100000
        });
        const host = getMathMeasureHost();
        host.style.fontSize = `${fontSize}px`;
        host.style.color = color;
        host.replaceChildren(node);
        const svg = node.querySelector('svg');
        if (!svg) return entry;

        const rect = svg.getBoundingClientRect();
        const width = Math.max(8, rect.width || fontSize);
        const height = Math.max(8, rect.height || fontSize);
        const viewBoxValues = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
        const baseline = viewBoxValues.length === 4 && viewBoxValues.every(Number.isFinite)
            ? ((0 - viewBoxValues[1]) / viewBoxValues[3]) * height
            : height * 0.78;
        svg.setAttribute('width', `${width}`);
        svg.setAttribute('height', `${height}`);
        svg.style.color = color;

        const svgText = normalizeSerializedSvg(new XMLSerializer().serializeToString(svg), color);
        const img = new Image();
        entry.width = width;
        entry.height = height;
        entry.baseline = baseline;
        entry.image = img;
        entry.ready = false;
        img.onload = () => {
            entry.ready = true;
            renderCanvas();
        };
        img.onerror = () => {
            entry.ready = false;
        };
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
        host.replaceChildren();
    } catch (error) {
        entry.error = true;
    }

    return entry;
}

function makeRichTextLayout(obj) {
    ctx.save();
    ctx.font = fontForTextStyle(obj);
    const textMetrics = ctx.measureText('Ágj');
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const layoutFontSize = obj.fontSize / baseScale;
    const textAscent = textMetrics.actualBoundingBoxAscent || layoutFontSize * 0.86;
    const textDescent = textMetrics.actualBoundingBoxDescent || layoutFontSize * 0.28;
    const naturalTextHeight = textAscent + textDescent;
    const lineHeight = Math.max(layoutFontSize * 1.35, naturalTextHeight);
    const tokens = parseStyledRichTextTokens(obj);
    const lines = [];
    let current = [];
    let currentLineAlign = obj.align || 'center';
    const maxLineWidth = obj.kind === 'note' && obj.width
        ? Math.max(40 / baseScale, (obj.width - NOTE_PADDING * 2) / baseScale)
        : Infinity;

    const currentWidth = () => current.reduce((sum, item) => sum + item.width, 0);

    const pushLine = (force = false) => {
        if (!current.length && !force) return;
        const width = current.reduce((sum, item) => sum + item.width, 0);
        const ascent = Math.max(textAscent, ...current.map(item => item.baseline || textAscent));
        const descent = Math.max(textDescent, ...current.map(item => (item.height || naturalTextHeight) - (item.baseline || textAscent)));
        const height = Math.max(lineHeight, ascent + descent);
        const baseline = ascent + (height - ascent - descent) / 2;
        lines.push({ items: current, width, height, baseline, align: current[0]?.style?.align || currentLineAlign });
        current = [];
    };

    const addLayoutItem = (item) => {
        if (current.length && currentWidth() + item.width > maxLineWidth) pushLine(false);
        current.push(item);
    };

    const addTextPart = (text, style = {}) => {
        ctx.font = fontForTextStyle(obj, style);
        const width = ctx.measureText(text || ' ').width;
        addLayoutItem({ type: 'text', text, style, width, height: naturalTextHeight, baseline: textAscent });
    };

    tokens.forEach(token => {
        if (token.style?.align) currentLineAlign = token.style.align;
        if (token.type === 'text') {
            const parts = token.text.split('\n');
            parts.forEach((part, index) => {
                if (index > 0) {
                    pushLine(true);
                    if (token.style?.align) currentLineAlign = token.style.align;
                }
                if (!part) return;
                if (!Number.isFinite(maxLineWidth)) {
                    addTextPart(part, token.style);
                    return;
                }
                part.split(/(\s+)/).forEach(piece => {
                    if (!piece) return;
                    addTextPart(piece, token.style);
                });
            });
            return;
        }

        const render = getMathSvgRender(token, layoutFontSize, token.style?.color || obj.color);
        const item = {
            type: 'math',
            token,
            style: token.style || {},
            render,
            width: render.width,
            height: render.height,
            baseline: render.baseline || render.height * 0.78
        };
        addLayoutItem(item);
    });

    pushLine(true);
    if (!lines.length) {
        lines.push({
            items: [{ type: 'text', text: ' ', width: ctx.measureText(' ').width, height: naturalTextHeight, baseline: textAscent }],
            width: ctx.measureText(' ').width,
            height: lineHeight,
            baseline: textAscent + (lineHeight - naturalTextHeight) / 2,
            align: obj.align || 'center'
        });
    }
    ctx.restore();
    return {
        lines,
        lineHeight,
        textBlockHeight: lines.reduce((sum, line) => sum + line.height, 0),
        maxWidth: Math.max(...lines.map(line => line.width), 1)
    };
}

function measureTextObject(obj) {
    ctx.save();
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const layout = makeRichTextLayout(obj);
    const padding = (obj.kind === 'note' ? NOTE_PADDING : TEXT_PADDING) / baseScale;
    const extraWidth = (obj.kind === 'note' ? 0 : TEXT_EDITOR_EXTRA_WIDTH) / baseScale;
    const extraHeight = (obj.kind === 'note' ? 0 : TEXT_EDITOR_EXTRA_HEIGHT) / baseScale;
    const minWidth = (obj.kind === 'note' ? NOTE_MIN_WIDTH : 24) / baseScale;
    const autoWidth = Math.max(minWidth, layout.maxWidth + padding * 2 + extraWidth);
    const bodyAutoHeight = layout.textBlockHeight + padding * 2 + extraHeight;
    const autoHeight = obj.kind === 'note'
        ? Math.max(NOTE_MIN_HEIGHT / baseScale, (NOTE_HEADER_HEIGHT / baseScale) + bodyAutoHeight)
        : Math.max(layout.lineHeight + padding * 2, bodyAutoHeight);
    const width = obj.kind === 'note' ? Math.max(autoWidth, (obj.width || NOTE_MIN_WIDTH) / baseScale) : autoWidth;
    const height = obj.kind === 'note' ? Math.max(autoHeight, (obj.height || NOTE_MIN_HEIGHT) / baseScale) : autoHeight;
    ctx.restore();
    return { width, height, lineHeight: layout.lineHeight, padding, textBlockHeight: layout.textBlockHeight, richLayout: layout };
}

function drawTextObject(obj) {
    normalizeObjectTransform(obj);
    const metrics = measureTextObject(obj);
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    if (obj.kind === 'note') {
        obj.width = Math.max(NOTE_MIN_WIDTH, metrics.width * baseScale);
        obj.height = Math.max(NOTE_MIN_HEIGHT, metrics.height * baseScale);
    } else {
        delete obj.width;
        delete obj.height;
    }
    ctx.save();
    ctx.translate(obj.x, obj.y);
    ctx.rotate(obj.rotation || 0);
    ctx.scale(obj.scaleX || 1, obj.scaleY || 1);

    const layoutFontSize = obj.fontSize / baseScale;

    if (obj.kind === 'note' || obj.borderFill) {
        ctx.fillStyle = rgbaFromColor(obj.bgColor, obj.bgOpacity ?? 1);
        ctx.fillRect(0, 0, metrics.width, metrics.height);
    }

    if (obj.kind === 'text' && obj.borderFill) {
        ctx.strokeStyle = obj.bgColor;
        ctx.lineWidth = 1.5 / baseScale;
        ctx.strokeRect(0, 0, metrics.width, metrics.height);
    }

    if (obj.kind === 'note') {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
        ctx.shadowBlur = 14 / baseScale;
        ctx.shadowOffsetX = 5 / baseScale;
        ctx.shadowOffsetY = 7 / baseScale;
        ctx.fillStyle = rgbaFromColor(obj.bgColor, 1);
        ctx.fillRect(0, 0, metrics.width, metrics.height);
        ctx.restore();
        const headerH = NOTE_HEADER_HEIGHT / baseScale;
        ctx.fillStyle = darkenColor(obj.bgColor, 0.13);
        ctx.fillRect(0, 0, metrics.width, headerH);
        ctx.strokeStyle = 'rgba(0,0,0,0.12)';
        ctx.lineWidth = 1 / baseScale;
        ctx.strokeRect(0, 0, metrics.width, metrics.height);
        ctx.strokeStyle = 'rgba(0,0,0,0.16)';
        ctx.beginPath();
        ctx.moveTo(0, headerH);
        ctx.lineTo(metrics.width, headerH);
        ctx.stroke();
        drawNoteButton(
            NOTE_BUTTON_MARGIN / baseScale,
            (headerH - (NOTE_BUTTON_SIZE / baseScale)) / 2,
            'pin',
            {
                width: NOTE_PIN_BUTTON_WIDTH / baseScale,
                active: obj.pinned,
                hover: noteHoverAction?.id === obj.id && noteHoverAction.action === 'pin',
                pressed: notePressedAction?.id === obj.id && notePressedAction.action === 'pin'
            }
        );
        drawNoteButton(
            metrics.width - (NOTE_BUTTON_MARGIN / baseScale) - (NOTE_BUTTON_SIZE / baseScale),
            (headerH - (NOTE_BUTTON_SIZE / baseScale)) / 2,
            'close',
            {
                hover: noteHoverAction?.id === obj.id && noteHoverAction.action === 'close',
                pressed: notePressedAction?.id === obj.id && notePressedAction.action === 'close'
            }
        );
    }

    ctx.font = fontForTextStyle(obj);
    ctx.fillStyle = obj.color;
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    const layout = metrics.richLayout || makeRichTextLayout(obj);
    const contentTop = obj.kind === 'note' ? NOTE_HEADER_HEIGHT / baseScale : 0;
    const contentHeight = obj.kind === 'note' ? metrics.height - NOTE_HEADER_HEIGHT / baseScale : metrics.height;
    const blockHeight = layout.textBlockHeight;
    let y = contentTop + metrics.padding;
    if (obj.valign === 'middle') y = contentTop + (contentHeight - blockHeight) / 2;
    if (obj.valign === 'bottom') y = contentTop + contentHeight - blockHeight - metrics.padding;

    layout.lines.forEach(line => {
        let x = metrics.padding;
        const lineAlign = line.align || obj.align || 'center';
        if (lineAlign === 'center') x = (metrics.width - line.width) / 2;
        if (lineAlign === 'right') x = metrics.width - metrics.padding - line.width;

        line.items.forEach(item => {
            if (item.type === 'text') {
                const itemStyle = item.style || {};
                ctx.fillStyle = itemStyle.color || obj.color;
                ctx.font = fontForTextStyle(obj, itemStyle);
                ctx.textBaseline = 'alphabetic';
                ctx.fillText(item.text || ' ', x, y + line.baseline);
                if (itemStyle.underline || obj.underline) {
                    const underlineY = y + line.baseline + Math.max(2, layoutFontSize * 0.08);
                    ctx.save();
                    ctx.strokeStyle = itemStyle.color || obj.color;
                    ctx.lineWidth = Math.max(1, layoutFontSize * 0.06);
                    ctx.beginPath();
                    ctx.moveTo(x, underlineY);
                    ctx.lineTo(x + item.width, underlineY);
                    ctx.stroke();
                    ctx.restore();
                }
                if (itemStyle.strikethrough || obj.strikethrough) {
                    const strikethroughY = y + line.baseline - layoutFontSize * 0.28;
                    ctx.save();
                    ctx.strokeStyle = itemStyle.color || obj.color;
                    ctx.lineWidth = Math.max(1, layoutFontSize * 0.06);
                    ctx.beginPath();
                    ctx.moveTo(x, strikethroughY);
                    ctx.lineTo(x + item.width, strikethroughY);
                    ctx.stroke();
                    ctx.restore();
                }
            } else if (item.render?.ready && item.render.image) {
                ctx.drawImage(item.render.image, x, y + line.baseline - item.baseline, item.width, item.height);
            } else {
                ctx.fillStyle = item.style?.color || obj.color;
                ctx.font = fontForTextStyle(obj, item.style || {});
                ctx.textBaseline = 'alphabetic';
                ctx.fillText(item.render?.fallbackText || item.token?.source || item.token?.math || '', x, y + line.baseline);
            }
            x += item.width;
        });

        y += line.height;
    });
    ctx.restore();
}

function drawNoteButton(x, y, icon, state = {}) {
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const btnSize = NOTE_BUTTON_SIZE / baseScale;
    const width = state.width || btnSize;
    const height = btnSize;
    ctx.save();
    ctx.translate((state.pressed ? 1 : 0) / baseScale, (state.pressed ? 1 : 0) / baseScale);
    ctx.fillStyle = state.active
        ? 'rgba(92, 92, 255, 0.22)'
        : state.hover
            ? 'rgba(255, 255, 255, 0.94)'
            : 'rgba(255, 255, 255, 0.70)';
    ctx.strokeStyle = state.active || state.hover ? '#5c5cff' : 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 1 / baseScale;
    ctx.beginPath();
    ctx.roundRect?.(x, y, width, height, 4 / baseScale);
    if (!ctx.roundRect) ctx.rect(x, y, width, height);
    ctx.fill();
    ctx.stroke();
    if (icon === 'pin') {
        ctx.fillStyle = state.active || state.hover ? '#4f46e5' : '#111111';
        ctx.font = `600 ${12 / baseScale}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Ghim', x + width / 2, y + height / 2 + 0.5 / baseScale);
    } else {
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.8 / baseScale;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const cx = x + width / 2;
        const cy = y + height / 2;
        const offset = 4 / baseScale;
        ctx.beginPath();
        ctx.moveTo(cx - offset, cy - offset);
        ctx.lineTo(cx + offset, cy + offset);
        ctx.moveTo(cx + offset, cy - offset);
        ctx.lineTo(cx - offset, cy + offset);
        ctx.stroke();
    }
    ctx.restore();
}

function getNoteActionAtPoint(point) {
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        const obj = boardObjects[i];
        if (obj.type !== 'text' || obj.kind !== 'note') continue;
        const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
        const metrics = measureTextObject(obj);
        const unrotated = rotatePoint(point, { x: obj.x, y: obj.y }, -(obj.rotation || 0));
        const local = {
            x: (unrotated.x - obj.x) / (obj.scaleX || 1),
            y: (unrotated.y - obj.y) / (obj.scaleY || 1)
        };
        const headerH = NOTE_HEADER_HEIGHT / baseScale;
        if (!pointInRect(local, { x: 0, y: 0, width: metrics.width, height: headerH })) continue;

        const btnSize = NOTE_BUTTON_SIZE / baseScale;
        const btnMargin = NOTE_BUTTON_MARGIN / baseScale;
        const pinW = NOTE_PIN_BUTTON_WIDTH / baseScale;

        const pinRect = {
            x: btnMargin,
            y: (headerH - btnSize) / 2,
            width: pinW,
            height: btnSize
        };
        const closeRect = {
            x: metrics.width - btnMargin - btnSize,
            y: (headerH - btnSize) / 2,
            width: btnSize,
            height: btnSize
        };
        if (pointInRect(local, pinRect)) return { id: obj.id, obj, action: 'pin' };
        if (pointInRect(local, closeRect)) return { id: obj.id, obj, action: 'close' };
    }
    return null;
}

function renderSelectionBounds() {
    const selectedObjects = boardObjects.filter(obj => selectedIds.has(obj.id) && activeEditor?.objectId !== obj.id);
    if (!selectedObjects.length) return;

    const handleS = HANDLE_SIZE / viewport.scale;

    if (selectedObjects.length > 1) {
        selectedObjects.forEach(obj => {
            if (!obj) return;
            const box = getObjectBounds(obj);
            ctx.save();
            ctx.setLineDash([6 / viewport.scale, 4 / viewport.scale]);
            ctx.strokeStyle = 'rgba(92, 92, 255, 0.55)';
            ctx.lineWidth = 1.2 / viewport.scale;
            ctx.strokeRect(box.x - 4 / viewport.scale, box.y - 4 / viewport.scale, box.width + 8 / viewport.scale, box.height + 8 / viewport.scale);
            ctx.restore();
        });
    }

    const frame = getSelectionFrame();
    if (!frame) return;
    const corners = getFrameCorners(frame);
    const topMid = rotatePoint({ x: frame.center.x, y: frame.center.y - frame.height / 2 }, frame.center, frame.rotation || 0);
    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#5c5cff';
    ctx.lineWidth = 1.6 / viewport.scale;
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    corners.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
    ctx.closePath();
    ctx.stroke();
    getSelectionHandles(frame).forEach(handle => {
        ctx.beginPath();
        if (handle.type === 'rotate') {
            ctx.moveTo(topMid.x, topMid.y);
            ctx.lineTo(handle.x, handle.y);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(handle.x, handle.y, handleS / 1.8, 0, Math.PI * 2);
        } else {
            ctx.rect(handle.x - handleS / 2, handle.y - handleS / 2, handleS, handleS);
        }
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#5c5cff';
        ctx.stroke();
    });
    ctx.restore();
}

function getShapeControlRadius() {
    return 9.5 / (viewport.scale || 1);
}

function getShapeEditHandles(obj) {
    if (FIXED_FRAME_3D_SHAPES.has(obj.shape)) {
        return [];
    }

    if (['rectangularPrism', 'parallelepiped', 'triangularPrism', 'truncatedPyramid'].includes(obj.shape)) {
        return (obj.constructionPoints || obj.points || []).slice(0, 4).map((point, index) => ({
            point,
            index,
            role: index === 0 ? 'anchor' : 'dimension',
            label: String(index + 1)
        }));
    }
    if (obj.shape === 'sphere' || obj.shape === 'halfSphere') {
        return (obj.points || []).slice(0, 2).map((point, index) => ({
            point,
            index,
            role: index === 0 ? 'anchor' : 'dimension',
            label: String(index + 1)
        }));
    }
    if (['cylinder', 'truncatedCone'].includes(obj.shape)) {
        return (obj.points || []).slice(0, 3).map((point, index) => ({
            point,
            index,
            role: index === 0 ? 'anchor' : 'dimension',
            label: String(index + 1)
        }));
    }

    if (['midpoint', 'centralSymmetry', 'axialSymmetry'].includes(obj.shape)) {
        const count = obj.shape === 'axialSymmetry' ? 3 : 2;
        return (getConstructionPoints(obj) || []).slice(0, count).map((point, index) => ({
            point,
            index,
            role: 'construction',
            label: String(index + 1)
        }));
    }
    if (obj.shape === 'perpendicularBisector') {
        const anchors = (getConstructionPoints(obj) || []).slice(0, 2).map((point, index) => ({
            point,
            index,
            role: 'construction',
            label: String(index + 1)
        }));
        const endpoints = (obj.points || []).slice(0, 2).map((point, index) => ({
            point,
            index,
            role: 'endpoint',
            label: String(index + 1)
        }));
        return [...anchors, ...endpoints];
    }
    if (obj.shape === 'angleBisector') {
        const anchors = (obj.constructionPoints || []).slice(0, 3).map((point, index) => ({
            point,
            index,
            role: 'construction',
            label: String(index + 1)
        }));
        const endpoint = obj.points?.[1] ? [{
            point: obj.points[1],
            index: 1,
            role: 'endpoint',
            label: '1'
        }] : [];
        return [...anchors, ...endpoint];
    }
    if (obj.shape === 'parabola3') {
        const anchors = (obj.constructionPoints || []).slice(0, 3).map((point, index) => ({
            point: transformParabolaPoint(obj, point),
            index,
            role: 'construction',
            label: String(index + 1)
        }));
        const geom = parabolaGeometry(obj);
        const endpoints = geom ? [
            { point: transformParabolaPoint(obj, parabolaPointAtT(geom, geom.leftT)), index: 0, role: 'endpoint', label: '1' },
            { point: transformParabolaPoint(obj, parabolaPointAtT(geom, geom.rightT)), index: 1, role: 'endpoint', label: '2' }
        ] : [];
        return [...anchors, ...endpoints];
    }
    if (obj.shape === 'circleTangent') {
        return [
            { point: obj.points[0], index: 0, role: 'tangent', label: '1' },
            { point: obj.points[1], index: 1, role: 'endpoint', label: '2' },
            { point: obj.points[2], index: 2, role: 'endpoint', label: '3' }
        ];
    }
    return (obj.points || []).map((point, index) => ({
        point,
        index,
        role: 'point',
        label: String(index + 1)
    }));
}

function renderShapeControlPoints() {
    const selectedShapes = boardObjects.filter(obj => (selectedIds.has(obj.id) || obj.showPoints) && obj.type === 'shape2d' && !obj.fixedByEraser);
    if (!selectedShapes.length) return;
    const radius = getShapeControlRadius();
    ctx.save();
    ctx.setLineDash([]);
    selectedShapes.forEach(obj => {
        // Draw the dashed light-blue preview guide lines if the shape is selected/edited
        if (['midpoint', 'perpendicularBisector'].includes(obj.shape)) {
            const anchors = getConstructionPoints(obj) || [];
            if (anchors[0] && anchors[1]) {
                renderConstructionGuide(anchors[0], anchors[1]);
            }
        } else if (obj.shape === 'angleBisector') {
            const anchors = obj.constructionPoints || [];
            if (anchors[0] && anchors[1] && anchors[2]) {
                renderAngleBisectorGuide(anchors, anchors[2]);
            }
        } else if (obj.shape === 'centralSymmetry') {
            const anchors = getConstructionPoints(obj) || [];
            const source = anchors[0];
            const center = anchors[1];
            if (source && center) {
                const reflected = pointSymmetricThroughCenter(source, center);
                ctx.save();
                ctx.setLineDash([5, 4]);
                ctx.strokeStyle = 'rgba(92, 92, 255, 0.45)';
                ctx.lineWidth = Math.max(1.1, 1.1 / (viewport.scale || 1));
                ctx.beginPath();
                ctx.moveTo(source.x, source.y);
                ctx.lineTo(reflected.x, reflected.y);
                ctx.stroke();
                ctx.restore();
            }
        } else if (obj.shape === 'axialSymmetry') {
            const anchors = getConstructionPoints(obj) || [];
            const source = anchors[0];
            const axisA = anchors[1];
            const axisB = anchors[2];
            if (source && axisA && axisB) {
                const reflected = pointReflectedAcrossLine(source, axisA, axisB);
                ctx.save();
                ctx.setLineDash([5, 4]);
                ctx.strokeStyle = 'rgba(92, 92, 255, 0.54)';
                ctx.lineWidth = Math.max(1.1, 1.1 / (viewport.scale || 1));
                ctx.beginPath();
                ctx.moveTo(axisA.x, axisA.y);
                ctx.lineTo(axisB.x, axisB.y);
                ctx.moveTo(source.x, source.y);
                ctx.lineTo(reflected.x, reflected.y);
                ctx.stroke();
                ctx.restore();
            }
        } else if (obj.shape === 'inscribedCircle') {
            const p = obj.points || [];
            if (p[0] && p[1] && p[2]) {
                ctx.save();
                ctx.setLineDash([7, 5]);
                ctx.lineWidth = Math.max(1.2, 1.2 / (viewport.scale || 1));
                ctx.strokeStyle = 'rgba(92, 92, 255, 0.58)';
                ctx.beginPath();
                ctx.moveTo(p[0].x, p[0].y);
                ctx.lineTo(p[1].x, p[1].y);
                ctx.lineTo(p[2].x, p[2].y);
                ctx.closePath();
                ctx.stroke();
                ctx.restore();
            }
        }

        getShapeEditHandles(obj).forEach(handle => {
            const { point } = handle;
            ctx.beginPath();
            if (handle.role === 'endpoint') {
                ctx.rect(point.x - radius, point.y - radius, radius * 2, radius * 2);
                ctx.fillStyle = '#166534'; // Solid forest green fill
                ctx.fill();
                ctx.strokeStyle = '#14532d';
                ctx.lineWidth = Math.max(1.4, 1.4 / (viewport.scale || 1));
                ctx.stroke();
                // Endpoint green squares do not display any label inside
            } else if (handle.role === 'tangent') {
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = '#ef4444'; // Solid red fill
                ctx.fill();
                ctx.strokeStyle = '#b91c1c';
                ctx.lineWidth = 1.4 / (viewport.scale || 1);
                ctx.stroke();

                ctx.fillStyle = '#ffffff'; // White text label
                ctx.font = `700 ${11 / (viewport.scale || 1)}px Inter, sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(handle.label, point.x, point.y);
            } else {
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff'; // White fill inside circles
                ctx.fill();

                const isSymmetryAxisOrCenter = handle.role === 'construction'
                    && ((obj.shape === 'centralSymmetry' && handle.index === 1) || (obj.shape === 'axialSymmetry' && handle.index > 0));
                
                ctx.strokeStyle = isSymmetryAxisOrCenter ? '#166534' : '#ef4444';
                ctx.lineWidth = 1.4 / (viewport.scale || 1);
                ctx.stroke();

                ctx.fillStyle = isSymmetryAxisOrCenter ? '#14532d' : '#b91c1c';
                ctx.font = `700 ${11 / (viewport.scale || 1)}px Inter, sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(handle.label, point.x, point.y);
            }
        });
    });
    ctx.restore();
}

function hitShapeControlPoint(point) {
    const radius = getShapeControlRadius() * 1.6;
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        const obj = boardObjects[i];
        if (obj.locked || (!selectedIds.has(obj.id) && !obj.showPoints) || obj.type !== 'shape2d' || obj.fixedByEraser) continue;
        const handles = getShapeEditHandles(obj);
        for (let index = handles.length - 1; index >= 0; index--) {
            const handle = handles[index];
            if (Math.hypot(point.x - handle.point.x, point.y - handle.point.y) <= radius) {
                return { obj, index: handle.index, role: handle.role };
            }
        }
    }
    return null;
}

const SHAPE2D_POINT_COUNTS = {
    line: 2,
    arrow: 2,
    rectangle: 2,
    circleCenter: 2,
    freeEllipse: 2,
    triangle: 3,
    isosceles: 3,
    parallelogram: 3,
    circle3: 3,
    inscribedCircle: 3,
    circleTangent: 2,
    parallelLine: 3,
    perpendicularLine: 3,
    ellipse: 3,
    halfEllipse: 3,
    sector: 3,
    angleBisector: 3,
    parabola3: 3,
    axialSymmetry: 3,
    midpoint: 2,
    centralSymmetry: 2,
    perpendicularBisector: 2
};
const SHAPE2D_DRAG_CREATE = new Set(['line', 'arrow', 'rectangle', 'freeEllipse', 'brace', 'midpoint', 'perpendicularBisector']);
const SHAPE2D_CLOSED_MULTI_POINT = new Set(['freePolygon', 'closedCurve']);

function dist(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
}

function clonePoint(point) {
    const res = { x: point.x, y: point.y };
    if (point.w !== undefined) res.w = point.w;
    if (point.rawW !== undefined) res.rawW = point.rawW;
    return res;
}

function midpoint(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function pointSymmetricThroughCenter(point, center) {
    return { x: center.x * 2 - point.x, y: center.y * 2 - point.y };
}

function pointReflectedAcrossLine(point, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 0.0001) return clonePoint(point);
    const t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / lenSq;
    const projection = { x: a.x + dx * t, y: a.y + dy * t };
    return { x: projection.x * 2 - point.x, y: projection.y * 2 - point.y };
}

function normalizeAngle(angle) {
    const full = Math.PI * 2;
    return ((angle % full) + full) % full;
}

function sideOfLine(a, b, p) {
    const value = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
    return value >= 0 ? 1 : -1;
}

function perpendicularUnit(a, b, reference) {
    const length = Math.max(0.0001, dist(a, b));
    const sign = reference ? sideOfLine(a, b, reference) : 1;
    return { x: -(b.y - a.y) / length * sign, y: (b.x - a.x) / length * sign };
}

function projectPointOnLine(a, b, p) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy || 1;
    const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
    return { x: a.x + dx * t, y: a.y + dy * t };
}

function halfEllipseControlPoint(a, b, point, shiftKey = false) {
    const center = midpoint(a, b);
    const rx = Math.max(0.1, dist(a, b) / 2);
    const perp = perpendicularUnit(a, b, point);
    const projected = projectPointOnLine(a, b, point);
    const height = shiftKey ? rx : Math.max(1, dist(point, projected));
    return { x: center.x + perp.x * height, y: center.y + perp.y * height };
}

function getAngleBisectorDirection(vertex, sideA, sideB) {
    if (!vertex || !sideA || !sideB) return null;
    const ax = sideA.x - vertex.x;
    const ay = sideA.y - vertex.y;
    const bx = sideB.x - vertex.x;
    const by = sideB.y - vertex.y;
    const al = Math.hypot(ax, ay);
    const bl = Math.hypot(bx, by);
    if (al < 0.0001 || bl < 0.0001) return null;
    let ux = ax / al + bx / bl;
    let uy = ay / al + by / bl;
    let len = Math.hypot(ux, uy);
    if (len < 0.0001) {
        ux = -ay / al;
        uy = ax / al;
        len = 1;
    }
    return { x: ux / len, y: uy / len };
}

function angleBisectorPoints(vertex, sideA, sideB, length = GRID_SIZE * PERPENDICULAR_BISECTOR_DEFAULT_GRID_CELLS) {
    const direction = getAngleBisectorDirection(vertex, sideA, sideB);
    if (!direction) return [clonePoint(vertex), clonePoint(vertex)];
    return [
        clonePoint(vertex),
        { x: vertex.x + direction.x * length, y: vertex.y + direction.y * length }
    ];
}

function parabolaPointAtT(geom, t) {
    return {
        x: t,
        y: geom.a * t * t + geom.b * t + geom.c
    };
}

function parabolaVertexY(a, b, c) {
    if (Math.abs(a) < 0.000001) return c;
    const x = -b / (2 * a);
    return a * x * x + b * x + c;
}

function getDefaultParabolaTailY(a, anchors) {
    const direction = Math.sign(a || 1);
    const edgeYs = [anchors[0]?.y, anchors[2]?.y].filter(Number.isFinite);
    const edgeY = direction >= 0 ? Math.max(...edgeYs) : Math.min(...edgeYs);
    return edgeY + direction * GRID_SIZE * 3;
}

function parabolaRootsAtY(a, b, c, y) {
    if (Math.abs(a) < 0.000001) return null;
    const discriminant = b * b - 4 * a * (c - y);
    if (discriminant < 0) return null;
    const root = Math.sqrt(Math.max(0, discriminant));
    const x1 = (-b - root) / (2 * a);
    const x2 = (-b + root) / (2 * a);
    return [Math.min(x1, x2), Math.max(x1, x2)];
}

function parabolaGeometry(obj) {
    const anchors = obj.constructionPoints || obj.points || [];
    const [p1, p2, p3] = anchors;
    if (!p1 || !p2 || !p3) return null;
    const x1 = p1.x;
    const x2 = p2.x;
    const x3 = p3.x;
    const d12 = x1 - x2;
    const d13 = x1 - x3;
    const d23 = x2 - x3;
    if (Math.min(Math.abs(d12), Math.abs(d13), Math.abs(d23)) < 0.0001) return null;

    const a = p1.y / (d12 * d13) + p2.y / (-d12 * d23) + p3.y / (d13 * d23);
    const b = -(p1.y * (x2 + x3) / (d12 * d13)
        + p2.y * (x1 + x3) / (-d12 * d23)
        + p3.y * (x1 + x2) / (d13 * d23));
    const c = p1.y * x2 * x3 / (d12 * d13)
        + p2.y * x1 * x3 / (-d12 * d23)
        + p3.y * x1 * x2 / (d13 * d23);
    if (![a, b, c].every(Number.isFinite)) return null;

    const minX = Math.min(x1, x2, x3);
    const maxX = Math.max(x1, x2, x3);
    const defaultTailY = Number.isFinite(obj.parabolaTailY) ? obj.parabolaTailY : getDefaultParabolaTailY(a, anchors);
    const defaultRoots = parabolaRootsAtY(a, b, c, defaultTailY);
    const fallbackLeftT = defaultRoots ? Math.min(minX, defaultRoots[0]) : minX - GRID_SIZE * 2;
    const fallbackRightT = defaultRoots ? Math.max(maxX, defaultRoots[1]) : maxX + GRID_SIZE * 2;
    const leftT = Number.isFinite(obj.parabolaLeftX) ? Math.min(minX, obj.parabolaLeftX) : fallbackLeftT;
    const rightT = Number.isFinite(obj.parabolaRightX) ? Math.max(maxX, obj.parabolaRightX) : fallbackRightT;
    return { a, b, c, defaultTailY, leftT, rightT, minX, maxX, vertexY: parabolaVertexY(a, b, c) };
}

function sampleParabolaPolyline(obj, steps = 96) {
    const geom = parabolaGeometry(obj);
    if (!geom) return [];
    const points = [];
    for (let i = 0; i <= steps; i++) {
        const t = geom.leftT + (geom.rightT - geom.leftT) * i / steps;
        points.push(transformParabolaPoint(obj, parabolaPointAtT(geom, t)));
    }
    return points;
}

function circleFromThreePoints(a, b, c) {
    const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
    if (Math.abs(d) < 0.0001) return null;
    const aSq = a.x * a.x + a.y * a.y;
    const bSq = b.x * b.x + b.y * b.y;
    const cSq = c.x * c.x + c.y * c.y;
    const center = {
        x: (aSq * (b.y - c.y) + bSq * (c.y - a.y) + cSq * (a.y - b.y)) / d,
        y: (aSq * (c.x - b.x) + bSq * (a.x - c.x) + cSq * (b.x - a.x)) / d
    };
    return { center, radius: dist(center, a) };
}

function inscribedCircleFromThreePoints(A, B, C) {
    if (!A || !B || !C) return null;
    const a = dist(B, C);
    const b = dist(A, C);
    const c = dist(A, B);
    const P = a + b + c;
    if (P < 1e-5) return null;
    const center = {
        x: (a * A.x + b * B.x + c * C.x) / P,
        y: (a * A.y + b * B.y + c * C.y) / P
    };
    const area = 0.5 * Math.abs(A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    const radius = area / (P / 2);
    return { center, radius };
}

function constrainedSquareEnd(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const side = Math.max(Math.abs(dx), Math.abs(dy));
    return { x: a.x + Math.sign(dx || 1) * side, y: a.y + Math.sign(dy || 1) * side };
}

function constrainedOrthogonalEnd(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.abs(dx) >= Math.abs(dy)
        ? { x: b.x, y: a.y }
        : { x: a.x, y: b.y };
}

function constrainHorizontalEnd(a, b) {
    return { x: b.x, y: a.y };
}

function perpendicularBisectorEndpoints(a, b, length = GRID_SIZE * PERPENDICULAR_BISECTOR_DEFAULT_GRID_CELLS) {
    const mid = midpoint(a, b);
    const segmentLength = Math.max(0.0001, dist(a, b));
    const ux = -(b.y - a.y) / segmentLength;
    const uy = (b.x - a.x) / segmentLength;
    const half = length / 2;
    return [
        { x: mid.x - ux * half, y: mid.y - uy * half },
        { x: mid.x + ux * half, y: mid.y + uy * half }
    ];
}

function getConstructionPoints(obj) {
    return obj.constructionPoints?.length >= 2 ? obj.constructionPoints : obj.points;
}

function getPerpendicularBisectorAxis(obj) {
    const anchors = getConstructionPoints(obj);
    if (!anchors?.[0] || !anchors?.[1]) return null;
    const mid = midpoint(anchors[0], anchors[1]);
    const length = Math.max(0.0001, dist(anchors[0], anchors[1]));
    return {
        center: mid,
        ux: -(anchors[1].y - anchors[0].y) / length,
        uy: (anchors[1].x - anchors[0].x) / length
    };
}

function recomputeConstructedShape(obj, preferredLength = null) {
    const anchors = obj.shape === 'angleBisector' ? obj.constructionPoints : getConstructionPoints(obj);
    if (!anchors?.[0] || !anchors?.[1]) return;
    obj.constructionPoints = anchors.map(clonePoint);
    if (obj.shape === 'midpoint') {
        obj.points = [midpoint(anchors[0], anchors[1])];
        return;
    }

    if (obj.shape === 'centralSymmetry') {
        obj.points = [pointSymmetricThroughCenter(anchors[0], anchors[1])];
        return;
    }

    if (obj.shape === 'axialSymmetry' && anchors[2]) {
        obj.points = [pointReflectedAcrossLine(anchors[0], anchors[1], anchors[2])];
        return;
    }

    if (obj.shape === 'perpendicularBisector') {
        const length = preferredLength ?? Math.max(0.0001, obj.points?.length >= 2 ? dist(obj.points[0], obj.points[1]) : GRID_SIZE * PERPENDICULAR_BISECTOR_DEFAULT_GRID_CELLS);
        obj.points = perpendicularBisectorEndpoints(anchors[0], anchors[1], length);
    }
    if (obj.shape === 'angleBisector' && anchors[2]) {
        const length = preferredLength ?? Math.max(0.0001, obj.points?.length >= 2 ? dist(obj.points[0], obj.points[1]) : GRID_SIZE * PERPENDICULAR_BISECTOR_DEFAULT_GRID_CELLS);
        obj.points = angleBisectorPoints(anchors[0], anchors[1], anchors[2], length);
    }
    if (obj.shape === 'parabola3' && anchors[2]) {
        obj.points = anchors.slice(0, 3).map(clonePoint);
    }
}

function constrainPerpendicularEndpoint(obj, index, point) {
    const axis = getPerpendicularBisectorAxis(obj);
    if (!axis) return;
    const dx = point.x - axis.center.x;
    const dy = point.y - axis.center.y;
    const signed = dx * axis.ux + dy * axis.uy;
    obj.points[index] = {
        x: axis.center.x + axis.ux * signed,
        y: axis.center.y + axis.uy * signed
    };
}

function constrainAngleBisectorEndpoint(obj, point) {
    const anchors = obj.constructionPoints || [];
    const direction = getAngleBisectorDirection(anchors[0], anchors[1], anchors[2]);
    if (!direction) return;
    const vertex = anchors[0];
    const dx = point.x - vertex.x;
    const dy = point.y - vertex.y;
    const length = Math.max(1, dx * direction.x + dy * direction.y);
    obj.points = [clonePoint(vertex), { x: vertex.x + direction.x * length, y: vertex.y + direction.y * length }];
}

function constrainParabolaEndpoint(obj, index, point) {
    const geom = parabolaGeometry(obj);
    if (!geom) return;
    const local = inverseTransformParabolaPoint(obj, point);
    if (index === 0) obj.parabolaLeftX = Math.min(geom.minX, local.x);
    else obj.parabolaRightX = Math.max(geom.maxX, local.x);
}

function getSectorSweepState(center, radiusPoint, anglePoint, previous = null) {
    if (!center || !radiusPoint || !anglePoint) return null;
    const start = Math.atan2(radiusPoint.y - center.y, radiusPoint.x - center.x);
    const current = Math.atan2(anglePoint.y - center.y, anglePoint.x - center.x);
    if (!previous) {
        const signed = Math.atan2(Math.sin(current - start), Math.cos(current - start));
        return {
            start,
            lastAngle: current,
            rawSweep: signed,
            sweep: Math.min(Math.PI * 2, Math.abs(signed)),
            direction: signed >= 0 ? 1 : -1
        };
    }
    const delta = Math.atan2(Math.sin(current - previous.lastAngle), Math.cos(current - previous.lastAngle));
    const rawSweep = previous.rawSweep + delta;
    return {
        start,
        lastAngle: current,
        rawSweep,
        sweep: Math.min(Math.PI * 2, Math.abs(rawSweep)),
        direction: rawSweep >= 0 ? 1 : -1
    };
}

function angleWithinDirectedSweep(angle, start, sweep, direction) {
    if (sweep >= Math.PI * 2 - 0.0001) return true;
    const delta = direction >= 0
        ? normalizeAngle(angle - start)
        : normalizeAngle(start - angle);
    return delta <= sweep + 0.0001;
}

function getShapePoints(shape, points, shiftKey = false) {
    const p = points.map(clonePoint);
    if (shape === 'midpoint') return p.length >= 2 ? [midpoint(p[0], p[1])] : p;
    if (shape === 'centralSymmetry') return p.length >= 2 ? [pointSymmetricThroughCenter(p[0], p[1])] : p;
    if (shape === 'axialSymmetry') return p.length >= 3 ? [pointReflectedAcrossLine(p[0], p[1], p[2])] : p;
    if (p.length < 2) return p;
    if (shape === 'perpendicularBisector') return perpendicularBisectorEndpoints(p[0], p[1]);
    if (shape === 'angleBisector') return p.length >= 3 ? angleBisectorPoints(p[0], p[1], p[2]) : p;
    if (shape === 'parabola3') return p;
    if (shape === 'arrow' && shiftKey) p[1] = constrainedOrthogonalEnd(p[0], p[1]);
    if (shape === 'line' && shiftKey) p[1] = constrainedOrthogonalEnd(p[0], p[1]);
    if (shape === 'rectangle' && shiftKey) p[1] = constrainedSquareEnd(p[0], p[1]);
    if (shape === 'freeEllipse' && shiftKey) p[1] = constrainedSquareEnd(p[0], p[1]);
    if (shape === 'halfEllipse' && p.length >= 3) {
        p[2] = halfEllipseControlPoint(p[0], p[1], p[2], shiftKey);
    }
    if (shape === 'isosceles' && p.length >= 3) {
        const mid = midpoint(p[0], p[1]);
        const perp = perpendicularUnit(p[0], p[1], p[2]);
        const projected = projectPointOnLine(p[0], p[1], p[2]);
        const height = shiftKey
            ? dist(p[0], p[1]) * Math.sqrt(3) / 2
            : Math.max(1, dist(p[2], projected));
        p[2] = { x: mid.x + perp.x * height, y: mid.y + perp.y * height };
    }
    if (shape === 'equilateral' && p.length >= 3) {
        const mid = midpoint(p[0], p[1]);
        const perp = perpendicularUnit(p[0], p[1], p[2]);
        const height = dist(p[0], p[1]) * Math.sqrt(3) / 2;
        p[2] = { x: mid.x + perp.x * height, y: mid.y + perp.y * height };
    }
    if (shape === 'parallelogram' && shiftKey && p.length >= 3) {
        const length = dist(p[0], p[1]);
        const vx = p[2].x - p[1].x;
        const vy = p[2].y - p[1].y;
        const current = Math.hypot(vx, vy) || 1;
        p[2] = { x: p[1].x + vx / current * length, y: p[1].y + vy / current * length };
    }
    return p;
}

function unitVector(a, b) {
    const length = Math.max(0.0001, dist(a, b));
    return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
}

function projectPointOnRay(origin, direction, point, minLength = 1) {
    const t = Math.max(minLength, (point.x - origin.x) * direction.x + (point.y - origin.y) * direction.y);
    return { x: origin.x + direction.x * t, y: origin.y + direction.y * t };
}

function rectangularPrismVertices(obj) {
    const anchors = obj.constructionPoints || obj.points || [];
    const [a, b, c, d] = anchors;
    if (!a || !b || !c || !d) return null;
    const depth = { x: c.x - b.x, y: c.y - b.y };
    const height = { x: d.x - c.x, y: d.y - c.y };
    const e = { x: a.x + depth.x, y: a.y + depth.y };
    const a2 = { x: a.x + height.x, y: a.y + height.y };
    const b2 = { x: b.x + height.x, y: b.y + height.y };
    const e2 = { x: e.x + height.x, y: e.y + height.y };
    return { a, b, c, d, e, a2, b2, e2 };
}

function makeRectangularPrismObject(start, end, extra = {}) {
    const shape = extra.shape || activeShape3d || 'rectangularPrism';
    const dx = end.x - start.x;
    const sign = dx >= 0 ? 1 : -1;
    const length = extra.isPreview ? Math.abs(dx) : Math.max(GRID_SIZE * 2, Math.abs(dx));
    const height = extra.isPreview ? Math.abs(end.y - start.y) : Math.max(GRID_SIZE * 3, Math.abs(end.y - start.y));
    const a = clonePoint(start);
    const b = { x: start.x + sign * length, y: start.y };
    const depthScale = extra.isPreview ? Math.min(1, length / (GRID_SIZE * 2)) : 1;
    const c = { x: b.x + sign * GRID_SIZE * 2 * depthScale, y: b.y - GRID_SIZE * 1.5 * depthScale };
    const d = { x: c.x, y: c.y - height };
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape,
        points: [a, b, c, d],
        constructionPoints: [a, b, c, d].map(clonePoint),
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}

function triangularPrismVertices(obj) {
    const anchors = obj.constructionPoints || obj.points || [];
    const [a, b, c, d] = anchors;
    if (!a || !b || !c || !d) return null;
    const V_height = { x: d.x - b.x, y: d.y - b.y };
    const a_top = { x: a.x + V_height.x, y: a.y + V_height.y };
    const b_top = d;
    const c_top = { x: c.x + V_height.x, y: c.y + V_height.y };
    return { a, b, c, d, a_top, b_top, c_top };
}

function truncatedPyramidVertices(obj) {
    const box = fixedFrame3dBox(obj);
    if (!box) return null;
    const center = { x: box.cx, y: box.cy };
    const rot = obj.rotation || 0;
    const depthX = box.width * 0.24;
    const depthY = -box.height * 0.16;
    const topInsetX = box.width * 0.24;
    const topLift = box.height * 0.56;
    
    let a_unrot, b_unrot, c_unrot, D_unrot;
    let a_top_unrot, b_top_unrot, c_top_unrot, d_top_unrot;
    
    if (box.flipY) {
        a_unrot = { x: box.left, y: box.top - depthY };
        b_unrot = { x: box.right - depthX, y: box.top - depthY };
        c_unrot = { x: box.right, y: box.top };
        D_unrot = { x: box.left + depthX, y: box.top };
        
        a_top_unrot = { x: box.left + topInsetX, y: box.top + topLift };
        b_top_unrot = { x: box.right - topInsetX, y: box.top + topLift };
        c_top_unrot = { x: box.right - topInsetX + depthX * 0.5, y: box.top + topLift + depthY * 0.55 };
        d_top_unrot = { x: box.left + topInsetX + depthX * 0.5, y: box.top + topLift + depthY * 0.55 };
    } else {
        a_unrot = { x: box.left, y: box.bottom };
        b_unrot = { x: box.right - depthX, y: box.bottom };
        c_unrot = { x: box.right, y: box.bottom + depthY };
        D_unrot = { x: box.left + depthX, y: box.bottom + depthY };
        
        a_top_unrot = { x: box.left + topInsetX, y: box.bottom - topLift };
        b_top_unrot = { x: box.right - topInsetX, y: box.bottom - topLift };
        c_top_unrot = { x: box.right - topInsetX + depthX * 0.5, y: box.bottom - topLift + depthY * 0.55 };
        d_top_unrot = { x: box.left + topInsetX + depthX * 0.5, y: box.bottom - topLift + depthY * 0.55 };
    }
    
    if (box.flipX) {
        a_unrot.x = 2 * box.cx - a_unrot.x;
        b_unrot.x = 2 * box.cx - b_unrot.x;
        c_unrot.x = 2 * box.cx - c_unrot.x;
        D_unrot.x = 2 * box.cx - D_unrot.x;
        a_top_unrot.x = 2 * box.cx - a_top_unrot.x;
        b_top_unrot.x = 2 * box.cx - b_top_unrot.x;
        c_top_unrot.x = 2 * box.cx - c_top_unrot.x;
        d_top_unrot.x = 2 * box.cx - d_top_unrot.x;
    }
    
    return {
        a: rotatePoint(a_unrot, center, rot),
        b: rotatePoint(b_unrot, center, rot),
        c: rotatePoint(c_unrot, center, rot),
        D: rotatePoint(D_unrot, center, rot),
        a_top: rotatePoint(a_top_unrot, center, rot),
        b_top: rotatePoint(b_top_unrot, center, rot),
        c_top: rotatePoint(c_top_unrot, center, rot),
        d_top: rotatePoint(d_top_unrot, center, rot)
    };
}

function fixedFrame3dBox(obj) {
    const p = obj.points || [];
    if (p.length < 2) return null;
    const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
    const rot = obj.rotation || 0;
    const p0_unrot = rotatePoint(p[0], center, -rot);
    const p1_unrot = rotatePoint(p[1], center, -rot);
    const left = Math.min(p0_unrot.x, p1_unrot.x);
    const right = Math.max(p0_unrot.x, p1_unrot.x);
    const top = Math.min(p0_unrot.y, p1_unrot.y);
    const bottom = Math.max(p0_unrot.y, p1_unrot.y);
    const width = Math.max(1, right - left);
    const height = Math.max(1, bottom - top);
    const flipX = !!obj.flippedX;
    const flipY = !!obj.flippedY;
    return { left, right, top, bottom, width, height, cx: center.x, cy: center.y, flipX, flipY };
}

function makeFixedFrame3dObject(shape, start, end, extra = {}) {
    const box = rectFromPoints(start, end);
    const minSize = GRID_SIZE * 1.5;
    const fallbackEnd = {
        x: start.x + (end.x >= start.x ? minSize : -minSize),
        y: start.y + (end.y >= start.y ? minSize : -minSize)
    };
    const finalEnd = box.width >= 1 && box.height >= 1 ? end : fallbackEnd;
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape,
        points: [clonePoint(start), clonePoint(finalEnd)],
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}

function makeTriangularPrismObject(start, end, extra = {}) {
    const shape = 'triangularPrism';
    const dx = end.x - start.x;
    const sign = dx >= 0 ? 1 : -1;
    const length = extra.isPreview ? Math.abs(dx) : Math.max(GRID_SIZE * 2, Math.abs(dx));
    const height = extra.isPreview ? Math.abs(end.y - start.y) : Math.max(GRID_SIZE * 3, Math.abs(end.y - start.y));
    // Base always at the visually lowest point (max y), top face always above it
    const lowerY = Math.max(start.y, end.y);
    const a = { x: start.x, y: lowerY };
    const b = { x: start.x + sign * length, y: lowerY };
    const depthScale = extra.isPreview ? Math.min(1, length / (GRID_SIZE * 2)) : 1;
    const c = { x: (a.x + b.x) / 2 + sign * GRID_SIZE * 0.5 * depthScale, y: lowerY + GRID_SIZE * 1.5 * depthScale };
    const d = { x: b.x, y: lowerY - height };
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape,
        points: [a, b, c, d],
        constructionPoints: [a, b, c, d].map(clonePoint),
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}

function makeSphereObject(start, end, extra = {}) {
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape: 'sphere',
        points: [clonePoint(start), clonePoint(end)],
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}
function makeHalfSphereObject(start, end, extra = {}) {
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape: 'halfSphere',
        points: [clonePoint(start), clonePoint(end)],
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}
function makeCylinderObject(start, end, extra = {}) {
    return makeFixedFrame3dObject('cylinder', start, end, extra);
}

function makeTruncatedPyramidObject(start, end, extra = {}) {
    return makeFixedFrame3dObject('truncatedPyramid', start, end, extra);
}

function makeTruncatedConeObject(start, end, extra = {}) {
    return makeFixedFrame3dObject('truncatedCone', start, end, extra);
}

function constrainTriangularPrismHandle(obj, index, point) {
    const anchors = obj.constructionPoints || obj.points;
    if (!anchors?.[0] || !anchors?.[1] || !anchors?.[2] || !anchors?.[3]) return;
    if (index === 0) {
        anchors[0] = clonePoint(point);
    } else if (index === 1) {
        const oldB = anchors[1];
        const oldD = anchors[3];
        const V_height = { x: oldD.x - oldB.x, y: oldD.y - oldB.y };
        anchors[1] = clonePoint(point);
        anchors[3] = { x: point.x + V_height.x, y: point.y + V_height.y };
    } else if (index === 2) {
        anchors[2] = clonePoint(point);
    } else if (index === 3) {
        anchors[3] = clonePoint(point);
    }
    obj.constructionPoints = anchors.map(clonePoint);
    obj.points = obj.constructionPoints.map(clonePoint);
}

function constrainSphereHandle(obj, index, point) {
    const p = obj.points;
    if (!p?.[0] || !p?.[1]) return;
    if (index === 0) {
        const dx = point.x - p[0].x;
        const dy = point.y - p[0].y;
        p[0] = clonePoint(point);
        p[1] = { x: p[1].x + dx, y: p[1].y + dy };
    } else if (index === 1) {
        p[1] = clonePoint(point);
    }
    obj.points = p.map(clonePoint);
}

function constrainRectangularPrismHandle(obj, index, point, shiftKey = false) {
    const anchors = obj.constructionPoints || obj.points;
    if (!anchors?.[0] || !anchors?.[1] || !anchors?.[2] || !anchors?.[3]) return;
    if (index === 0) {
        anchors[0] = clonePoint(point);
    } else if (index === 1) {
        if (shiftKey) {
            anchors[1] = { x: point.x, y: anchors[0].y };
        } else {
            anchors[1] = clonePoint(point);
        }
    } else if (index === 2) {
        if (shiftKey) {
            const oldC = anchors[2];
            const oldD = anchors[3];
            const dx = point.x - oldC.x;
            const dy = point.y - oldC.y;
            anchors[2] = clonePoint(point);
            anchors[3] = { x: oldD.x + dx, y: oldD.y + dy };
        } else {
            anchors[2] = clonePoint(point);
        }
    } else if (index === 3) {
        if (shiftKey) {
            anchors[3] = { x: anchors[2].x, y: point.y };
        } else {
            anchors[3] = clonePoint(point);
        }
    }
    obj.constructionPoints = anchors.map(clonePoint);
    obj.points = obj.constructionPoints.map(clonePoint);
}

function coneGeometry(obj) {
    const box = fixedFrame3dBox(obj);
    if (!box) return null;
    const center = { x: box.cx, y: box.cy };
    const rot = obj.rotation || 0;
    
    const rx = box.width / 2;
    const ry = Math.max(1, Math.min(box.height * 0.18, rx * 0.28));
    const xc_unrot = box.cx;
    const yc_unrot = box.flipY ? box.top + ry : box.bottom - ry;
    
    const apex_unrot = { x: box.cx, y: box.flipY ? box.bottom : box.top };
    const tangentL_unrot = { x: box.left, y: yc_unrot };
    const tangentR_unrot = { x: box.right, y: yc_unrot };
    
    const baseCenter = rotatePoint({ x: xc_unrot, y: yc_unrot }, center, rot);
    const apex = rotatePoint(apex_unrot, center, rot);
    const tangentL = rotatePoint(tangentL_unrot, center, rot);
    const tangentR = rotatePoint(tangentR_unrot, center, rot);
    
    return {
        xc: baseCenter.x,
        yc: baseCenter.y,
        xc_unrot,
        yc_unrot,
        center,
        rx,
        ry,
        h: yc_unrot - apex_unrot.y,
        apex,
        tangentL,
        tangentR,
        rotation: rot
    };
}

function cylinderGeometry(obj) {
    const box = fixedFrame3dBox(obj);
    if (!box) return null;
    const center = { x: box.cx, y: box.cy };
    const rot = obj.rotation || 0;
    const rx = box.width / 2;
    const ry = Math.max(1, Math.min(box.height * 0.16, rx * 0.28));
    
    const topY = box.flipY ? box.bottom - ry : box.top + ry;
    const bottomY = box.flipY ? box.top + ry : box.bottom - ry;
    
    const topCenter_unrot = { x: box.cx, y: topY };
    const bottomCenter_unrot = { x: box.cx, y: bottomY };
    
    const topCenter = rotatePoint(topCenter_unrot, center, rot);
    const bottomCenter = rotatePoint(bottomCenter_unrot, center, rot);
    
    return {
        center,
        rx,
        ry,
        topCenter,
        bottomCenter,
        rotation: rot
    };
}

function truncatedConeGeometry(obj) {
    const box = fixedFrame3dBox(obj);
    if (!box) return null;
    const center = { x: box.cx, y: box.cy };
    const rot = obj.rotation || 0;
    
    const rx_large = box.width / 2;
    const rx_small = rx_large * 0.58;
    const ry_small = Math.max(1, Math.min(box.height * 0.11, rx_small * 0.24));
    const ry_large = Math.max(1, Math.min(box.height * 0.13, rx_large * 0.2));
    
    const rx_top = box.flipY ? rx_large : rx_small;
    const ry_top = box.flipY ? ry_large : ry_small;
    const rx_bot = box.flipY ? rx_small : rx_large;
    const ry_bot = box.flipY ? ry_small : ry_large;
    
    const topCenter_unrot = { x: box.cx, y: box.top + ry_top };
    const bottomCenter_unrot = { x: box.cx, y: box.bottom - ry_bot };
    
    const topCenter = rotatePoint(topCenter_unrot, center, rot);
    const bottomCenter = rotatePoint(bottomCenter_unrot, center, rot);
    
    return {
        center,
        rx_bot,
        rx_top,
        ry_top,
        ry_bot,
        topCenter,
        bottomCenter,
        rotation: rot
    };
}

function makeConeObject(start, end, extra = {}) {
    return makeFixedFrame3dObject('cone', start, end, extra);
}


function makeShapeObject(shape, rawPoints, shiftKey = false, extra = {}) {
    if (SHAPE2D_CLOSED_MULTI_POINT.has(shape)) {
        return makeClosedMultiPointShapeObject(shape, rawPoints, extra);
    }
    if (shape === 'interpolationCurve') {
        return makeInterpolationCurveObject(rawPoints, extra);
    }
    if (shape === 'parabola3' && rawPoints.length >= 3) {
        const xs = rawPoints.slice(0, 3).map(point => point.x);
        const hasDuplicateX = xs.some((x, index) => xs.slice(index + 1).some(nextX => Math.abs(x - nextX) < 0.0001));
        if (hasDuplicateX) return null;
    }
    const constructionPointCount = ['angleBisector', 'parabola3', 'axialSymmetry'].includes(shape) ? 3 : ['midpoint', 'centralSymmetry', 'perpendicularBisector'].includes(shape) ? 2 : 0;
    const constructionPoints = constructionPointCount && rawPoints.length >= constructionPointCount
        ? rawPoints.slice(0, constructionPointCount).map(clonePoint)
        : undefined;
    const parabolaXs = shape === 'parabola3' ? rawPoints.slice(0, 3).map(point => point.x) : null;
    const parabolaMinX = parabolaXs ? Math.min(...parabolaXs) : null;
    const parabolaMaxX = parabolaXs ? Math.max(...parabolaXs) : null;
    const parabolaPreview = shape === 'parabola3'
        ? parabolaGeometry({ points: rawPoints.slice(0, 3), constructionPoints: rawPoints.slice(0, 3) })
        : null;
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape,
        points: getShapePoints(shape, rawPoints, shiftKey),
        ...(constructionPoints ? { constructionPoints } : {}),
        ...(shape === 'parabola3' ? {
            parabolaLeftX: parabolaPreview?.leftT ?? (parabolaMinX - GRID_SIZE * 2),
            parabolaRightX: parabolaPreview?.rightT ?? (parabolaMaxX + GRID_SIZE * 2),
            parabolaTransform: identityMatrix()
        } : {}),
        shiftMode: !!shiftKey,
        ...getShapeConfig(),
        ...extra
    };
}

function makeClosedMultiPointShapeObject(shape, rawPoints, extra = {}) {
    const points = (rawPoints || []).map(clonePoint);
    if (points.length < (extra.isPreview ? 2 : 3)) return null;
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape,
        points,
        shiftMode: false,
        ...getShapeConfig(),
        ...extra
    };
}

function catmullRomPoint(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return {
        x: 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
    };
}

function sampleClosedCurvePolyline(obj, segmentSteps = 18) {
    const p = obj.points || [];
    if (p.length < 3) return p;
    const points = [];
    for (let i = 0; i < p.length; i++) {
        const p0 = p[(i - 1 + p.length) % p.length];
        const p1 = p[i];
        const p2 = p[(i + 1) % p.length];
        const p3 = p[(i + 2) % p.length];
        for (let step = 0; step < segmentSteps; step++) {
            points.push(catmullRomPoint(p0, p1, p2, p3, step / segmentSteps));
        }
    }
    points.push(points[0]);
    return points;
}

function hasUniqueInterpolationX(points, epsilon = 0.5) {
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            if (Math.abs(points[i].x - points[j].x) < epsilon) return false;
        }
    }
    return true;
}

function makeInterpolationCurveObject(rawPoints, extra = {}) {
    const points = (rawPoints || []).map(clonePoint);
    if (points.length < 2 || !hasUniqueInterpolationX(points)) return null;
    return {
        id: extra.id ?? nextObjectId++,
        type: 'shape2d',
        shape: 'interpolationCurve',
        points,
        shiftMode: false,
        ...getShapeConfig(),
        fill: false,
        fillStyle: 'solid',
        ...extra
    };
}

function interpolationYAt(points, x) {
    let y = 0;
    for (let i = 0; i < points.length; i++) {
        let basis = 1;
        for (let j = 0; j < points.length; j++) {
            if (i === j) continue;
            const denominator = points[i].x - points[j].x;
            if (Math.abs(denominator) < 0.0001) return null;
            basis *= (x - points[j].x) / denominator;
        }
        y += points[i].y * basis;
    }
    return Number.isFinite(y) ? y : null;
}

function sampleInterpolationCurvePolyline(obj, steps = 160) {
    const p = obj.points || [];
    if (p.length < 2) return p;
    const rot = obj.rotation || 0;
    
    // Calculate the center of the points to use as rotation pivot
    const center = {
        x: p.reduce((sum, pt) => sum + pt.x, 0) / p.length,
        y: p.reduce((sum, pt) => sum + pt.y, 0) / p.length
    };
    
    // Unrotate points to perform stable interpolation in the original coordinate space
    const unrotPoints = p.map(pt => rotatePoint(pt, center, -rot));
    unrotPoints.sort((a, b) => a.x - b.x);
    
    if (!hasUniqueInterpolationX(unrotPoints, 0.0001)) {
        // If unrotated points still don't have unique X, fall back to current points sorted
        const sortedPoints = [...p].sort((a, b) => a.x - b.x);
        return sortedPoints;
    }
    
    const minX = unrotPoints[0].x;
    const maxX = unrotPoints[unrotPoints.length - 1].x;
    const width = Math.max(0.0001, maxX - minX);
    const sampleCount = Math.max(12, Math.min(360, steps + unrotPoints.length * 12));
    const sampled = [];
    
    for (let i = 0; i <= sampleCount; i++) {
        const x = minX + width * i / sampleCount;
        const y = interpolationYAt(unrotPoints, x);
        if (y == null) continue;
        sampled.push({ x, y });
    }
    
    // Rotate the sampled points back to the rotated space
    return sampled.map(pt => rotatePoint(pt, center, rot));
}

function getShapePreviewObject(state) {
    if (!state?.points?.length || !state.current) return null;
    if (state.shape === 'parallelLine' || state.shape === 'perpendicularLine') {
        const p1 = state.points[0];
        const current = state.current;
        if (p1 && current) {
            let refVector = null;
            let refLen = 200;
            if (state.refLine) {
                const rp = state.refLine.points || [];
                if (rp.length >= 2) {
                    refVector = { x: rp[1].x - rp[0].x, y: rp[1].y - rp[0].y };
                    refLen = dist(rp[0], rp[1]);
                }
            } else if (state.points.length === 2) {
                const p2 = state.points[1];
                refVector = { x: p2.x - p1.x, y: p2.y - p1.y };
                refLen = dist(p1, p2);
            }
            if (refVector) {
                const len = Math.max(0.0001, Math.hypot(refVector.x, refVector.y));
                let ux = refVector.x / len;
                let uy = refVector.y / len;
                if (state.shape === 'perpendicularLine') {
                    const tx = -uy;
                    const ty = ux;
                    ux = tx;
                    uy = ty;
                }
                const A = { x: current.x - ux * refLen / 2, y: current.y - uy * refLen / 2 };
                const B = { x: current.x + ux * refLen / 2, y: current.y + uy * refLen / 2 };
                return makeShapeObject('line', [A, B], false, { id: -1, isPreview: true });
            } else {
                return makeShapeObject('line', [clonePoint(p1), clonePoint(current)], false, { id: -1, isPreview: true });
            }
        }
    }
    if (state.shape === 'circleTangent') {
        if (state.mode === 'circle-first') {
            let circle = null;
            if (state.circleId) {
                const circleObj = getObjectById(state.circleId);
                if (circleObj) {
                    circle = getCircleGeometry(circleObj);
                }
            }
            if (!circle && state.circleCenter) {
                circle = { center: state.circleCenter, radius: state.circleRadius };
            }
            
            if (circle && state.current) {
                const theta = Math.atan2(state.current.y - circle.center.y, state.current.x - circle.center.x);
                const T = {
                    x: circle.center.x + circle.radius * Math.cos(theta),
                    y: circle.center.y + circle.radius * Math.sin(theta)
                };
                const ux = -Math.sin(theta);
                const uy = Math.cos(theta);
                const A = { x: T.x - ux * 100, y: T.y - uy * 100 };
                const B = { x: T.x + ux * 100, y: T.y + uy * 100 };
                
                return makeShapeObject('line', [A, B], false, { id: -1, isPreview: true });
            }
        } else {
            const p1 = state.points[0];
            if (p1 && state.current) {
                let endPoint = state.current;
                if (hoveredCircle) {
                    const circle = getCircleGeometry(hoveredCircle);
                    if (circle) {
                        const d = dist(p1, circle.center);
                        if (d >= circle.radius - 0.0001) {
                            const theta = Math.atan2(p1.y - circle.center.y, p1.x - circle.center.x);
                            const alpha = Math.acos(Math.min(1, circle.radius / d));
                            const t1 = {
                                x: circle.center.x + circle.radius * Math.cos(theta + alpha),
                                y: circle.center.y + circle.radius * Math.sin(theta + alpha)
                            };
                            const t2 = {
                                x: circle.center.x + circle.radius * Math.cos(theta - alpha),
                                y: circle.center.y + circle.radius * Math.sin(theta - alpha)
                            };
                            endPoint = dist(state.current, t1) < dist(state.current, t2) ? t1 : t2;
                        }
                    }
                }
                return makeShapeObject('line', [clonePoint(p1), clonePoint(endPoint)], false, { id: -1, isPreview: true });
            }
        }
    }
    if (SHAPE2D_CLOSED_MULTI_POINT.has(state.shape)) {
        const rawPoints = [...state.points];
        if (dist(state.current, rawPoints[rawPoints.length - 1]) >= 1) rawPoints.push(state.current);
        const cfg = getShapeConfig();
        const previewFill = rawPoints.length >= 3 && cfg.fill;
        return rawPoints.length >= 2
            ? makeClosedMultiPointShapeObject(state.shape, rawPoints, {
                id: -1,
                isPreview: true,
                fill: previewFill,
                fillColor: cfg.fillColor,
                fillStyle: cfg.fillStyle,
                fillAlpha: cfg.fillAlpha,
                fillRotation: cfg.fillRotation
            })
            : null;
    }
    if (state.shape === 'interpolationCurve') {
        const rawPoints = [...state.points, state.current]
            .filter((point, index, points) => index < points.length - 1 || dist(point, points[index - 1]) >= 1);
        return rawPoints.length >= 2 ? makeInterpolationCurveObject(rawPoints, { id: -1, isPreview: true }) : null;
    }
    const rawPoints = [...state.points, state.current].slice(0, SHAPE2D_POINT_COUNTS[state.shape] || 2);
    if (rawPoints.length < 2) return null;
    const previewShape = rawPoints.length < (SHAPE2D_POINT_COUNTS[state.shape] || 2) && !['line', 'arrow', 'rectangle', 'circleCenter', 'circle3', 'inscribedCircle', 'freeEllipse'].includes(state.shape)
        ? 'line'
        : state.shape;
    const extra = { id: -1, isPreview: true };
    if (previewShape === 'sector' && state.sectorSweepState) {
        extra.sectorSweep = state.sectorSweepState.sweep;
        extra.sectorDirection = state.sectorSweepState.direction;
    }
    return makeShapeObject(previewShape, rawPoints, !!state.shiftKey, extra);
}

function applyShapeStrokeStyle(obj) {
    ctx.globalAlpha = obj.alpha ?? 1;
    ctx.globalCompositeOperation = obj.composite || 'source-over';
    ctx.strokeStyle = obj.color || '#111111';
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    ctx.lineWidth = (obj.size || 2) / baseScale;
    ctx.lineCap = obj.lineCap || 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(renderingBucketFillSource ? [] : (obj.dash || []));
    ctx.fillStyle = rgbaFromColor(obj.fillColor || '#ffffff', obj.fillAlpha ?? 0.5);
}

function getShapeFillPaint(obj) {
    const color = obj.fillColor || '#ffffff';
    const alpha = obj.fillAlpha ?? 0.5;
    const style = obj.fillStyle || 'solid';
    const rotation = obj.fillRotation || 0;
    if (style === 'solid') return rgbaFromColor(color, alpha);

    if (style === 'gradient') {
        const bounds = getShapeBounds(obj) || boundsFromPoints(obj.points || []);
        if (!bounds) return rgbaFromColor(color, alpha);
        const cx = bounds.x + bounds.width / 2;
        const cy = bounds.y + bounds.height / 2;
        const length = Math.hypot(bounds.width, bounds.height) / 2 || 1;
        const angle = rotation * Math.PI / 180;
        const gradient = ctx.createLinearGradient(
            cx - Math.cos(angle) * length,
            cy - Math.sin(angle) * length,
            cx + Math.cos(angle) * length,
            cy + Math.sin(angle) * length
        );
        gradient.addColorStop(0, rgbaFromColor(color, Math.min(1, alpha * 0.22)));
        gradient.addColorStop(1, rgbaFromColor(color, alpha));
        return gradient;
    }

    return makeCanvasFillPattern(ctx, style, color, alpha, rotation) || rgbaFromColor(color, alpha);
}

function applyShapeFillStyle(obj) {
    if (obj.fill) ctx.fillStyle = getShapeFillPaint(obj);
}

function drawArrowHead(a, b, size = 12) {
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - size * Math.cos(angle - Math.PI / 6), b.y - size * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - size * Math.cos(angle + Math.PI / 6), b.y - size * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
}

function cubicPoint(a, c1, c2, b, t) {
    const mt = 1 - t;
    return {
        x: mt ** 3 * a.x + 3 * mt ** 2 * t * c1.x + 3 * mt * t ** 2 * c2.x + t ** 3 * b.x,
        y: mt ** 3 * a.y + 3 * mt ** 2 * t * c1.y + 3 * mt * t ** 2 * c2.y + t ** 3 * b.y
    };
}

function braceSegments(obj) {
    const [a, b] = obj.points || [];
    if (!a || !b) return [];
    const length = Math.max(0.0001, dist(a, b));
    const ux = (b.x - a.x) / length;
    const uy = (b.y - a.y) / length;
    const nx = -uy;
    const ny = ux;
    const depth = 13;
    const hook = 4;
    const cusp = 18;
    const at = (t, offset = 0) => ({
        x: a.x + ux * length * t + nx * offset,
        y: a.y + uy * length * t + ny * offset
    });
    return [
        [at(0, -depth), at(0, -depth * 0.2), at(0.008, 0), at(0.045, 0)],
        [at(0.045, 0), at(0.16, -hook * 0.08), at(0.36, -hook * 0.08), at(0.468, 0)],
        [at(0.468, 0), at(0.49, 0), at(0.492, cusp), at(0.5, cusp)],
        [at(0.5, cusp), at(0.508, cusp), at(0.51, 0), at(0.532, 0)],
        [at(0.532, 0), at(0.64, -hook * 0.08), at(0.84, -hook * 0.08), at(0.955, 0)],
        [at(0.955, 0), at(0.992, 0), at(1, -depth * 0.2), at(1, -depth)]
    ];
}

function sampleBracePolyline(obj, steps = 72) {
    const points = [];
    const segments = braceSegments(obj);
    const segmentSteps = Math.max(4, Math.ceil(steps / Math.max(1, segments.length)));
    segments.forEach((segment, segmentIndex) => {
        for (let i = 0; i <= segmentSteps; i++) {
            if (segmentIndex > 0 && i === 0) continue;
            points.push(cubicPoint(segment[0], segment[1], segment[2], segment[3], i / segmentSteps));
        }
    });
    return points;
}

function shapePolygonPoints(obj) {
    const p = obj.points || [];
    if (obj.shape === 'freePolygon' && p.length >= 3) return p.slice();
    if (obj.shape === 'rectangle' && p.length >= 2) {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const corners = [
            { x: p0_unrot.x, y: p0_unrot.y },
            { x: p1_unrot.x, y: p0_unrot.y },
            { x: p1_unrot.x, y: p1_unrot.y },
            { x: p0_unrot.x, y: p1_unrot.y }
        ];
        return corners.map(pt => rotatePoint(pt, center, rot));
    }
    if (['triangle', 'isosceles', 'equilateral'].includes(obj.shape) && p.length >= 3) return p.slice(0, 3);
    if (obj.shape === 'parallelogram' && p.length >= 3) return [p[0], p[1], p[2], { x: p[0].x + p[2].x - p[1].x, y: p[0].y + p[2].y - p[1].y }];
    return [];
}

function shapeBoundaryPolylines(obj) {
    const p = obj.points || [];
    if (obj.shape === 'cone') {
        const geom = coneGeometry(obj);
        if (!geom) return [];
        const { xc_unrot, yc_unrot, center, rx, ry, apex, tangentL, tangentR, rotation } = geom;
        const basePoints = [];
        for (let i = 0; i <= 36; i++) {
            const t = i / 36 * Math.PI * 2;
            const pt = { x: xc_unrot + rx * Math.cos(t), y: yc_unrot + ry * Math.sin(t) };
            basePoints.push(rotation ? rotatePoint(pt, center, rotation) : pt);
        }
        return [
            basePoints,
            [apex, tangentL],
            [apex, tangentR]
        ];
    }

    if (['rectangularPrism', 'parallelepiped'].includes(obj.shape)) {
        const v = rectangularPrismVertices(obj);
        if (!v) return [];
        return [
            [v.a, v.b], [v.b, v.c], [v.c, v.d], [v.d, v.b2], [v.b2, v.b],
            [v.b2, v.a2], [v.a2, v.a], [v.a2, v.e2], [v.e2, v.d],
            { points: [v.a, v.e], isHidden: true },
            { points: [v.e, v.c], isHidden: true },
            { points: [v.e, v.e2], isHidden: true }
        ];
    }
    if (obj.shape === 'triangularPrism') {
        const v = triangularPrismVertices(obj);
        if (!v) return [];
        return [
            [v.a, v.c], [v.c, v.b],
            [v.a_top, v.b_top], [v.b_top, v.c_top], [v.c_top, v.a_top],
            [v.a, v.a_top], [v.b, v.b_top], [v.c, v.c_top],
            { points: [v.a, v.b], isHidden: true }
        ];
    }
    if (obj.shape === 'truncatedPyramid') {
        const v = truncatedPyramidVertices(obj);
        if (!v) return [];
        return [
            [v.a, v.b], [v.b, v.c],
            [v.a_top, v.b_top], [v.b_top, v.c_top], [v.c_top, v.d_top], [v.d_top, v.a_top],
            [v.a, v.a_top], [v.b, v.b_top], [v.c, v.c_top],
            { points: [v.a, v.D], isHidden: true },
            { points: [v.c, v.D], isHidden: true },
            { points: [v.D, v.d_top], isHidden: true }
        ];
    }

    if (obj.shape === 'sphere') {
        if (p.length < 2) return [];
        const center = p[0];
        const r = dist(center, p[1]);
        const rot = obj.rotation || 0;
        // Full outer circle (solid)
        const outerCircle = sampleArcPolyline(center, r, r, 0, 0, Math.PI * 2, 72);
        // Front equator arc (0→PI, solid) and back equator arc (PI→2PI, hidden/dashed)
        const ry_eq = r * 0.28;
        const frontArc = sampleArcPolyline(center, r, ry_eq, rot, 0, Math.PI, 36);
        const backArc  = sampleArcPolyline(center, r, ry_eq, rot, Math.PI, Math.PI * 2, 36);
        return [
            outerCircle,
            frontArc,
            { points: backArc, isHidden: true }
        ];
    }

    if (obj.shape === 'halfSphere') {
        if (p.length < 2) return [];
        const center = p[0];
        const r = dist(center, p[1]);
        const rot = obj.rotation || 0;
        // Top outer half-circle (Math.PI to 2*Math.PI)
        const outerCircle = sampleArcPolyline(center, r, r, rot, Math.PI, Math.PI * 2, 36);
        // Front equator arc (0→PI, solid) and back equator arc (PI→2PI, hidden/dashed)
        const ry_eq = r * 0.28;
        const frontArc = sampleArcPolyline(center, r, ry_eq, rot, 0, Math.PI, 36);
        const backArc  = sampleArcPolyline(center, r, ry_eq, rot, Math.PI, Math.PI * 2, 36);
        return [
            outerCircle,
            frontArc,
            { points: backArc, isHidden: true }
        ];
    }

    if (obj.shape === 'cylinder') {
        const geom = cylinderGeometry(obj);
        if (!geom) return [];
        const { rx, ry, topCenter, bottomCenter, rotation } = geom;
        const topEllipse = sampleArcPolyline(topCenter, rx, ry, rotation, 0, Math.PI * 2, 48);
        const botFront = sampleArcPolyline(bottomCenter, rx, ry, rotation, 0, Math.PI, 36);
        const botBack  = sampleArcPolyline(bottomCenter, rx, ry, rotation, Math.PI, Math.PI * 2, 36);
        const cosR = Math.cos(rotation), sinR = Math.sin(rotation);
        const dx = rx * cosR, dy = rx * sinR;
        const leftTop    = { x: topCenter.x    - dx, y: topCenter.y    - dy };
        const leftBot    = { x: bottomCenter.x - dx, y: bottomCenter.y - dy };
        const rightTop   = { x: topCenter.x    + dx, y: topCenter.y    + dy };
        const rightBot   = { x: bottomCenter.x + dx, y: bottomCenter.y + dy };
        return [
            topEllipse,
            botFront,
            { points: botBack, isHidden: true },
            [leftTop,  leftBot],
            [rightTop, rightBot]
        ];
    }

    if (obj.shape === 'truncatedCone') {
        const geom = truncatedConeGeometry(obj);
        if (!geom) return [];
        const { rx_bot, rx_top, ry_top, ry_bot, topCenter, bottomCenter, rotation } = geom;
        const topEllipse = sampleArcPolyline(topCenter, rx_top, ry_top, rotation, 0, Math.PI * 2, 48);
        const botFront = sampleArcPolyline(bottomCenter, rx_bot, ry_bot, rotation, 0, Math.PI, 36);
        const botBack  = sampleArcPolyline(bottomCenter, rx_bot, ry_bot, rotation, Math.PI, Math.PI * 2, 36);
        const cosR = Math.cos(rotation), sinR = Math.sin(rotation);
        const leftTop  = { x: topCenter.x    - rx_top * cosR, y: topCenter.y    - rx_top * sinR };
        const leftBot  = { x: bottomCenter.x - rx_bot * cosR, y: bottomCenter.y - rx_bot * sinR };
        const rightTop = { x: topCenter.x    + rx_top * cosR, y: topCenter.y    + rx_top * sinR };
        const rightBot = { x: bottomCenter.x + rx_bot * cosR, y: bottomCenter.y + rx_bot * sinR };
        return [
            topEllipse,
            botFront,
            { points: botBack, isHidden: true },
            [leftTop,  leftBot],
            [rightTop, rightBot]
        ];
    }

    if (obj.shape === 'midpoint') return [];
    if (obj.shape === 'centralSymmetry') return [];
    if (obj.shape === 'axialSymmetry') return [];
    if (obj.shape === 'perpendicularBisector') return p.length >= 2 ? [[p[0], p[1]]] : [];
    if (obj.shape === 'angleBisector') return p.length >= 2 ? [[p[0], p[1]]] : [];
    if (obj.shape === 'brace') return [sampleBracePolyline(obj)];
    if (obj.shape === 'parabola3') return [sampleParabolaPolyline(obj)];
    if (obj.shape === 'interpolationCurve') return [sampleInterpolationCurvePolyline(obj)];
    if (obj.shape === 'closedCurve') return [sampleClosedCurvePolyline(obj)];
    if (obj.shape === 'circleTangent') return p.length >= 3 ? [[p[1], p[2]]] : [];
    if (obj.shape === 'line' || obj.shape === 'arrow') return p.length >= 2 ? [[p[0], p[1]]] : [];
    const polygon = shapePolygonPoints(obj);
    if (polygon.length) return [polygon.concat(polygon[0])];
    if (obj.shape === 'circleCenter' && p.length >= 2) {
        const radius = dist(p[0], p[1]);
        return [sampleArcPolyline(p[0], radius, radius, 0, 0, Math.PI * 2, 72)];
    }
    if (obj.shape === 'circle3' && p.length >= 3) {
        const circle = circleFromThreePoints(p[0], p[1], p[2]);
        return circle ? [sampleArcPolyline(circle.center, circle.radius, circle.radius, 0, 0, Math.PI * 2, 72)] : [];
    }
    if (obj.shape === 'inscribedCircle' && p.length >= 3) {
        const circle = inscribedCircleFromThreePoints(p[0], p[1], p[2]);
        return circle ? [sampleArcPolyline(circle.center, circle.radius, circle.radius, 0, 0, Math.PI * 2, 72)] : [];
    }
    if (obj.shape === 'ellipse') {
        const ellipse = ellipseGeometry(obj);
        return ellipse ? [sampleArcPolyline(ellipse.center, ellipse.rx, ellipse.ry, ellipse.rotation, 0, Math.PI * 2, 72)] : [];
    }
    if (obj.shape === 'freeEllipse' && p.length >= 2) {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const rx = Math.max(0.1, Math.abs(p1_unrot.x - p0_unrot.x) / 2);
        const ry = Math.max(0.1, Math.abs(p1_unrot.y - p0_unrot.y) / 2);
        return [sampleArcPolyline(center, rx, ry, rot, 0, Math.PI * 2, 72)];
    }
    if (obj.shape === 'halfEllipse') {
        const arc = halfEllipseGeometry(obj);
        if (!arc) return [];
        const arcPoints = sampleArcPolyline(arc.center, arc.rx, arc.ry, arc.rotation, arc.start, arc.end, 40);
        return obj.fill ? [arcPoints.concat(arcPoints[0])] : [arcPoints];
    }
    if (obj.shape === 'sector') {
        const sector = sectorGeometry(obj);
        if (!sector) return [];
        const startPoint = {
            x: sector.center.x + sector.radius * Math.cos(sector.start),
            y: sector.center.y + sector.radius * Math.sin(sector.start)
        };
        const endAngle = sector.start + sector.direction * sector.sweep;
        const endPoint = {
            x: sector.center.x + sector.radius * Math.cos(endAngle),
            y: sector.center.y + sector.radius * Math.sin(endAngle)
        };
        return [[sector.center, startPoint], sampleArcPolyline(sector.center, sector.radius, sector.radius, 0, sector.start, endAngle, 40), [endPoint, sector.center]];
    }
    return [];
}

function shapeFillContainsPoint(obj, point) {
    if (['rectangularPrism', 'cone', 'parallelepiped', 'triangularPrism', 'sphere', 'halfSphere', 'cylinder', 'truncatedPyramid', 'truncatedCone'].includes(obj.shape)) return false;
    const polygon = shapePolygonPoints(obj);
    const p = obj.points || [];
    if (polygon.length) return pointInPolygon(point, polygon);
    if (obj.shape === 'parabola3') {
        const parabolaPolygon = sampleParabolaPolyline(obj);
        return parabolaPolygon.length > 2 ? pointInPolygon(point, parabolaPolygon) : false;
    }
    if (obj.shape === 'closedCurve') {
        const curvePolygon = sampleClosedCurvePolyline(obj);
        return curvePolygon.length > 2 ? pointInPolygon(point, curvePolygon) : false;
    }
    if (obj.shape === 'circleCenter' && p.length >= 2) return dist(point, p[0]) <= dist(p[0], p[1]);
    if (obj.shape === 'circle3' && p.length >= 3) {
        const circle = circleFromThreePoints(p[0], p[1], p[2]);
        return circle ? dist(point, circle.center) <= circle.radius : false;
    }
    if (obj.shape === 'inscribedCircle' && p.length >= 3) {
        const circle = inscribedCircleFromThreePoints(p[0], p[1], p[2]);
        return circle ? dist(point, circle.center) <= circle.radius : false;
    }
    if (obj.shape === 'ellipse') {
        const ellipse = ellipseGeometry(obj);
        if (!ellipse) return false;
        const local = rotatePoint(point, ellipse.center, -ellipse.rotation);
        return ((local.x - ellipse.center.x) / ellipse.rx) ** 2 + ((local.y - ellipse.center.y) / ellipse.ry) ** 2 <= 1;
    }
    if (obj.shape === 'freeEllipse' && p.length >= 2) {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const rx = Math.max(0.1, Math.abs(p1_unrot.x - p0_unrot.x) / 2);
        const ry = Math.max(0.1, Math.abs(p1_unrot.y - p0_unrot.y) / 2);
        const local = rotatePoint(point, center, -rot);
        return ((local.x - center.x) / rx) ** 2 + ((local.y - center.y) / ry) ** 2 <= 1;
    }
    if (obj.shape === 'sector') {
        const sector = sectorGeometry(obj);
        if (!sector || dist(point, sector.center) > sector.radius) return false;
        const angle = Math.atan2(point.y - sector.center.y, point.x - sector.center.x);
        return angleWithinDirectedSweep(angle, sector.start, sector.sweep, sector.direction);
    }
    if (obj.shape === 'halfEllipse') {
        const arc = halfEllipseGeometry(obj);
        if (!arc) return false;
        const local = rotatePoint(point, arc.center, -arc.rotation);
        const ellipseValue = ((local.x - arc.center.x) / arc.rx) ** 2 + ((local.y - arc.center.y) / arc.ry) ** 2;
        if (ellipseValue > 1) return false;
        return arc.start === Math.PI ? local.y <= arc.center.y : local.y >= arc.center.y;
    }
    return false;
}

function sampleIntersectsShapeFill(obj, sample) {
    const radius = sample.size / 2;
    const probes = [
        { x: sample.x, y: sample.y },
        { x: sample.x - radius, y: sample.y },
        { x: sample.x + radius, y: sample.y },
        { x: sample.x, y: sample.y - radius },
        { x: sample.x, y: sample.y + radius }
    ];
    return probes.some(point => shapeFillContainsPoint(obj, point));
}

function sampleArcPolyline(center, rx, ry, rotation, start, end, steps) {
    const points = [];
    for (let i = 0; i <= steps; i++) {
        const t = start + (end - start) * i / steps;
        const local = { x: center.x + rx * Math.cos(t), y: center.y + ry * Math.sin(t) };
        points.push(rotation ? rotatePoint(local, center, rotation) : local);
    }
    return points;
}

function ellipseGeometry(obj) {
    const [f1, f2, onCurve] = obj.points || [];
    if (!f1 || !f2 || !onCurve) return null;
    const center = midpoint(f1, f2);
    const c = dist(f1, f2) / 2;
    const a = Math.max(c + 0.1, (dist(f1, onCurve) + dist(f2, onCurve)) / 2);
    const b = Math.sqrt(Math.max(0.1, a * a - c * c));
    return { center, rx: a, ry: b, rotation: Math.atan2(f2.y - f1.y, f2.x - f1.x) };
}

function halfEllipseGeometry(obj) {
    const [a, b, curvePoint] = obj.points || [];
    if (!a || !b || !curvePoint) return null;
    const center = midpoint(a, b);
    const rx = Math.max(0.1, dist(a, b) / 2);
    const rotation = Math.atan2(b.y - a.y, b.x - a.x);
    const projected = projectPointOnLine(a, b, curvePoint);
    const side = sideOfLine(a, b, curvePoint);
    const ry = obj.shiftMode ? rx : Math.max(1, dist(curvePoint, projected));
    return { center, rx, ry, rotation, start: side >= 0 ? 0 : Math.PI, end: side >= 0 ? Math.PI : Math.PI * 2 };
}

function sectorGeometry(obj) {
    const [center, radiusPoint, anglePoint] = obj.points || [];
    if (!center || !radiusPoint || !anglePoint) return null;
    const start = Math.atan2(radiusPoint.y - center.y, radiusPoint.x - center.x);
    const target = Math.atan2(anglePoint.y - center.y, anglePoint.x - center.x);
    const hasStoredSweep = typeof obj.sectorSweep === 'number';
    const fallbackSweep = normalizeAngle(target - start);
    return {
        center,
        radius: dist(center, radiusPoint),
        start,
        sweep: Math.min(Math.PI * 2, Math.max(0, hasStoredSweep ? obj.sectorSweep : fallbackSweep)),
        direction: hasStoredSweep ? (obj.sectorDirection || 1) : 1
    };
}

function drawPointMarker(point, style, size, color) {
    const radius = Math.max(1.6, size * 1.05);
    const arm = radius * 2;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1, size * 0.75);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (style === 'circle' || style === 'circlePlus') {
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    if (style === 'square') {
        ctx.beginPath();
        ctx.rect(point.x - radius, point.y - radius, radius * 2, radius * 2);
        ctx.fill();
        return;
    }

    if (style === 'plus' || style === 'circlePlus') {
        ctx.beginPath();
        ctx.moveTo(point.x - arm, point.y);
        ctx.lineTo(point.x + arm, point.y);
        ctx.moveTo(point.x, point.y - arm);
        ctx.lineTo(point.x, point.y + arm);
        ctx.stroke();
        return;
    }

    if (style === 'x') {
        const d = arm * 0.72;
        ctx.beginPath();
        ctx.moveTo(point.x - d, point.y - d);
        ctx.lineTo(point.x + d, point.y + d);
        ctx.moveTo(point.x + d, point.y - d);
        ctx.lineTo(point.x - d, point.y + d);
        ctx.stroke();
    }
}

function drawShapeObject(obj, renderPart = 'all') {
    const p = obj.points || [];
    if (obj.shape === 'cone') {
        if (renderPart === 'fill') return;
        const geom = coneGeometry(obj);
        if (!geom) return;
        const { xc, yc, rx, ry, apex, tangentL, tangentR, rotation } = geom;
        ctx.save();
        applyShapeStrokeStyle(obj);
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.ellipse(xc, yc, rx, ry, rotation, 0, Math.PI);
        ctx.stroke();
        ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
        ctx.beginPath();
        ctx.ellipse(xc, yc, rx, ry, rotation, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(apex.x, apex.y);
        ctx.lineTo(tangentL.x, tangentL.y);
        ctx.moveTo(apex.x, apex.y);
        ctx.lineTo(tangentR.x, tangentR.y);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (['rectangularPrism', 'parallelepiped'].includes(obj.shape)) {
        if (renderPart === 'fill') return;
        const v = rectangularPrismVertices(obj);
        if (!v) return;
        ctx.save();
        applyShapeStrokeStyle(obj);
        const solidEdges = [
            [v.a, v.b], [v.b, v.c], [v.c, v.d], [v.d, v.b2], [v.b2, v.b],
            [v.b2, v.a2], [v.a2, v.a], [v.a2, v.e2], [v.e2, v.d]
        ];
        const hiddenEdges = [[v.a, v.e], [v.e, v.c], [v.e, v.e2]];
        ctx.setLineDash([]);
        solidEdges.forEach(([from, to]) => {
            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(to.x, to.y);
            ctx.stroke();
        });
        ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
        hiddenEdges.forEach(([from, to]) => {
            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(to.x, to.y);
            ctx.stroke();
        });
        ctx.restore();
        return;
    }
    if (obj.shape === 'triangularPrism') {
        if (renderPart === 'fill') return;
        const v = triangularPrismVertices(obj);
        if (!v) return;
        ctx.save();
        applyShapeStrokeStyle(obj);
        const solidEdges = [
            [v.a, v.c], [v.c, v.b],
            [v.a_top, v.b_top], [v.b_top, v.c_top], [v.c_top, v.a_top],
            [v.a, v.a_top], [v.b, v.b_top], [v.c, v.c_top]
        ];
        ctx.setLineDash([]);
        solidEdges.forEach(([from, to]) => {
            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(to.x, to.y);
            ctx.stroke();
        });
        ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
        ctx.beginPath();
        ctx.moveTo(v.a.x, v.a.y);
        ctx.lineTo(v.b.x, v.b.y);
        ctx.stroke();
        ctx.restore();
        return;
  }
  if (obj.shape === 'truncatedPyramid') {
      if (renderPart === 'fill') return;
      const v = truncatedPyramidVertices(obj);
      if (!v) return;
      ctx.save();
      applyShapeStrokeStyle(obj);
      const solidEdges = [
          [v.a, v.b], [v.b, v.c],
          [v.a_top, v.b_top], [v.b_top, v.c_top], [v.c_top, v.d_top], [v.d_top, v.a_top],
          [v.a, v.a_top], [v.b, v.b_top], [v.c, v.c_top]
      ];
      const hiddenEdges = [
          [v.a, v.D], [v.c, v.D], [v.D, v.d_top]
      ];
      ctx.setLineDash([]);
      solidEdges.forEach(([from, to]) => {
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
      });
      ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
      hiddenEdges.forEach(([from, to]) => {
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
      });
      ctx.restore();
      return;
  }
  if (obj.shape === 'sphere') {
      if (renderPart === 'fill') return;
      const center = p[0];
      const radiusPoint = p[1];
      if (!center || !radiusPoint) return;
      const r = dist(center, radiusPoint);
      const rot = obj.rotation || 0;
      ctx.save();
      applyShapeStrokeStyle(obj);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(center.x, center.y, r, r * 0.28, rot, 0, Math.PI);
      ctx.stroke();
      ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
      ctx.beginPath();
      ctx.ellipse(center.x, center.y, r, r * 0.28, rot, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
  }
  if (obj.shape === 'halfSphere') {
      if (renderPart === 'fill') return;
      const center = p[0];
      const radiusPoint = p[1];
      if (!center || !radiusPoint) return;
      const r = dist(center, radiusPoint);
      const rot = obj.rotation || 0;
      ctx.save();
      applyShapeStrokeStyle(obj);
      
      ctx.translate(center.x, center.y);
      ctx.rotate(rot);
      
      // 1. Draw top half circle (dome)
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI, 0);
      ctx.stroke();
      
      // 2. Draw base ellipse front (solid)
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.28, 0, 0, Math.PI);
      ctx.stroke();
      
      // 3. Draw base ellipse back (dashed)
      ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.28, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      
      ctx.restore();
      return;
  }
  if (obj.shape === 'cylinder') {
      if (renderPart === 'fill') return;
      const geom = cylinderGeometry(obj);
      if (!geom) return;
      const { rx, ry, topCenter, bottomCenter, rotation } = geom;
      ctx.save();
      applyShapeStrokeStyle(obj);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.ellipse(topCenter.x, topCenter.y, rx, ry, rotation, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, rotation, 0, Math.PI);
      ctx.stroke();
      ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
      ctx.beginPath();
      ctx.ellipse(bottomCenter.x, bottomCenter.y, rx, ry, rotation, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      const dx = rx * Math.cos(rotation);
      const dy = rx * Math.sin(rotation);
      ctx.moveTo(topCenter.x - dx, topCenter.y - dy);
      ctx.lineTo(bottomCenter.x - dx, bottomCenter.y - dy);
      ctx.moveTo(topCenter.x + dx, topCenter.y + dy);
      ctx.lineTo(bottomCenter.x + dx, bottomCenter.y + dy);
      ctx.stroke();
      ctx.restore();
      return;
  }
  if (obj.shape === 'truncatedCone') {
      if (renderPart === 'fill') return;
      const geom = truncatedConeGeometry(obj);
      if (!geom) return;
      const { rx_bot, rx_top, ry_top, ry_bot, topCenter, bottomCenter, rotation } = geom;
      ctx.save();
      applyShapeStrokeStyle(obj);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.ellipse(topCenter.x, topCenter.y, rx_top, ry_top, rotation, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(bottomCenter.x, bottomCenter.y, rx_bot, ry_bot, rotation, 0, Math.PI);
      ctx.stroke();
      ctx.setLineDash(renderingBucketFillSource ? [] : [Math.max(5, (obj.size || 2) * 3), Math.max(4, (obj.size || 2) * 2)]);
      ctx.beginPath();
      ctx.ellipse(bottomCenter.x, bottomCenter.y, rx_bot, ry_bot, rotation, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      const cosR = Math.cos(rotation), sinR = Math.sin(rotation);
      const dx_top = rx_top * cosR, dy_top = rx_top * sinR;
      const dx_bot = rx_bot * cosR, dy_bot = rx_bot * sinR;
      ctx.moveTo(topCenter.x - dx_top, topCenter.y - dy_top);
      ctx.lineTo(bottomCenter.x - dx_bot, bottomCenter.y - dy_bot);
      ctx.moveTo(topCenter.x + dx_top, topCenter.y + dy_top);
      ctx.lineTo(bottomCenter.x + dx_bot, bottomCenter.y + dy_bot);
      ctx.stroke();
      ctx.restore();
      return;
  }

    if (obj.shape === 'midpoint' || obj.shape === 'centralSymmetry' || obj.shape === 'axialSymmetry') {
        const point = p[0];
        if (!point) return;
        ctx.save();
        applyShapeStrokeStyle(obj);
        ctx.setLineDash([]);
        drawPointMarker(point, obj.pointStyle || 'circle', obj.size || 2, obj.color || '#111111');
        ctx.restore();
        return;
    }
    if (p.length < 2) return;
    const shouldFill = renderPart !== 'stroke';
    const shouldStroke = renderPart !== 'fill';
    ctx.save();
    applyShapeStrokeStyle(obj);
    applyShapeFillStyle(obj);

    if (obj.shape === 'circleTangent') {
        if (!shouldStroke) {
            ctx.restore();
            return;
        }
        if (p[1] && p[2]) {
            ctx.beginPath();
            ctx.moveTo(p[1].x, p[1].y);
            ctx.lineTo(p[2].x, p[2].y);
            ctx.stroke();
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'line' || obj.shape === 'arrow' || obj.shape === 'angleBisector') {
        if (!shouldStroke) {
            ctx.restore();
            return;
        }
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        ctx.lineTo(p[1].x, p[1].y);
        ctx.stroke();
        if (obj.shape === 'arrow') {
            const arrowSize = Math.max(10, (obj.size || 2) * 4);
            drawArrowHead(p[0], p[1], arrowSize);
            if ((obj.arrowHeads || (obj.shiftMode ? 'double' : 'single')) === 'double') drawArrowHead(p[1], p[0], arrowSize);
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'perpendicularBisector') {
        if (!shouldStroke) {
            ctx.restore();
            return;
        }
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        ctx.lineTo(p[1].x, p[1].y);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (obj.shape === 'brace') {
        if (!shouldStroke) {
            ctx.restore();
            return;
        }
        const bracePoints = sampleBracePolyline(obj);
        if (bracePoints.length > 1) {
            ctx.beginPath();
            ctx.moveTo(bracePoints[0].x, bracePoints[0].y);
            bracePoints.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            ctx.stroke();
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'parabola3') {
        const points = sampleParabolaPolyline(obj);
        if (points.length > 1) {
            ctx.beginPath();
            ctx.moveTo(points[0].x, points[0].y);
            points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            if (obj.fill && shouldFill) {
                ctx.closePath();
                ctx.fill();
            }
            if (shouldStroke) {
                if (obj.fill && shouldFill) {
                    ctx.beginPath();
                    ctx.moveTo(points[0].x, points[0].y);
                    points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
                }
                ctx.stroke();
            }
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'interpolationCurve') {
        if (!shouldStroke) {
            ctx.restore();
            return;
        }
        const points = sampleInterpolationCurvePolyline(obj);
        if (points.length > 1) {
            ctx.beginPath();
            ctx.moveTo(points[0].x, points[0].y);
            points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            ctx.stroke();
        }
        if (obj.showInterpolationPoints) {
            ctx.save();
            ctx.setLineDash([]);
            ctx.fillStyle = obj.color || '#111111';
            (obj.points || []).forEach(point => {
                ctx.beginPath();
                ctx.arc(point.x, point.y, Math.max(2.5, (obj.size || 2) * 1.2), 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.restore();
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'closedCurve') {
        const points = sampleClosedCurvePolyline(obj);
        if (points.length > 1) {
            ctx.beginPath();
            ctx.moveTo(points[0].x, points[0].y);
            points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            ctx.closePath();
            if (obj.fill && shouldFill) ctx.fill();
            if (shouldStroke) ctx.stroke();
        }
        ctx.restore();
        return;
    }

    if (obj.shape === 'freePolygon') {
        if (p.length > 1) {
            ctx.beginPath();
            ctx.moveTo(p[0].x, p[0].y);
            p.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
            if (p.length >= 3) {
                ctx.closePath();
                if (obj.fill && shouldFill) ctx.fill();
            }
            if (shouldStroke) ctx.stroke();
        }
        ctx.restore();
        return;
    }

    const polygon = shapePolygonPoints(obj);
    if (polygon.length) {
        ctx.beginPath();
        ctx.moveTo(polygon[0].x, polygon[0].y);
        polygon.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
        ctx.closePath();
        if (obj.fill && shouldFill) ctx.fill();
        if (shouldStroke) ctx.stroke();
        ctx.restore();
        return;
    }

    if (obj.shape === 'circleCenter') {
        ctx.beginPath();
        ctx.arc(p[0].x, p[0].y, dist(p[0], p[1]), 0, Math.PI * 2);
        if (obj.fill && shouldFill) ctx.fill();
        if (shouldStroke) ctx.stroke();
    } else if (obj.shape === 'circle3') {
        const circle = p.length >= 3 ? circleFromThreePoints(p[0], p[1], p[2]) : { center: midpoint(p[0], p[1]), radius: dist(p[0], p[1]) / 2 };
        if (circle) {
            ctx.beginPath();
            ctx.arc(circle.center.x, circle.center.y, circle.radius, 0, Math.PI * 2);
            if (obj.fill && shouldFill) ctx.fill();
            if (shouldStroke) ctx.stroke();
        }
    } else if (obj.shape === 'inscribedCircle') {
        const circle = p.length >= 3 ? inscribedCircleFromThreePoints(p[0], p[1], p[2]) : { center: midpoint(p[0], p[1]), radius: dist(p[0], p[1]) / 2 };
        if (circle) {
            ctx.beginPath();
            ctx.arc(circle.center.x, circle.center.y, circle.radius, 0, Math.PI * 2);
            if (obj.fill && shouldFill) ctx.fill();
            if (shouldStroke) ctx.stroke();
        }
    } else if (obj.shape === 'ellipse') {
        const ellipse = ellipseGeometry(obj);
        if (ellipse) {
            ctx.beginPath();
            ctx.ellipse(ellipse.center.x, ellipse.center.y, ellipse.rx, ellipse.ry, ellipse.rotation, 0, Math.PI * 2);
            if (obj.fill && shouldFill) ctx.fill();
            if (shouldStroke) ctx.stroke();
        }
    } else if (obj.shape === 'freeEllipse') {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const rx = Math.max(0.1, Math.abs(p1_unrot.x - p0_unrot.x) / 2);
        const ry = Math.max(0.1, Math.abs(p1_unrot.y - p0_unrot.y) / 2);
        ctx.beginPath();
        ctx.ellipse(center.x, center.y, rx, ry, rot, 0, Math.PI * 2);
        if (obj.fill && shouldFill) ctx.fill();
        if (shouldStroke) ctx.stroke();
    } else if (obj.shape === 'halfEllipse') {
        const arc = halfEllipseGeometry(obj);
        if (arc) {
            ctx.beginPath();
            ctx.ellipse(arc.center.x, arc.center.y, arc.rx, arc.ry, arc.rotation, arc.start, arc.end);
            if (obj.fill && shouldFill) {
                ctx.lineTo(p[0].x, p[0].y);
                ctx.closePath();
                ctx.fill();
            }
            if (shouldStroke) ctx.stroke();
        }
    } else if (obj.shape === 'sector') {
        const sector = sectorGeometry(obj);
        if (sector) {
            ctx.beginPath();
            ctx.moveTo(sector.center.x, sector.center.y);
            ctx.lineTo(sector.center.x + sector.radius * Math.cos(sector.start), sector.center.y + sector.radius * Math.sin(sector.start));
            ctx.arc(
                sector.center.x,
                sector.center.y,
                sector.radius,
                sector.start,
                sector.start + sector.direction * sector.sweep,
                sector.direction < 0
            );
            ctx.closePath();
            if (obj.fill && shouldFill) ctx.fill();
            if (shouldStroke) ctx.stroke();
            if (obj.isPreview) {
                const label = `${Math.round(sector.sweep * 180 / Math.PI)}°`;
                const labelPoint = p[2] || { x: sector.center.x + sector.radius, y: sector.center.y };
                ctx.setLineDash([]);
                ctx.globalAlpha = 1;
                ctx.font = '700 16px Inter, sans-serif';
                ctx.fillStyle = obj.color || '#111111';
                ctx.fillText(label, labelPoint.x + 10, labelPoint.y - 10);
            }
        }
    }
    ctx.restore();
}

function drawEraserMaskSample(sample) {
    if (!sample) return;
    ctx.beginPath();
    if (sample.shape === 'square') {
        ctx.rect(sample.x - sample.size / 2, sample.y - sample.size / 2, sample.size, sample.size);
    } else {
        ctx.arc(sample.x, sample.y, sample.size / 2, 0, Math.PI * 2);
    }
    ctx.fill();
}

function drawObjectRaw(obj, renderPart = 'all') {
    if (obj.type === 'stroke') drawStrokeObject(obj);
    if (obj.type === 'shape2d') drawShapeObject(obj, renderPart);
    if (obj.type === 'text') drawTextObject(obj);
}

let objectLayerCanvas = null;

function getObjectLayerCanvas() {
    if (!objectLayerCanvas) objectLayerCanvas = document.createElement('canvas');
    if (objectLayerCanvas.width !== canvas.width) objectLayerCanvas.width = canvas.width;
    if (objectLayerCanvas.height !== canvas.height) objectLayerCanvas.height = canvas.height;
    return objectLayerCanvas;
}

function drawObjectLayer(obj, renderPart, maskSamples = []) {
    const layerCanvas = getObjectLayerCanvas();
    const layerCtx = layerCanvas.getContext('2d');
    layerCtx.setTransform(1, 0, 0, 1, 0, 0);
    layerCtx.clearRect(0, 0, layerCanvas.width, layerCanvas.height);
    const previousCtx = ctx;
    ctx = layerCtx;
    ctx.setTransform(previousCtx.getTransform());
    drawObjectRaw(obj, renderPart);
    if (maskSamples.length) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#000';
        ctx.setLineDash([]);
        maskSamples.forEach(drawEraserMaskSample);
        ctx.restore();
    }
    ctx = previousCtx;
    previousCtx.save();
    previousCtx.setTransform(1, 0, 0, 1, 0, 0);
    previousCtx.drawImage(layerCanvas, 0, 0);
    previousCtx.restore();
}

function drawMaskedShapeObject(obj) {
    const freeMasks = obj.eraseSamples || [];
    const strokeMasks = obj.strokeEraseSamples || [];
    if (obj.fill) drawObjectLayer(obj, 'fill', freeMasks);
    drawObjectLayer(obj, 'stroke', freeMasks.concat(strokeMasks));
}

function renderConstructionGuide(start, current) {
    if (!start || !current) return;
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = Math.max(1.2, 1.2 / (viewport.scale || 1));
    ctx.strokeStyle = 'rgba(92, 92, 255, 0.58)';
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();
    ctx.restore();
}

function renderAngleBisectorGuide(points, current) {
    const vertex = points?.[0];
    if (!vertex || !current) return;
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = Math.max(1.2, 1.2 / (viewport.scale || 1));
    ctx.strokeStyle = 'rgba(92, 92, 255, 0.58)';
    ctx.beginPath();
    if (points[1]) {
        ctx.moveTo(vertex.x, vertex.y);
        ctx.lineTo(points[1].x, points[1].y);
    }
    ctx.moveTo(vertex.x, vertex.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();
    ctx.restore();
}

function drawPreviewPoint(point, color, label = '') {
    if (!point) return;
    const radius = 6.5 / (viewport.scale || 1);
    ctx.save();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4 / (viewport.scale || 1);
    ctx.stroke();
    if (label) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${8 / (viewport.scale || 1)}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, point.x, point.y);
    }
    ctx.restore();
}

function renderCentralSymmetryPreview(points, current) {
    const source = points?.[0];
    if (!source || !current) return;
    if (dist(source, current) < 0.5) {
        drawPreviewPoint(source, '#ef4444', '1');
        return;
    }
    const reflected = pointSymmetricThroughCenter(source, current);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = 'rgba(92, 92, 255, 0.45)';
    ctx.lineWidth = Math.max(1.1, 1.1 / (viewport.scale || 1));
    ctx.beginPath();
    ctx.moveTo(source.x, source.y);
    ctx.lineTo(reflected.x, reflected.y);
    ctx.stroke();
    ctx.restore();
    drawPreviewPoint(source, '#ef4444', '1');
    drawPreviewPoint(current, '#22c55e', '2');
    drawPreviewPoint(reflected, '#ef4444', '3');
}

function renderAxialSymmetryPreview(points, current) {
    const source = points?.[0];
    if (!source) return;
    drawPreviewPoint(source, '#ef4444', '1');
    if (points.length === 1 && hoveredLine) {
        const lp = hoveredLine.points || [];
        if (lp.length >= 2) {
            const axisA = lp[0];
            const axisB = lp[1];
            const reflected = pointReflectedAcrossLine(source, axisA, axisB);
            ctx.save();
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = 'rgba(92, 92, 255, 0.54)';
            ctx.lineWidth = Math.max(1.1, 1.1 / (viewport.scale || 1));
            ctx.beginPath();
            ctx.moveTo(source.x, source.y);
            ctx.lineTo(reflected.x, reflected.y);
            ctx.stroke();
            ctx.restore();
            drawPreviewPoint(reflected, '#ef4444', '2');
        }
        return;
    }
    if (!points[1] || !current) return;
    const axisA = points[1];
    if (dist(axisA, current) < 0.5) {
        drawPreviewPoint(axisA, '#22c55e', '2');
        return;
    }
    const reflected = pointReflectedAcrossLine(source, axisA, current);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = 'rgba(92, 92, 255, 0.54)';
    ctx.lineWidth = Math.max(1.1, 1.1 / (viewport.scale || 1));
    ctx.beginPath();
    ctx.moveTo(axisA.x, axisA.y);
    ctx.lineTo(current.x, current.y);
    ctx.moveTo(source.x, source.y);
    ctx.lineTo(reflected.x, reflected.y);
    ctx.stroke();
    ctx.restore();
    drawPreviewPoint(axisA, '#22c55e', '2');
    drawPreviewPoint(current, '#22c55e', '3');
    drawPreviewPoint(reflected, '#ef4444', '4');
}

function renderActiveOverlay() {
    if (!interaction) return;
    ctx.save();
    if (interaction.type === 'erase-gap' && interaction.points?.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#a855f7';
        ctx.setLineDash([6, 4]);
        ctx.fillStyle = 'rgba(168, 85, 247, 0.08)';
        ctx.beginPath();
        ctx.moveTo(interaction.points[0].x, interaction.points[0].y);
        interaction.points.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        return;
    }
    if (interaction.type === 'select-rect') {
        ctx.strokeStyle = '#5c5cff';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        const box = rectFromPoints(interaction.start, interaction.current);
        ctx.strokeRect(box.x, box.y, box.width, box.height);
    }
    if (interaction.type === 'export-rect') {
        const box = rectFromPoints(interaction.start, interaction.current);
        ctx.save();
        
        // Soft backdrop tint
        ctx.fillStyle = 'rgba(59, 130, 246, 0.06)';
        ctx.fillRect(box.x, box.y, box.width, box.height);
        
        // Clean dashed border
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(box.x, box.y, box.width, box.height);
        
        // Solid accent borders at corners
        ctx.setLineDash([]);
        ctx.lineWidth = 3;
        const len = Math.min(15, box.width / 3, box.height / 3);
        if (len > 0) {
            // Top-left corner
            ctx.beginPath();
            ctx.moveTo(box.x, box.y + len);
            ctx.lineTo(box.x, box.y);
            ctx.lineTo(box.x + len, box.y);
            ctx.stroke();
            // Top-right corner
            ctx.beginPath();
            ctx.moveTo(box.x + box.width - len, box.y);
            ctx.lineTo(box.x + box.width, box.y);
            ctx.lineTo(box.x + box.width, box.y + len);
            ctx.stroke();
            // Bottom-left corner
            ctx.beginPath();
            ctx.moveTo(box.x, box.y + box.height - len);
            ctx.lineTo(box.x, box.y + box.height);
            ctx.lineTo(box.x + len, box.y + box.height);
            ctx.stroke();
            // Bottom-right corner
            ctx.beginPath();
            ctx.moveTo(box.x + box.width - len, box.y + box.height);
            ctx.lineTo(box.x + box.width, box.y + box.height);
            ctx.lineTo(box.x + box.width, box.y + box.height - len);
            ctx.stroke();
        }
        
        // Draw elegant label badge
        if (box.width > 80 && box.height > 40) {
            ctx.font = 'bold 11px sans-serif';
            const labelText = currentLang === 'vi' ? ' VÙNG XUẤT ẢNH ' : ' EXPORT REGION ';
            const textWidth = ctx.measureText(labelText).width;
            
            ctx.fillStyle = '#3b82f6';
            // Draw a rounded rect for label badge
            const badgeX = box.x + 8;
            const badgeY = box.y + 8;
            const badgeW = textWidth + 12;
            const badgeH = 20;
            const radius = 4;
            
            ctx.beginPath();
            ctx.moveTo(badgeX + radius, badgeY);
            ctx.lineTo(badgeX + badgeW - radius, badgeY);
            ctx.quadraticCurveTo(badgeX + badgeW, badgeY, badgeX + badgeW, badgeY + radius);
            ctx.lineTo(badgeX + badgeW, badgeY + badgeH - radius);
            ctx.quadraticCurveTo(badgeX + badgeW, badgeY + badgeH, badgeX + badgeW - radius, badgeY + badgeH);
            ctx.lineTo(badgeX + radius, badgeY + badgeH);
            ctx.quadraticCurveTo(badgeX, badgeY + badgeH, badgeX, badgeY + badgeH - radius);
            ctx.lineTo(badgeX, badgeY + radius);
            ctx.quadraticCurveTo(badgeX, badgeY, badgeX + radius, badgeY);
            ctx.closePath();
            ctx.fill();
            
            ctx.fillStyle = '#ffffff';
            ctx.textBaseline = 'middle';
            ctx.fillText(labelText, badgeX + 6, badgeY + badgeH / 2);
        }
        ctx.restore();
    }
    if (interaction.type === 'select-lasso' && interaction.points.length > 1) {
        ctx.save();
        ctx.strokeStyle = '#5c5cff';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(interaction.points[0].x, interaction.points[0].y);
        interaction.points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
        ctx.stroke();
        ctx.restore();
    }
    if (interaction.type === 'draw') {
        ctx.restore();
        drawStrokeObject(interaction.stroke);
        return;
    }
    if (interaction.type === 'shape2d' || interaction.type === 'shape2d-drag') {
        ctx.restore();
        if (['midpoint', 'perpendicularBisector'].includes(interaction.shape)) {
            renderConstructionGuide(interaction.points?.[0], interaction.current);
        }
        if (interaction.shape === 'angleBisector') {
            renderAngleBisectorGuide(interaction.points, interaction.current);
        }
        if (interaction.shape === 'centralSymmetry') {
            renderCentralSymmetryPreview(interaction.points, interaction.current);
            return;
        }
        if (interaction.shape === 'axialSymmetry') {
            renderAxialSymmetryPreview(interaction.points, interaction.current);
            return;
        }
        const preview = getShapePreviewObject(interaction);
        if (preview) drawShapeObject(preview);
        if (interaction.shape === 'parabola3' && interaction.points?.length) {
            ctx.save();
            ctx.setLineDash([]);
            const radius = Math.max(4, 5 / (viewport.scale || 1));
            interaction.points.forEach(point => {
                ctx.beginPath();
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = '#ef4444';
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = Math.max(1.4, 1.4 / (viewport.scale || 1));
                ctx.stroke();
            });
            ctx.restore();
        }
        return;
    }
    if (interaction.type === 'shape3d-drag') {
        ctx.restore();
        if (dist(interaction.points[0], interaction.current) >= DRAG_CREATE_MIN_DISTANCE) {
            let preview;
            const extra = { id: -1, isPreview: true };
            if (interaction.shape === 'cone') {
                preview = makeConeObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'triangularPrism') {
                preview = makeTriangularPrismObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'sphere') {
                preview = makeSphereObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'halfSphere') {
                preview = makeHalfSphereObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'cylinder') {
                preview = makeCylinderObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'truncatedPyramid') {
                preview = makeTruncatedPyramidObject(interaction.points[0], interaction.current, extra);
            } else if (interaction.shape === 'truncatedCone') {
                preview = makeTruncatedConeObject(interaction.points[0], interaction.current, extra);
            } else {
                preview = makeRectangularPrismObject(interaction.points[0], interaction.current, extra);
            }
            drawShapeObject(preview);
        }
        return;
    }
    ctx.restore();
}

function renderEraserPreview() {
    if (eraserCursorEl) return;
    if (!eraserPreview || activeTool !== 'eraser') return;
    const cfg = getEraserConfig();
    ctx.save();
    const isStrokeMode = cfg.mode === 'stroke';
    const isGapMode = cfg.mode === 'gap';
    ctx.strokeStyle = isStrokeMode ? '#ef4444' : (isGapMode ? '#8b5cf6' : '#5c5cff');
    ctx.fillStyle = isStrokeMode ? 'rgba(239, 68, 68, 0.10)' : (isGapMode ? 'rgba(139, 92, 246, 0.08)' : 'rgba(92, 92, 255, 0.08)');
    ctx.lineWidth = 1.5;
    if (isGapMode) ctx.setLineDash([cfg.size * 0.25, cfg.size * 0.18]);
    const size = cfg.size;
    if (cfg.shape === 'square') {
        ctx.fillRect(eraserPreview.x - size / 2, eraserPreview.y - size / 2, size, size);
        ctx.strokeRect(eraserPreview.x - size / 2, eraserPreview.y - size / 2, size, size);
    } else {
        ctx.beginPath();
        ctx.arc(eraserPreview.x, eraserPreview.y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
    ctx.restore();
}

function isNoteObject(obj) {
    return obj?.type === 'text' && obj.kind === 'note';
}

function getCachedImage(src) {
    if (!src) return null;
    let img = bucketFillImageCache.get(src);
    if (img?.getContext) return img;
    if (!img) {
        img = new Image();
        img.onload = () => renderCanvas();
        img.src = src;
        bucketFillImageCache.set(src, img);
    }
    return img.complete ? img : null;
}

function getBitmapWidth(bitmap) {
    return bitmap?.naturalWidth || bitmap?.width || 0;
}

function getBitmapHeight(bitmap) {
    return bitmap?.naturalHeight || bitmap?.height || 0;
}

function makeCanvasFillPattern(renderCtx, style, color, alpha, rotation = 0) {
    const patternCanvas = document.createElement('canvas');
    const size = style === 'checker' ? 16 : 12;
    patternCanvas.width = size;
    patternCanvas.height = size;
    const patternCtx = patternCanvas.getContext('2d');
    const stroke = rgbaFromColor(color, Math.min(1, Math.max(0.16, alpha)));

    patternCtx.clearRect(0, 0, size, size);
    patternCtx.strokeStyle = stroke;
    patternCtx.lineWidth = 1.5;
    if (style === 'grid') {
        patternCtx.beginPath();
        patternCtx.moveTo(0, 0.75);
        patternCtx.lineTo(size, 0.75);
        patternCtx.moveTo(0.75, 0);
        patternCtx.lineTo(0.75, size);
        patternCtx.stroke();
    } else if (style === 'diagonal') {
        patternCtx.beginPath();
        patternCtx.moveTo(-size * 0.25, size);
        patternCtx.lineTo(size, -size * 0.25);
        patternCtx.moveTo(size * 0.5, size * 1.25);
        patternCtx.lineTo(size * 1.25, size * 0.5);
        patternCtx.stroke();
    } else if (style === 'checker') {
        patternCtx.strokeRect(0.75, 0.75, size / 2 - 1.5, size / 2 - 1.5);
        patternCtx.strokeRect(size / 2 + 0.75, size / 2 + 0.75, size / 2 - 1.5, size / 2 - 1.5);
    }

    const pattern = renderCtx.createPattern(patternCanvas, 'repeat');
    if (pattern?.setTransform && rotation) {
        const matrix = new DOMMatrix();
        matrix.rotateSelf(rotation);
        pattern.setTransform(matrix);
    }
    return pattern;
}

function getBucketFillPaint(renderCtx, obj, width, height) {
    const color = obj.fillColor || obj.color || '#f1c40f';
    const alpha = obj.fillAlpha ?? 1;
    const style = obj.fillStyle || 'solid';
    const rotation = obj.fillRotation || 0;
    if (style === 'solid') return rgbaFromColor(color, alpha);
    if (style === 'gradient') {
        const angle = rotation * Math.PI / 180;
        const cx = width / 2;
        const cy = height / 2;
        const length = Math.hypot(width, height) / 2;
        const gradient = renderCtx.createLinearGradient(
            cx - Math.cos(angle) * length,
            cy - Math.sin(angle) * length,
            cx + Math.cos(angle) * length,
            cy + Math.sin(angle) * length
        );
        gradient.addColorStop(0, rgbaFromColor(color, Math.min(1, alpha * 0.22)));
        gradient.addColorStop(1, rgbaFromColor(color, alpha));
        return gradient;
    }
    return makeCanvasFillPattern(renderCtx, style, color, alpha, rotation) || rgbaFromColor(color, alpha);
}

function applyBucketEraserSamples(renderCtx, obj, samples = obj.eraseSamples || []) {
    if (!samples.length) return;
    renderCtx.save();
    renderCtx.globalCompositeOperation = 'destination-out';
    const sx = obj.pixelWidth / Math.max(0.0001, obj.width);
    const sy = obj.pixelHeight / Math.max(0.0001, obj.height);
    samples.forEach(sample => {
        const x = (sample.x - obj.x) * sx;
        const y = (sample.y - obj.y) * sy;
        const size = sample.size * ((sx + sy) / 2);
        renderCtx.beginPath();
        if (sample.shape === 'square') {
            renderCtx.rect(x - size / 2, y - size / 2, size, size);
        } else {
            renderCtx.arc(x, y, size / 2, 0, Math.PI * 2);
        }
        renderCtx.fill();
    });
    renderCtx.restore();
}

function makeBucketMaskCanvas(obj, includeLegacyEraseSamples = true) {
    const maskImg = getCachedImage(obj.maskDataUrl);
    if (!maskImg) return null;
    const pixelWidth = obj.pixelWidth || getBitmapWidth(maskImg) || Math.max(1, Math.round(obj.width));
    const pixelHeight = obj.pixelHeight || getBitmapHeight(maskImg) || Math.max(1, Math.round(obj.height));
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = pixelWidth;
    maskCanvas.height = pixelHeight;
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
    maskCtx.drawImage(maskImg, 0, 0, pixelWidth, pixelHeight);
    if (includeLegacyEraseSamples) applyBucketEraserSamples(maskCtx, obj);
    return { canvas: maskCanvas, ctx: maskCtx, width: pixelWidth, height: pixelHeight };
}

function bucketMaskHasPixels(maskCtx, width, height) {
    const data = maskCtx.getImageData(0, 0, width, height).data;
    for (let i = 3; i < data.length; i += 4) {
        if (data[i] > 0) return true;
    }
    return false;
}

function eraseBucketFillWithSamples(obj, samples) {
    const mask = makeBucketMaskCanvas(obj);
    if (!mask) return [obj];
    applyBucketEraserSamples(mask.ctx, obj, samples);
    if (!bucketMaskHasPixels(mask.ctx, mask.width, mask.height)) return [];
    const nextMaskDataUrl = mask.canvas.toDataURL('image/png');
    bucketFillImageCache.set(nextMaskDataUrl, mask.canvas);
    const { eraseSamples, fixedByEraser, ...cleanObj } = obj;
    return [{
        ...cleanObj,
        maskDataUrl: nextMaskDataUrl,
        pixelWidth: mask.width,
        pixelHeight: mask.height
    }];
}

function bucketFillAlphaAt(obj, point) {
    const mask = makeBucketMaskCanvas(obj);
    const local = getRectObjectLocalPoint(obj, point);
    if (!mask) return pointInRect(local, { x: 0, y: 0, width: obj.width, height: obj.height }) ? 255 : 0;
    const pixelWidth = mask.width;
    const pixelHeight = mask.height;
    const sx = pixelWidth / Math.max(0.0001, obj.width);
    const sy = pixelHeight / Math.max(0.0001, obj.height);
    const px = Math.floor(local.x * sx);
    const py = Math.floor(local.y * sy);
    if (px < 0 || py < 0 || px >= pixelWidth || py >= pixelHeight) return 0;
    return mask.ctx.getImageData(px, py, 1, 1).data[3];
}

function bucketFillIntersectsSample(obj, sample) {
    if (!rectsIntersect(getObjectBounds(obj), getSampleBounds(sample))) return false;
    const step = Math.max(2, sample.size / 4);
    const half = sample.size / 2;
    for (let dy = -half; dy <= half; dy += step) {
        for (let dx = -half; dx <= half; dx += step) {
            if (sample.shape !== 'square' && Math.hypot(dx, dy) > half) continue;
            if (bucketFillAlphaAt(obj, { x: sample.x + dx, y: sample.y + dy }) > 0) return true;
        }
    }
    return bucketFillAlphaAt(obj, sample) > 0;
}

function drawBucketFillObject(obj) {
    const maskImg = getCachedImage(obj.maskDataUrl);
    if (!maskImg && obj.imageDataUrl) {
        const fallbackImg = getCachedImage(obj.imageDataUrl);
        if (!fallbackImg) return;
        ctx.save();
        normalizeRectObjectTransform(obj);
        ctx.globalAlpha = obj.alpha ?? 1;
        ctx.imageSmoothingEnabled = true;
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation || 0);
        ctx.scale(obj.scaleX || 1, obj.scaleY || 1);
        ctx.drawImage(fallbackImg, 0, 0, obj.width, obj.height);
        ctx.restore();
        return;
    }
    if (!maskImg) return;
    const pixelWidth = obj.pixelWidth || getBitmapWidth(maskImg) || Math.max(1, Math.round(obj.width));
    const pixelHeight = obj.pixelHeight || getBitmapHeight(maskImg) || Math.max(1, Math.round(obj.height));
    const paintCanvas = document.createElement('canvas');
    paintCanvas.width = pixelWidth;
    paintCanvas.height = pixelHeight;
    const paintCtx = paintCanvas.getContext('2d');
    paintCtx.fillStyle = getBucketFillPaint(paintCtx, obj, pixelWidth, pixelHeight);
    paintCtx.fillRect(0, 0, pixelWidth, pixelHeight);

    // Create a dilated and anti-aliased mask to eliminate jagged edges and white halos
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = pixelWidth;
    maskCanvas.height = pixelHeight;
    const maskCtx = maskCanvas.getContext('2d');
    const dOffsets = [
        {x: 0, y: 0},
        {x: -1, y: 0}, {x: 1, y: 0}, {x: 0, y: -1}, {x: 0, y: 1},
        {x: -0.7, y: -0.7}, {x: 0.7, y: -0.7}, {x: -0.7, y: 0.7}, {x: 0.7, y: 0.7}
    ];
    dOffsets.forEach((off, index) => {
        maskCtx.globalAlpha = index === 0 ? 1.0 : 0.35;
        maskCtx.drawImage(maskImg, off.x, off.y, pixelWidth, pixelHeight);
    });

    paintCtx.globalCompositeOperation = 'destination-in';
    try {
        paintCtx.filter = 'blur(0.8px)';
    } catch (e) {}
    paintCtx.drawImage(maskCanvas, 0, 0, pixelWidth, pixelHeight);
    try {
        paintCtx.filter = 'none';
    } catch (e) {}
    applyBucketEraserSamples(paintCtx, obj);

    ctx.save();
    normalizeRectObjectTransform(obj);
    ctx.globalAlpha = obj.alpha ?? 1;
    ctx.globalCompositeOperation = obj.composite || 'source-over';
    ctx.imageSmoothingEnabled = true;
    ctx.translate(obj.x, obj.y);
    ctx.rotate(obj.rotation || 0);
    ctx.scale(obj.scaleX || 1, obj.scaleY || 1);
    ctx.drawImage(paintCanvas, 0, 0, obj.width, obj.height);
    ctx.restore();
}

function drawGraphImageObject(obj) {
    const img = getCachedImage(obj.imageDataUrl);
    if (!img) return;
    ctx.save();
    normalizeRectObjectTransform(obj);
    ctx.globalAlpha = obj.alpha ?? 1;
    ctx.imageSmoothingEnabled = true;
    ctx.translate(obj.x, obj.y);
    ctx.rotate(obj.rotation || 0);
    ctx.scale(obj.scaleX || 1, obj.scaleY || 1);
    ctx.drawImage(img, 0, 0, obj.width, obj.height);
    ctx.restore();
}

function drawBoardObject(obj) {
    if (activeEditor?.objectId === obj.id) return;
    if (obj.type === 'shape2d' && (obj.eraseSamples?.length || obj.strokeEraseSamples?.length)) {
        drawMaskedShapeObject(obj);
        return;
    }
    if (obj.type === 'bucketFill') drawBucketFillObject(obj);
    if (obj.type === 'graphImage') drawGraphImageObject(obj);
    if (obj.type === 'stroke') drawStrokeObject(obj);
    if (obj.type === 'shape2d') drawShapeObject(obj);
    if (obj.type === 'text') drawTextObject(obj);
}

function renderTopNoteLayer() {
    let isA4 = workspaceMode !== 'infinite';
    if (isA4) {
        const centers = getPageCenters();
        for (let i = 0; i < pages.length; i++) {
            if ((a4LayoutMode === 'single-page' || a4LayoutMode === '2-pages') && !isPageIndexVisibleInView(i)) continue;
            const p = centers[i];
            ctx.save();
            ctx.beginPath();
            ctx.rect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
            ctx.clip();
            
            boardObjects.forEach(obj => {
                if (isNoteObject(obj)) {
                    const pageIdx = getObjectPageIndex(obj);
                    if (pageIdx === i) {
                        drawBoardObject(obj);
                    }
                }
            });
            ctx.restore();
        }
    } else {
        boardObjects.forEach(obj => {
            if (isNoteObject(obj)) {
                drawBoardObject(obj);
            }
        });
    }
}

function getAdjustedA4GridSize() {
    return GRID_SIZE / getA4ZoomReferenceScale();
}

function drawGridOnCanvas(targetCtx, w, h) {
    const isDot = gridDot && gridDot.classList.contains('active');
    const isHor = gridHor && gridHor.classList.contains('active');
    const isVer = gridVer && gridVer.classList.contains('active');
    if (!isDot && !isHor && !isVer) return;
    
    targetCtx.save();
    const gridColor = getComputedStyle(document.body).getPropertyValue('--grid-color') || 'rgba(0,0,0,0.1)';
    targetCtx.strokeStyle = gridColor;
    targetCtx.fillStyle = gridColor;
    
    const left = -w / 2;
    const right = w / 2;
    const top = -h / 2;
    const bottom = h / 2;
    
    const transform = targetCtx.getTransform();
    const currentScale = Math.sqrt(transform.a * transform.a + transform.b * transform.b) / (targetCtx === ctx ? canvasDpr : 1);
    
    const dpr = (targetCtx === ctx ? canvasDpr : 1);
    const gridScale = currentScale * dpr;
    targetCtx.lineWidth = 1 / gridScale;
    
    // Translate by 0.5 physical device pixels in canvas coordinates to align line strokes perfectly with screen pixels and eliminate anti-aliasing blur
    targetCtx.translate(0.5 / gridScale, 0.5 / gridScale);
    
    let gSizeX = GRID_SIZE;
    let gSizeY = GRID_SIZE;
    if (workspaceMode !== 'infinite') {
        gSizeX = getAdjustedA4GridSize();
        gSizeY = gSizeX;
    }
    
    if (isHor) {
        if (workspaceMode !== 'infinite') {
            for (let y = top; y <= bottom + 0.1; y += gSizeY) {
                targetCtx.beginPath();
                targetCtx.moveTo(left, y);
                targetCtx.lineTo(right, y);
                targetCtx.stroke();
            }
        } else {
            for (let y = 0; y <= bottom; y += gSizeY) {
                targetCtx.beginPath(); targetCtx.moveTo(left, y); targetCtx.lineTo(right, y); targetCtx.stroke();
                if (y > 0) {
                    targetCtx.beginPath(); targetCtx.moveTo(left, -y); targetCtx.lineTo(right, -y); targetCtx.stroke();
                }
            }
        }
    }
    if (isVer) {
        if (workspaceMode !== 'infinite') {
            for (let x = left; x <= right + 0.1; x += gSizeX) {
                targetCtx.beginPath();
                targetCtx.moveTo(x, top);
                targetCtx.lineTo(x, bottom);
                targetCtx.stroke();
            }
        } else {
            for (let x = 0; x <= right; x += gSizeX) {
                targetCtx.beginPath(); targetCtx.moveTo(x, top); targetCtx.lineTo(x, bottom); targetCtx.stroke();
                if (x > 0) {
                    targetCtx.beginPath(); targetCtx.moveTo(-x, top); targetCtx.lineTo(-x, bottom); targetCtx.stroke();
                }
            }
        }
    }
    if (isDot) {
        const radius = 1.5 / currentScale;
        if (workspaceMode !== 'infinite') {
            for (let x = left; x <= right + 0.1; x += gSizeX) {
                for (let y = top; y <= bottom + 0.1; y += gSizeY) {
                    targetCtx.beginPath();
                    targetCtx.arc(x, y, radius, 0, Math.PI * 2);
                    targetCtx.fill();
                }
            }
        } else {
            for (let x = 0; x <= right; x += gSizeX) {
                for (let y = 0; y <= bottom; y += gSizeY) {
                    targetCtx.beginPath(); targetCtx.arc(x, y, radius, 0, Math.PI * 2); targetCtx.fill();
                    if (x > 0) { targetCtx.beginPath(); targetCtx.arc(-x, y, radius, 0, Math.PI * 2); targetCtx.fill(); }
                    if (y > 0) { targetCtx.beginPath(); targetCtx.arc(x, -y, radius, 0, Math.PI * 2); targetCtx.fill(); }
                    if (x > 0 && y > 0) { targetCtx.beginPath(); targetCtx.arc(-x, -y, radius, 0, Math.PI * 2); targetCtx.fill(); }
                }
            }
        }
    }
    targetCtx.restore();
}

function getPaperColorValue() {
    const bg = getComputedStyle(document.body).getPropertyValue('--canvas-bg').trim();
    return bg || '#ffffff';
}

function renderCanvas() {
    constrainA4Viewport();
    updateCurrentPageFromScroll();
    updateA4Scrollbar();
    if (typeof updateA4PageControls === 'function') {
        updateA4PageControls();
    }
    updatePaperPosition();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(canvasDpr, canvasDpr);
    ctx.translate(viewport.x, viewport.y);
    ctx.scale(viewport.scale, viewport.scale);

    let isA4 = workspaceMode !== 'infinite';
    let centers = [];
    if (isA4) {
        centers = getPageCenters();
        
        // 1. Draw card background, shadow & grid for all stacked pages
        for (let i = 0; i < pages.length; i++) {
            if ((a4LayoutMode === 'single-page' || a4LayoutMode === '2-pages') && !isPageIndexVisibleInView(i)) continue;
            const p = centers[i];
            const pageY = p.y;
            const pageW = p.w;
            const pageH = p.h;
            
            ctx.save();
            ctx.shadowColor = document.body.classList.contains('dark-mode') ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.1)';
            ctx.shadowBlur = 12;
            ctx.shadowOffsetY = 4;
            ctx.fillStyle = getPaperColorValue();
            ctx.fillRect(p.x - pageW / 2, pageY - pageH / 2, pageW, pageH);
            ctx.restore();
            
            ctx.save();
            ctx.strokeStyle = document.body.classList.contains('dark-mode') ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';
            ctx.lineWidth = 1;
            ctx.strokeRect(p.x - pageW / 2, pageY - pageH / 2, pageW, pageH);
            ctx.restore();
            
            ctx.save();
            ctx.beginPath();
            ctx.rect(p.x - pageW / 2, pageY - pageH / 2, pageW, pageH);
            ctx.clip();
            
            ctx.translate(p.x, pageY);
            drawGridOnCanvas(ctx, pageW, pageH);
            ctx.restore();
        }
        
        // Draw boardObjects page by page with individual page clipping to prevent bleed-through
        for (let i = 0; i < pages.length; i++) {
            if ((a4LayoutMode === 'single-page' || a4LayoutMode === '2-pages') && !isPageIndexVisibleInView(i)) continue;
            const p = centers[i];
            ctx.save();
            ctx.beginPath();
            ctx.rect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
            ctx.clip();
            
            boardObjects.forEach(obj => {
                if (!isNoteObject(obj)) {
                    const pageIdx = getObjectPageIndex(obj);
                    if (pageIdx === i) {
                        drawBoardObject(obj);
                    }
                }
            });
            ctx.restore();
        }
    } else {
        boardObjects.forEach(obj => {
            if (!isNoteObject(obj)) {
                drawBoardObject(obj);
            }
        });
    }
    laserObjects.forEach(drawStrokeObject);
    if (activeTool === 'shape2d' && (activeShape2d === 'inscribedCircle' || activeShape2d === 'circle3') && hoveredTriangle) {
        const vertices = shapePolygonPoints(hoveredTriangle);
        if (vertices && vertices.length >= 3) {
            ctx.save();
            ctx.strokeStyle = 'rgba(92, 92, 255, 0.75)';
            ctx.shadowColor = 'rgba(92, 92, 255, 0.9)';
            ctx.shadowBlur = 10;
            ctx.lineWidth = Math.max(3, (hoveredTriangle.size || 2) * 1.5 + 2);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(vertices[0].x, vertices[0].y);
            ctx.lineTo(vertices[1].x, vertices[1].y);
            ctx.lineTo(vertices[2].x, vertices[2].y);
            ctx.closePath();
            ctx.stroke();
            ctx.restore();
        }
    }
    if (activeTool === 'shape2d' && (activeShape2d === 'midpoint' || activeShape2d === 'circleTangent') && hoveredCircle) {
        const circle = getCircleGeometry(hoveredCircle);
        if (circle) {
            ctx.save();
            ctx.strokeStyle = 'rgba(92, 92, 255, 0.75)';
            ctx.shadowColor = 'rgba(92, 92, 255, 0.9)';
            ctx.shadowBlur = 10;
            ctx.lineWidth = Math.max(3, (hoveredCircle.size || 2) * 1.5 + 2);
            ctx.beginPath();
            ctx.arc(circle.center.x, circle.center.y, circle.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
    }
    if (activeTool === 'shape2d' && (activeShape2d === 'parallelLine' || activeShape2d === 'perpendicularLine' || activeShape2d === 'axialSymmetry') && hoveredLine) {
        const p = hoveredLine.points || [];
        if (p.length >= 2) {
            ctx.save();
            ctx.strokeStyle = 'rgba(92, 92, 255, 0.75)';
            ctx.shadowColor = 'rgba(92, 92, 255, 0.9)';
            ctx.shadowBlur = 10;
            ctx.lineWidth = Math.max(3, (hoveredLine.size || 2) * 1.5 + 2);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p[0].x, p[0].y);
            ctx.lineTo(p[1].x, p[1].y);
            ctx.stroke();
            ctx.restore();
        }
    }
    if (isA4) {
        if (currentPageIndex >= 0 && currentPageIndex < pages.length) {
            const p = centers[currentPageIndex];
            if (p && isPageIndexVisibleInView(currentPageIndex)) {
                ctx.save();
                ctx.strokeStyle = '#4ade80';
                ctx.lineWidth = 3 / viewport.scale;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                
                const leftX = p.x - p.w / 2;
                const rightX = p.x + p.w / 2;
                const topY = p.y - p.h / 2;
                const bottomY = p.y + p.h / 2;
                
                if (isSeamlessPages) {
                    ctx.beginPath();
                    ctx.moveTo(leftX, topY);
                    ctx.lineTo(leftX, bottomY);
                    ctx.stroke();
                    
                    ctx.beginPath();
                    ctx.moveTo(rightX, topY);
                    ctx.lineTo(rightX, bottomY);
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.strokeRect(leftX, topY, p.w, p.h);
                }
                ctx.restore();
            }
        }
    }

    renderSelectionBounds();
    renderShapeControlPoints();
    if (activeTool === 'export-select') {
        ctx.save();
        ctx.fillStyle = document.body.classList.contains('dark-mode') ? 'rgba(0, 0, 0, 0.45)' : 'rgba(15, 23, 42, 0.3)';
        const v = getViewportWorldBounds();
        if (interaction?.type === 'export-rect') {
            const box = rectFromPoints(interaction.start, interaction.current);
            // 1. Top strip
            ctx.fillRect(v.x, v.y, v.width, Math.max(0, box.y - v.y));
            // 2. Bottom strip
            ctx.fillRect(v.x, box.y + box.height, v.width, Math.max(0, (v.y + v.height) - (box.y + box.height)));
            // 3. Left strip
            ctx.fillRect(v.x, box.y, Math.max(0, box.x - v.x), box.height);
            // 4. Right strip
            ctx.fillRect(box.x + box.width, box.y, Math.max(0, (v.x + v.width) - (box.x + box.width)), box.height);
        } else {
            ctx.fillRect(v.x, v.y, v.width, v.height);
        }
        ctx.restore();
    }
    renderActiveOverlay();
    renderTopNoteLayer();
    renderEraserPreview();
    ctx.restore();
}

function rectFromPoints(a, b) {
    return {
        x: Math.min(a.x, b.x),
        y: Math.min(a.y, b.y),
        width: Math.abs(a.x - b.x),
        height: Math.abs(a.y - b.y)
    };
}

function getShapeBounds(obj) {
    const p = obj.points || [];
    const points = (obj.shape === 'parabola3' || obj.shape === 'interpolationCurve' || FIXED_FRAME_3D_SHAPES.has(obj.shape)) ? [] : [...p, ...shapePolygonPoints(obj)];
    if (obj.shape === 'cone') {
        const geom = coneGeometry(obj);
        if (geom) {
            const { xc, yc, rx, ry, apex, tangentL, tangentR } = geom;
            points.push(
                { x: xc - rx, y: yc },
                { x: xc + rx, y: yc },
                apex,
                tangentL,
                tangentR,
                { x: xc, y: yc + ry }
            );
        }
    }
    if (['rectangularPrism', 'parallelepiped', 'triangularPrism'].includes(obj.shape)) {
        const v = obj.shape === 'triangularPrism' ? triangularPrismVertices(obj) : rectangularPrismVertices(obj);
        if (v) {
            if (obj.shape === 'triangularPrism') {
                points.push(v.a, v.b, v.c, v.a_top, v.b_top, v.c_top);
            } else {
                points.push(v.a, v.b, v.c, v.d, v.e, v.a2, v.b2, v.e2);
            }
        }
    }
    if ((obj.shape === 'sphere' || obj.shape === 'halfSphere') && p.length >= 2) {
        const r = dist(p[0], p[1]);
        points.push({ x: p[0].x - r, y: p[0].y - r }, { x: p[0].x + r, y: p[0].y + r });
    }
    if (['cone', 'cylinder', 'truncatedCone', 'truncatedPyramid'].includes(obj.shape)) {
        const polylines = shapeBoundaryPolylines(obj);
        polylines.forEach(polyline => {
            const pts = boundaryPolylinePoints(polyline);
            points.push(...pts);
        });
    }

    if (obj.shape === 'circleCenter' && p.length >= 2) {
        const r = dist(p[0], p[1]);
        points.push({ x: p[0].x - r, y: p[0].y - r }, { x: p[0].x + r, y: p[0].y + r });
    } else if (obj.shape === 'circle3' && p.length >= 2) {
        const circle = p.length >= 3 ? circleFromThreePoints(p[0], p[1], p[2]) : { center: midpoint(p[0], p[1]), radius: dist(p[0], p[1]) / 2 };
        if (circle) points.push({ x: circle.center.x - circle.radius, y: circle.center.y - circle.radius }, { x: circle.center.x + circle.radius, y: circle.center.y + circle.radius });
    } else if (obj.shape === 'inscribedCircle' && p.length >= 2) {
        const circle = p.length >= 3 ? inscribedCircleFromThreePoints(p[0], p[1], p[2]) : { center: midpoint(p[0], p[1]), radius: dist(p[0], p[1]) / 2 };
        if (circle) points.push({ x: circle.center.x - circle.radius, y: circle.center.y - circle.radius }, { x: circle.center.x + circle.radius, y: circle.center.y + circle.radius });
    } else if (obj.shape === 'ellipse') {
        const ellipse = ellipseGeometry(obj);
        if (ellipse) {
            for (let i = 0; i < 32; i++) {
                const t = i / 32 * Math.PI * 2;
                const x = ellipse.rx * Math.cos(t);
                const y = ellipse.ry * Math.sin(t);
                points.push(rotatePoint({ x: ellipse.center.x + x, y: ellipse.center.y + y }, ellipse.center, ellipse.rotation));
            }
        }
    } else if (obj.shape === 'freeEllipse' && p.length >= 2) {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const rx = Math.max(0.1, Math.abs(p1_unrot.x - p0_unrot.x) / 2);
        const ry = Math.max(0.1, Math.abs(p1_unrot.y - p0_unrot.y) / 2);
        for (let i = 0; i < 32; i++) {
            const t = i / 32 * Math.PI * 2;
            const x = rx * Math.cos(t);
            const y = ry * Math.sin(t);
            points.push(rotatePoint({ x: center.x + x, y: center.y + y }, center, rot));
        }
    } else if (obj.shape === 'halfEllipse') {
        const arc = halfEllipseGeometry(obj);
        if (arc) {
            for (let i = 0; i <= 24; i++) {
                const t = arc.start + (arc.end - arc.start) * i / 24;
                const x = arc.rx * Math.cos(t);
                const y = arc.ry * Math.sin(t);
                points.push(rotatePoint({ x: arc.center.x + x, y: arc.center.y + y }, arc.center, arc.rotation));
            }
        }
    } else if (obj.shape === 'sector') {
        const sector = sectorGeometry(obj);
        if (sector) {
            points.push(sector.center);
            for (let i = 0; i <= 24; i++) {
                const t = sector.start + sector.direction * sector.sweep * i / 24;
                points.push({ x: sector.center.x + sector.radius * Math.cos(t), y: sector.center.y + sector.radius * Math.sin(t) });
            }
        }
    } else if (obj.shape === 'brace') {
        points.push(...sampleBracePolyline(obj));
    } else if (obj.shape === 'parabola3') {
        points.push(...sampleParabolaPolyline(obj));
    } else if (obj.shape === 'interpolationCurve') {
        points.push(...sampleInterpolationCurvePolyline(obj), ...p);
    } else if (obj.shape === 'closedCurve') {
        points.push(...sampleClosedCurvePolyline(obj), ...p);
    }
    const box = boundsFromPoints(points);
    if (!box) return null;
    const pad = (obj.size || 1) / 2;
    return { x: box.x - pad, y: box.y - pad, width: box.width + pad * 2, height: box.height + pad * 2 };
}

function getObjectBounds(obj) {
    if (obj.type === 'graphImage') {
        return boundsFromPoints(getTransformedRectObjectCorners(obj));
    }
    if (obj.type === 'bucketFill') {
        return boundsFromPoints(getTransformedRectObjectCorners(obj));
    }

    if (obj.type === 'text') {
        normalizeObjectTransform(obj);
        const metrics = measureTextObject(obj);
        const corners = getRectCorners({ x: 0, y: 0, width: metrics.width, height: metrics.height })
            .map(point => ({ x: point.x * obj.scaleX, y: point.y * obj.scaleY }))
            .map(point => rotatePoint({ x: obj.x + point.x, y: obj.y + point.y }, { x: obj.x, y: obj.y }, obj.rotation || 0));
        return boundsFromPoints(corners);
    }

    if (obj.type === 'shape2d') return getShapeBounds(obj);

    const points = obj.points || [];
    const xs = points.map(point => point.x);
    const ys = points.map(point => point.y);
    const pad = (obj.size || 1) / 2;
    return {
        x: Math.min(...xs) - pad,
        y: Math.min(...ys) - pad,
        width: Math.max(...xs) - Math.min(...xs) + pad * 2,
        height: Math.max(...ys) - Math.min(...ys) + pad * 2
    };
}

function getSelectionBounds(ids = selectedIds) {
    return unionBounds(boardObjects.filter(obj => ids.has(obj.id)).map(getObjectBounds));
}

function clearSelectionFrame() {
    selectionFrame = null;
}

function getSelectionFrame() {
    if (!selectedIds.size) return null;
    if (selectionFrame) return selectionFrame;
    const box = getSelectionBounds();
    if (!box) return null;
    return { center: getRectCenter(box), width: box.width, height: box.height, rotation: 0 };
}

function frameToBounds(frame) {
    if (!frame) return null;
    return {
        x: frame.center.x - frame.width / 2,
        y: frame.center.y - frame.height / 2,
        width: frame.width,
        height: frame.height
    };
}

function getFrameCorners(frame) {
    const rect = frameToBounds(frame);
    return getRectCorners(rect).map(point => rotatePoint(point, frame.center, frame.rotation || 0));
}

function pointInFrame(point, frame) {
    const local = rotatePoint(point, frame.center, -(frame.rotation || 0));
    return pointInRect(local, frameToBounds(frame));
}

function getSelectionHandles(frame = getSelectionFrame()) {
    if (!frame) return [];
    const selected = getSelectedObjects();
    if (selected.length > 0 && selected.every(obj => obj.locked)) {
        return [];
    }
    const box = frameToBounds(frame);
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const handles = [
        { name: 'nw', type: 'resize', x: box.x, y: box.y },
        { name: 'n', type: 'resize', x: cx, y: box.y },
        { name: 'ne', type: 'resize', x: box.x + box.width, y: box.y },
        { name: 'e', type: 'resize', x: box.x + box.width, y: cy },
        { name: 'se', type: 'resize', x: box.x + box.width, y: box.y + box.height },
        { name: 's', type: 'resize', x: cx, y: box.y + box.height },
        { name: 'sw', type: 'resize', x: box.x, y: box.y + box.height },
        { name: 'w', type: 'resize', x: box.x, y: cy },
        { name: 'rotate', type: 'rotate', x: cx, y: box.y - ROTATE_HANDLE_OFFSET }
    ];
    return handles.map(handle => ({ ...handle, ...rotatePoint(handle, frame.center, frame.rotation || 0) }));
}

function hitSelectionHandle(point) {
    return getSelectionHandles().find(handle => Math.hypot(point.x - handle.x, point.y - handle.y) <= (HANDLE_SIZE * 1.4) / viewport.scale) || null;
}

function rectsIntersect(a, b) {
    return a.x <= b.x + b.width && a.x + a.width >= b.x && a.y <= b.y + b.height && a.y + a.height >= b.y;
}

function getSampleBounds(sample) {
    const size = Math.max(0, sample?.size || 0);
    return {
        x: sample.x - size / 2,
        y: sample.y - size / 2,
        width: size,
        height: size
    };
}

function getSamplesBounds(samples) {
    return unionBounds((samples || []).map(sample => sample.bounds || getSampleBounds(sample)));
}

function boundaryPolylinePoints(polyline) {
    return Array.isArray(polyline) ? polyline : (polyline?.points || []);
}

function distanceToSegment(point, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (dx === 0 && dy === 0) return Math.hypot(point.x - a.x, point.y - a.y);
    const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

function pointInRect(point, rect) {
    return point.x >= rect.x && point.x <= rect.x + rect.width && point.y >= rect.y && point.y <= rect.y + rect.height;
}

function pointInPolygon(point, polygon) {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;
        const intersect = ((yi > point.y) !== (yj > point.y)) && (point.x < (xj - xi) * (point.y - yi) / (yj - yi || 1) + xi);
        if (intersect) inside = !inside;
    }
    return inside;
}

function segmentsIntersect(a, b, c, d) {
    const ccw = (p1, p2, p3) => (p3.y - p1.y) * (p2.x - p1.x) > (p2.y - p1.y) * (p3.x - p1.x);
    return ccw(a, c, d) !== ccw(b, c, d) && ccw(a, b, c) !== ccw(a, b, d);
}

function segmentIntersectsRect(a, b, rect) {
    if (pointInRect(a, rect) || pointInRect(b, rect)) return true;
    const corners = [
        { x: rect.x, y: rect.y },
        { x: rect.x + rect.width, y: rect.y },
        { x: rect.x + rect.width, y: rect.y + rect.height },
        { x: rect.x, y: rect.y + rect.height }
    ];
    return corners.some((corner, index) => segmentsIntersect(a, b, corner, corners[(index + 1) % corners.length]));
}

function strokeHitsPoint(obj, point) {
    const tolerance = Math.max(HIT_TOLERANCE, (obj.size || 1) / 2 + 4);
    for (let i = 1; i < obj.points.length; i++) {
        if (distanceToSegment(point, obj.points[i - 1], obj.points[i]) <= tolerance) return true;
    }
    return obj.points.some(p => Math.hypot(p.x - point.x, p.y - point.y) <= tolerance);
}

function polylineHitsPoint(points, point, tolerance) {
    if (!points?.length) return false;
    for (let i = 1; i < points.length; i++) {
        if (distanceToSegment(point, points[i - 1], points[i]) <= tolerance) return true;
    }
    return points.some(p => dist(p, point) <= tolerance);
}

function shapeHitsPoint(obj, point) {
    const tolerance = Math.max(HIT_TOLERANCE, (obj.size || 1) / 2 + 4);
    const p = obj.points || [];
    if (obj.shape === 'midpoint') return p[0] ? dist(point, p[0]) <= tolerance : false;
    if (obj.shape === 'centralSymmetry') return p[0] ? dist(point, p[0]) <= tolerance : false;
    if (obj.shape === 'axialSymmetry') return p[0] ? dist(point, p[0]) <= tolerance : false;
    if (obj.shape === 'perpendicularBisector') return p.length >= 2 && distanceToSegment(point, p[0], p[1]) <= tolerance;
    if (obj.shape === 'angleBisector') return p.length >= 2 && distanceToSegment(point, p[0], p[1]) <= tolerance;
    if (obj.shape === 'brace') return polylineHitsPoint(sampleBracePolyline(obj), point, tolerance);
    if (obj.shape === 'parabola3') return polylineHitsPoint(sampleParabolaPolyline(obj), point, tolerance);
    if (obj.shape === 'interpolationCurve') return polylineHitsPoint(sampleInterpolationCurvePolyline(obj), point, tolerance);
    if (obj.shape === 'closedCurve') return polylineHitsPoint(sampleClosedCurvePolyline(obj), point, tolerance) || (obj.fill && shapeFillContainsPoint(obj, point));
    const polygon = shapePolygonPoints(obj);
    if (polygon.length) {
        if (obj.fill && pointInPolygon(point, polygon)) return true;
        for (let i = 0; i < polygon.length; i++) {
            if (distanceToSegment(point, polygon[i], polygon[(i + 1) % polygon.length]) <= tolerance) return true;
        }
        return false;
    }
    if (obj.shape === 'circleTangent') return p.length >= 3 && distanceToSegment(point, p[1], p[2]) <= tolerance;
    if (obj.shape === 'line' || obj.shape === 'arrow') return p.length >= 2 && distanceToSegment(point, p[0], p[1]) <= tolerance;
    const box = getShapeBounds(obj);
    if (!box || !pointInRect(point, box)) return false;
    if (obj.fill) return true;
    if (obj.shape === 'circleCenter' && p.length >= 2) return Math.abs(dist(point, p[0]) - dist(p[0], p[1])) <= tolerance;
    if (obj.shape === 'circle3') {
        const circle = p.length >= 3 ? circleFromThreePoints(p[0], p[1], p[2]) : null;
        return circle ? Math.abs(dist(point, circle.center) - circle.radius) <= tolerance : false;
    }
    if (obj.shape === 'inscribedCircle') {
        const circle = p.length >= 3 ? inscribedCircleFromThreePoints(p[0], p[1], p[2]) : null;
        return circle ? Math.abs(dist(point, circle.center) - circle.radius) <= tolerance : false;
    }
    return true;
}

function hitTestObject(obj, point) {
    if (obj.type === 'eraser') return false;
    
    const scale = viewport.scale || 1;
    const worldTol = 3 / scale;
    const strokeTol = (obj.size || 1) / 2 + worldTol;
    
    if (obj.type === 'graphImage') {
        const local = getRectObjectLocalPoint(obj, point);
        return pointInRect(local, { x: -worldTol, y: -worldTol, width: obj.width + worldTol * 2, height: obj.height + worldTol * 2 });
    }
    if (obj.type === 'bucketFill') {
        return bucketFillAlphaAt(obj, point) > 0;
    }
    if (obj.type === 'text') {
        normalizeObjectTransform(obj);
        const metrics = measureTextObject(obj);
        const unrotated = rotatePoint(point, { x: obj.x, y: obj.y }, -(obj.rotation || 0));
        const local = {
            x: (unrotated.x - obj.x) / (obj.scaleX || 1),
            y: (unrotated.y - obj.y) / (obj.scaleY || 1)
        };
        return pointInRect(local, { x: -worldTol, y: -worldTol, width: metrics.width + worldTol * 2, height: metrics.height + worldTol * 2 });
    }
    if (obj.type === 'shape2d') {
        const polylines = shapeBoundaryPolylines(obj);
        if (polylines && polylines.length > 0) {
            for (const polyline of polylines) {
                if (polylineHitsPoint(boundaryPolylinePoints(polyline), point, strokeTol)) return true;
            }
            return false;
        }
        const p = obj.points || [];
        if (p[0]) return dist(point, p[0]) <= strokeTol;
        return false;
    }
    
    // Stroke objects
    if (!obj.points || !obj.points.length) return false;
    for (let i = 1; i < obj.points.length; i++) {
        if (distanceToSegment(point, obj.points[i - 1], obj.points[i]) <= strokeTol) return true;
    }
    return obj.points.some(p => Math.hypot(p.x - point.x, p.y - point.y) <= strokeTol);
}

function findTriangleUnderPoint(point) {
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        const obj = boardObjects[i];
        if (obj.type === 'shape2d' && ['triangle', 'isosceles', 'equilateral'].includes(obj.shape)) {
            const vertices = shapePolygonPoints(obj);
            if (vertices && vertices.length >= 3) {
                if (pointInPolygon(point, vertices)) {
                    return obj;
                }
                const scale = viewport.scale || 1;
                const worldTol = 8 / scale;
                const strokeTol = (obj.size || 1) / 2 + worldTol;
                const outline = [...vertices, vertices[0]];
                if (polylineHitsPoint(outline, point, strokeTol)) {
                    return obj;
                }
            }
        }
    }
    return null;
}

function getCircleGeometry(obj) {
    const p = obj.points || [];
    if (obj.shape === 'circleCenter' && p.length >= 2) {
        return { center: p[0], radius: dist(p[0], p[1]) };
    }
    if (obj.shape === 'circle3' && p.length >= 3) {
        return circleFromThreePoints(p[0], p[1], p[2]);
    }
    if (obj.shape === 'inscribedCircle' && p.length >= 3) {
        return inscribedCircleFromThreePoints(p[0], p[1], p[2]);
    }
    if (obj.shape === 'freeEllipse' && obj.shiftMode && p.length >= 2) {
        const center = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const rot = obj.rotation || 0;
        const p0_unrot = rotatePoint(p[0], center, -rot);
        const p1_unrot = rotatePoint(p[1], center, -rot);
        const box = rectFromPoints(p0_unrot, p1_unrot);
        return {
            center,
            radius: Math.max(0.1, box.width / 2)
        };
    }
    return null;
}

function findCircleUnderPoint(point) {
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        const obj = boardObjects[i];
        if (obj.type === 'shape2d' && ['circleCenter', 'circle3', 'inscribedCircle', 'freeEllipse'].includes(obj.shape)) {
            const circle = getCircleGeometry(obj);
            if (circle) {
                const d = dist(point, circle.center);
                const scale = viewport.scale || 1;
                const tolerance = 12 / scale;
                if (d <= circle.radius + tolerance) {
                    return obj;
                }
            }
        }
    }
    return null;
}

function findLineUnderPoint(point) {
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        const obj = boardObjects[i];
        if (obj.type === 'shape2d' && ['line', 'arrow', 'perpendicularBisector', 'angleBisector', 'circleTangent'].includes(obj.shape)) {
            const p = obj.points || [];
            if (p.length >= 2) {
                if (shapeHitsPoint(obj, point)) {
                    return obj;
                }
            }
        }
    }
    return null;
}

function findTopObject(point, options = {}) {
    const includeLocked = !!options.includeLocked;
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        if (!isNoteObject(boardObjects[i])) continue;
        if (boardObjects[i].locked && !includeLocked) continue;
        if (hitTestObject(boardObjects[i], point)) return boardObjects[i];
    }
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        if (isNoteObject(boardObjects[i])) continue;
        if (boardObjects[i].locked && !includeLocked) continue;
        if (hitTestObject(boardObjects[i], point)) return boardObjects[i];
    }
    return null;
}

function getObjectOutlinePolygon(obj) {
    if (obj.type === 'text') {
        normalizeObjectTransform(obj);
        const metrics = measureTextObject(obj);
        const corners = [
            { x: 0, y: 0 },
            { x: metrics.width, y: 0 },
            { x: metrics.width, y: metrics.height },
            { x: 0, y: metrics.height }
        ];
        return corners.map(p => {
            const scaled = { x: p.x * (obj.scaleX || 1), y: p.y * (obj.scaleY || 1) };
            const rotated = rotatePoint(scaled, { x: 0, y: 0 }, obj.rotation || 0);
            return { x: obj.x + rotated.x, y: obj.y + rotated.y };
        });
    }
    if (obj.type === 'graphImage') {
        const box = getObjectBounds(obj);
        if (!box) return [];
        return [
            { x: box.x, y: box.y },
            { x: box.x + box.width, y: box.y },
            { x: box.x + box.width, y: box.y + box.height },
            { x: box.x, y: box.y + box.height }
        ];
    }
    return [];
}

function segmentIntersectsPolygon(a, b, polygon) {
    if (pointInPolygon(a, polygon) || pointInPolygon(b, polygon)) return true;
    for (let i = 0; i < polygon.length; i++) {
        const next = polygon[(i + 1) % polygon.length];
        if (segmentsIntersect(a, b, polygon[i], next)) return true;
    }
    return false;
}

function polylineIntersectsRect(points, rect) {
    if (!points || !points.length) return false;
    if (pointInRect(points[0], rect)) return true;
    for (let i = 1; i < points.length; i++) {
        if (segmentIntersectsRect(points[i - 1], points[i], rect)) return true;
    }
    return false;
}

function polylineIntersectsPolygon(points, polygon) {
    if (!points || !points.length) return false;
    if (pointInPolygon(points[0], polygon)) return true;
    for (let i = 1; i < points.length; i++) {
        if (segmentIntersectsPolygon(points[i - 1], points[i], polygon)) return true;
    }
    return false;
}

function objectIntersectsRect(obj, rect) {
    if (obj.locked) return false;
    
    if (obj.type === 'stroke') {
        if (!obj.points || !obj.points.length) return false;
        return obj.points.some((p, index) => {
            if (index === 0) return pointInRect(p, rect);
            return segmentIntersectsRect(obj.points[index - 1], p, rect);
        });
    }
    
    if (obj.type === 'shape2d') {
        const polylines = shapeBoundaryPolylines(obj);
        if (polylines && polylines.length > 0) {
            return polylines.some(polyline => polylineIntersectsRect(boundaryPolylinePoints(polyline), rect));
        }
        const p = obj.points || [];
        if (p[0]) return pointInRect(p[0], rect);
        return false;
    }
    
    const outline = getObjectOutlinePolygon(obj);
    if (outline && outline.length > 0) {
        const closedOutline = [...outline, outline[0]];
        return polylineIntersectsRect(closedOutline, rect);
    }
    
    const box = getObjectBounds(obj);
    if (!box) return false;
    const corners = [
        { x: box.x, y: box.y },
        { x: box.x + box.width, y: box.y },
        { x: box.x + box.width, y: box.y + box.height },
        { x: box.x, y: box.y + box.height }
    ];
    return corners.some(p => pointInRect(p, rect));
}

function objectIntersectsLasso(obj, polygon) {
    if (obj.locked) return false;
    if (polygon.length < 3) return false;
    
    if (obj.type === 'stroke') {
        if (!obj.points || !obj.points.length) return false;
        return obj.points.some((p, index) => {
            if (index === 0) return pointInPolygon(p, polygon);
            return segmentIntersectsPolygon(obj.points[index - 1], p, polygon);
        });
    }
    
    if (obj.type === 'shape2d') {
        const polylines = shapeBoundaryPolylines(obj);
        if (polylines && polylines.length > 0) {
            return polylines.some(polyline => polylineIntersectsPolygon(boundaryPolylinePoints(polyline), polygon));
        }
        const p = obj.points || [];
        if (p[0]) return pointInPolygon(p[0], polygon);
        return false;
    }
    
    const outline = getObjectOutlinePolygon(obj);
    if (outline && outline.length > 0) {
        const closedOutline = [...outline, outline[0]];
        return polylineIntersectsPolygon(closedOutline, polygon);
    }
    
    const box = getObjectBounds(obj);
    if (!box) return false;
    const corners = [
        { x: box.x, y: box.y },
        { x: box.x + box.width, y: box.y },
        { x: box.x + box.width, y: box.y + box.height },
        { x: box.x, y: box.y + box.height }
    ];
    return corners.some(p => pointInPolygon(p, polygon));
}

function getResizeAnchor(box, handleName) {
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const anchors = {
        nw: { x: box.x + box.width, y: box.y + box.height },
        n: { x: cx, y: box.y + box.height },
        ne: { x: box.x, y: box.y + box.height },
        e: { x: box.x, y: cy },
        se: { x: box.x, y: box.y },
        s: { x: cx, y: box.y },
        sw: { x: box.x + box.width, y: box.y },
        w: { x: box.x + box.width, y: cy }
    };
    return anchors[handleName] || getRectCenter(box);
}

function getResizeScale(startBox, anchor, handleName, point) {
    const oppositeX = handleName.includes('e') || handleName.includes('w');
    const oppositeY = handleName.includes('n') || handleName.includes('s');
    let scaleX = 1;
    let scaleY = 1;
    if (oppositeX) {
        const startWidth = Math.max(MIN_TRANSFORM_SIZE, Math.abs((handleName.includes('e') ? startBox.x + startBox.width : startBox.x) - anchor.x));
        scaleX = (point.x - anchor.x) / ((handleName.includes('e') ? startBox.x + startBox.width : startBox.x) - anchor.x || 1);
        if (Math.abs(scaleX * startWidth) < MIN_TRANSFORM_SIZE) scaleX = Math.sign(scaleX || 1) * MIN_TRANSFORM_SIZE / startWidth;
    }
    if (oppositeY) {
        const startHeight = Math.max(MIN_TRANSFORM_SIZE, Math.abs((handleName.includes('s') ? startBox.y + startBox.height : startBox.y) - anchor.y));
        scaleY = (point.y - anchor.y) / ((handleName.includes('s') ? startBox.y + startBox.height : startBox.y) - anchor.y || 1);
        if (Math.abs(scaleY * startHeight) < MIN_TRANSFORM_SIZE) scaleY = Math.sign(scaleY || 1) * MIN_TRANSFORM_SIZE / startHeight;
    }
    return { scaleX, scaleY };
}

function lockResizeScaleToAspect(scaleX, scaleY, handleName) {
    const affectsX = handleName.includes('e') || handleName.includes('w');
    const affectsY = handleName.includes('n') || handleName.includes('s');
    if (!affectsX && !affectsY) return { scaleX, scaleY };

    const magnitude = Math.max(
        affectsX ? Math.abs(scaleX) : 1,
        affectsY ? Math.abs(scaleY) : 1,
        MIN_TRANSFORM_SIZE / 100
    );
    return {
        scaleX: (affectsX ? Math.sign(scaleX || 1) : 1) * magnitude,
        scaleY: (affectsY ? Math.sign(scaleY || 1) : 1) * magnitude
    };
}

function isCornerResizeHandle(handleName) {
    return ['nw', 'ne', 'se', 'sw'].includes(handleName);
}

function transformEraserSamples(samples, transformPoint, sizeScale = 1) {
    if (!samples) return samples;
    return samples.map(sample => ({
        ...sample,
        ...transformPoint(sample),
        size: Math.max(0.5, (sample.size || 1) * sizeScale)
    }));
}

function transformObjectConstructionPoints(target, original, transformPoint) {
    if (original.constructionPoints) {
        target.constructionPoints = original.constructionPoints.map(transformPoint);
    }
}

function translateObjectAttachedGeometry(obj, dx, dy) {
    const translate = sample => ({ x: sample.x + dx, y: sample.y + dy });
    if (obj.eraseSamples) obj.eraseSamples = transformEraserSamples(obj.eraseSamples, translate);
    if (obj.strokeEraseSamples) obj.strokeEraseSamples = transformEraserSamples(obj.strokeEraseSamples, translate);
    if (obj.constructionPoints) obj.constructionPoints = obj.constructionPoints.map(translate);
}

function applySelectedTransform(originalObjects, transformPoint, updateObjectTransform = () => {}, transformMaskSize = () => 1, transformMatrix = null) {
    originalObjects.forEach(original => {
        const target = getObjectById(original.id);
        if (!target) return;
        if (target.locked) return;
        if (target.type === 'bucketFill' || target.type === 'graphImage') {
            const corners = getRectCorners(getObjectBounds(original)).map(transformPoint);
            const box = boundsFromPoints(corners);
            if (box) {
                target.x = box.x;
                target.y = box.y;
                target.width = box.width;
                target.height = box.height;
            }
        } else if (target.type === 'text') {
            normalizeObjectTransform(target);
            const nextOrigin = transformPoint({ x: original.x, y: original.y });
            target.x = nextOrigin.x;
            target.y = nextOrigin.y;
            target.scaleX = original.scaleX ?? 1;
            target.scaleY = original.scaleY ?? 1;
            target.rotation = original.rotation ?? 0;
            updateObjectTransform(target, original);
        } else if (target.type === 'shape2d' && target.shape === 'parabola3' && transformMatrix) {
            target.points = original.points.map(clonePoint);
            if (original.constructionPoints) target.constructionPoints = original.constructionPoints.map(clonePoint);
            target.parabolaTransform = original.parabolaTransform || identityMatrix();
            if (original.eraseSamples) {
                target.eraseSamples = original.eraseSamples.map(sample => ({ ...sample }));
            }
            if (original.strokeEraseSamples) {
                target.strokeEraseSamples = original.strokeEraseSamples.map(sample => ({ ...sample }));
            }
            transformParabolaSystem(target, transformMatrix, transformPoint, transformMaskSize(original));
            updateObjectTransform(target, original);
        } else if (target.points) {
            target.points = original.points.map(transformPoint);
            transformObjectConstructionPoints(target, original, transformPoint);
            if (original.eraseSamples) {
                target.eraseSamples = transformEraserSamples(original.eraseSamples, transformPoint, transformMaskSize(original));
            }
            if (original.strokeEraseSamples) {
                target.strokeEraseSamples = transformEraserSamples(original.strokeEraseSamples, transformPoint, transformMaskSize(original));
            }
            updateObjectTransform(target, original);
        }
    });
}

function applyResizeTransform(interactionState, point, shiftKey = false) {
    let { scaleX, scaleY } = getResizeScale(interactionState.startBox, interactionState.anchor, interactionState.handle.name, point);
    
    let isSquareConstrained = false;
    if (shiftKey && interactionState.originalObjects && interactionState.originalObjects.length === 1) {
        const obj = interactionState.originalObjects[0];
        if (obj.type === 'shape2d' && (obj.shape === 'rectangle' || obj.shape === 'freeEllipse')) {
            isSquareConstrained = true;
        }
    }

    if (isSquareConstrained) {
        const W = interactionState.startBox.width;
        const H = interactionState.startBox.height;
        const handleName = interactionState.handle.name;
        if (isCornerResizeHandle(handleName)) {
            const newW = W * Math.abs(scaleX);
            const newH = H * Math.abs(scaleY);
            const maxSize = Math.max(newW, newH, MIN_TRANSFORM_SIZE);
            scaleX = Math.sign(scaleX || 1) * (maxSize / W);
            scaleY = Math.sign(scaleY || 1) * (maxSize / H);
        } else if (handleName === 'e' || handleName === 'w') {
            scaleY = Math.abs(scaleX) * (W / H);
        } else if (handleName === 'n' || handleName === 's') {
            scaleX = Math.abs(scaleY) * (H / W);
        }
    } else if (isCornerResizeHandle(interactionState.handle.name)) {
        ({ scaleX, scaleY } = lockResizeScaleToAspect(scaleX, scaleY, interactionState.handle.name));
    }
    applySelectedTransform(
        interactionState.originalObjects,
        p => scalePoint(p, interactionState.anchor, scaleX, scaleY),
        (target, original) => {
            if (target.type === 'text') {
                target.scaleX = original.scaleX ?? 1;
                target.scaleY = original.scaleY ?? 1;
                if (target.kind !== 'note') {
                    const fontScale = Math.max(Math.abs(scaleX), Math.abs(scaleY));
                    target.fontSize = Math.max(1, Math.round((original.fontSize || 24) * fontScale));
                    target.width = undefined;
                    target.height = undefined;
                } else {
                    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
                    const originalMetrics = measureTextObject(original);
                    target.width = Math.max(NOTE_MIN_WIDTH, originalMetrics.width * baseScale * Math.abs(scaleX));
                    target.height = Math.max(NOTE_MIN_HEIGHT, originalMetrics.height * baseScale * Math.abs(scaleY));
                }
            } else if (typeof original.size === 'number') {
                const scale = (Math.abs(scaleX) + Math.abs(scaleY)) / 2;
                target.size = Math.max(1, original.size * scale);
            }
            if (scaleX < 0) {
                target.flippedX = !original.flippedX;
            } else {
                target.flippedX = !!original.flippedX;
            }
            if (scaleY < 0) {
                target.flippedY = !original.flippedY;
            } else {
                target.flippedY = !!original.flippedY;
            }
            if (target.shape === 'sector' && typeof original.sectorDirection === 'number') {
                const isFlipped = (scaleX * scaleY < 0);
                target.sectorDirection = isFlipped ? -original.sectorDirection : original.sectorDirection;
            }
            if (target.type === 'shape2d' && (target.shape === 'rectangle' || target.shape === 'freeEllipse')) {
                const handleName = interactionState.handle.name;
                if (shiftKey) {
                    target.shiftMode = true;
                } else if (!isCornerResizeHandle(handleName)) {
                    target.shiftMode = false;
                } else {
                    target.shiftMode = !!original.shiftMode;
                }
            }
        },
        () => (Math.abs(scaleX) + Math.abs(scaleY)) / 2,
        scaleMatrix(interactionState.anchor, scaleX, scaleY)
    );
}

function applyRotateTransform(interactionState, point) {
    const startAngle = Math.atan2(interactionState.startPoint.y - interactionState.center.y, interactionState.startPoint.x - interactionState.center.x);
    const currentAngle = Math.atan2(point.y - interactionState.center.y, point.x - interactionState.center.x);
    const delta = currentAngle - startAngle;
    applySelectedTransform(
        interactionState.originalObjects,
        p => rotatePoint(p, interactionState.center, delta),
        (target, original) => {
            if (!(target.type === 'shape2d' && target.shape === 'parabola3')) {
                target.rotation = (original.rotation ?? 0) + delta;
            }
        },
        () => 1,
        rotateMatrix(interactionState.center, delta)
    );
    selectionFrame = {
        ...interactionState.frame,
        center: { ...interactionState.center },
        rotation: (interactionState.frame.rotation || 0) + delta
    };
}

function hitEraserSample(point, sample) {
    if (sample.shape === 'square') {
        return point.x >= sample.x - sample.size / 2 &&
            point.x <= sample.x + sample.size / 2 &&
            point.y >= sample.y - sample.size / 2 &&
            point.y <= sample.y + sample.size / 2;
    }
    return Math.hypot(point.x - sample.x, point.y - sample.y) <= sample.size / 2;
}

function segmentSurvivesEraser(a, b, sample, strokeSize = 1) {
    const effective = { ...sample, size: sample.size + strokeSize };
    if (hitEraserSample(a, effective) || hitEraserSample(b, effective)) return false;
    if (sample.shape === 'square') {
        const rect = { x: sample.x - effective.size / 2, y: sample.y - effective.size / 2, width: effective.size, height: effective.size };
        return !segmentIntersectsRect(a, b, rect);
    }
    return distanceToSegment(sample, a, b) > effective.size / 2;
}

function interpolatePoint(a, b, t) {
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function getCircleEraseInterval(a, b, sample, radius) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const fx = a.x - sample.x;
    const fy = a.y - sample.y;
    const qa = dx * dx + dy * dy;
    const qb = 2 * (fx * dx + fy * dy);
    const qc = fx * fx + fy * fy - radius * radius;
    const startInside = qc <= 0;
    const endInside = (b.x - sample.x) ** 2 + (b.y - sample.y) ** 2 <= radius * radius;

    if (qa === 0) return startInside ? [0, 1] : null;
    const discriminant = qb * qb - 4 * qa * qc;
    if (discriminant < 0) return startInside || endInside ? [0, 1] : null;

    const sqrt = Math.sqrt(discriminant);
    const tA = (-qb - sqrt) / (2 * qa);
    const tB = (-qb + sqrt) / (2 * qa);
    const from = Math.max(0, Math.min(tA, tB));
    const to = Math.min(1, Math.max(tA, tB));
    if (to < 0 || from > 1) return startInside || endInside ? [0, 1] : null;
    return [from, to];
}

function getSquareEraseInterval(a, b, sample, size) {
    const rect = { x: sample.x - size / 2, y: sample.y - size / 2, width: size, height: size };
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    let t0 = 0;
    let t1 = 1;
    const checks = [
        [-dx, a.x - rect.x],
        [dx, rect.x + rect.width - a.x],
        [-dy, a.y - rect.y],
        [dy, rect.y + rect.height - a.y]
    ];

    for (const [p, q] of checks) {
        if (p === 0 && q < 0) return null;
        if (p !== 0) {
            const r = q / p;
            if (p < 0) t0 = Math.max(t0, r);
            else t1 = Math.min(t1, r);
            if (t0 > t1) return null;
        }
    }
    return [t0, t1];
}

function getSegmentVisiblePieces(a, b, sample, strokeSize = 1) {
    const effectiveSize = sample.size + strokeSize;
    const interval = sample.shape === 'square'
        ? getSquareEraseInterval(a, b, sample, effectiveSize)
        : getCircleEraseInterval(a, b, sample, effectiveSize / 2);

    if (!interval) return [[{ ...a }, { ...b }]];
    const [from, to] = interval;
    const pieces = [];
    if (from > 0) pieces.push([{ ...a }, interpolatePoint(a, b, from)]);
    if (to < 1) pieces.push([interpolatePoint(a, b, to), { ...b }]);
    return pieces.filter(piece => Math.hypot(piece[1].x - piece[0].x, piece[1].y - piece[0].y) > 0.5);
}

function objectIntersectsEraserSample(obj, sample) {
    if (obj.locked) return false;
    if (obj.type === 'text' && obj.kind === 'note') return false;
    if (obj.type === 'text') return hitTestObject(obj, sample);
    if (obj.type === 'graphImage') return rectsIntersect(getObjectBounds(obj), getSampleBounds(sample));
    const objBounds = getObjectBounds(obj);
    const sampleBounds = getSampleBounds(sample);
    if (!objBounds || !rectsIntersect(objBounds, sampleBounds)) return false;
    if (obj.type === 'bucketFill') return bucketFillIntersectsSample(obj, sample);
    if (obj.type === 'shape2d') {
        if (['midpoint', 'centralSymmetry', 'axialSymmetry'].includes(obj.shape)) return obj.points?.[0] ? hitEraserSample(obj.points[0], { ...sample, size: sample.size + (obj.size || 1) * 2 }) : false;
        if (obj.fill && sampleIntersectsShapeFill(obj, sample)) return true;
        return shapeBoundaryPolylines(obj).some(polyline => {
            const points = boundaryPolylinePoints(polyline);
            for (let i = 1; i < points.length; i++) {
                if (!segmentSurvivesEraser(points[i - 1], points[i], sample, obj.size || 1)) return true;
            }
            return false;
        });
    }
    if (!obj.points?.length) return false;
    const effective = { ...sample, size: sample.size + (obj.size || 1) };
    if (obj.points.some(point => hitEraserSample(point, effective))) return true;
    for (let i = 1; i < obj.points.length; i++) {
        if (!segmentSurvivesEraser(obj.points[i - 1], obj.points[i], sample, obj.size || 1)) return true;
    }
    return false;
}

function eraseStrokeBySample(obj, sample) {
    if (!obj.points || obj.points.length < 2) return [];
    const pieces = [];
    let current = [];

    const pushCurrent = () => {
        if (current.length > 1) pieces.push(current);
        current = [];
    };

    for (let i = 0; i < obj.points.length - 1; i++) {
        const a = obj.points[i];
        const b = obj.points[i + 1];
        const visiblePieces = getSegmentVisiblePieces(a, b, sample, obj.size || 1);

        if (!visiblePieces.length) {
            pushCurrent();
            continue;
        }

        visiblePieces.forEach((piece, index) => {
            if (index > 0) pushCurrent();
            if (!current.length) current.push(piece[0]);
            current.push(piece[1]);
        });

        if (visiblePieces[visiblePieces.length - 1][1].x !== b.x || visiblePieces[visiblePieces.length - 1][1].y !== b.y) {
            pushCurrent();
        }
    }

    pushCurrent();
    return pieces.map(points => {
        const { eraseSamples, ...cleanObj } = obj;
        return { ...cleanObj, id: nextObjectId++, points };
    });
}

function eraseObjectWithSample(obj, sample) {
    if (obj.type === 'text' && obj.kind === 'note') return [obj];
    if (obj.type === 'stroke') {
        if (!objectIntersectsEraserSample(obj, sample)) return [obj];
        return eraseStrokeBySample(obj, sample);
    }
    if (obj.type === 'shape2d') {
        if (!objectIntersectsEraserSample(obj, sample)) return [obj];
        return [{
            ...obj,
            fixedByEraser: true,
            eraseSamples: [...(obj.eraseSamples || []), { ...sample }]
        }];
    }
    if (obj.type === 'bucketFill') {
        if (!objectIntersectsEraserSample(obj, sample)) return [obj];
        return eraseBucketFillWithSamples(obj, [sample]);
    }
    if (hitTestObject(obj, sample)) return [];
    return [obj];
}

function findTopObjectAtEraserSample(sample) {
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        if (objectIntersectsEraserSample(boardObjects[i], sample)) return boardObjects[i];
    }
    return null;
}

function applyFreeEraserSample(sample) {
    return applyFreeEraserSamples([sample]);
}

function eraseObjectWithSamples(obj, samples) {
    if (!samples.length) return [obj];
    if (obj.type === 'shape2d') {
        const matchingSamples = samples.filter(sample => objectIntersectsEraserSample(obj, sample));
        if (!matchingSamples.length) return [obj];
        return [{
            ...obj,
            fixedByEraser: true,
            eraseSamples: [...(obj.eraseSamples || []), ...matchingSamples.map(sample => ({ ...sample }))]
        }];
    }
    if (obj.type === 'bucketFill') {
        const objBounds = getObjectBounds(obj);
        const matchingSamples = samples.filter(sample => rectsIntersect(objBounds, getSampleBounds(sample)));
        if (!matchingSamples.length) return [obj];
        return eraseBucketFillWithSamples(obj, matchingSamples);
    }
    let replacements = [obj];
    samples.forEach(sample => {
        replacements = replacements.flatMap(item => eraseObjectWithSample(item, sample));
    });
    return replacements;
}

function applyFreeEraserSamples(samples) {
    const nextObjects = [];
    let changed = false;
    const boundedSamples = samples.map(sample => ({ ...sample, bounds: getSampleBounds(sample) }));
    const samplesBounds = getSamplesBounds(boundedSamples);
    if (!samplesBounds) return false;
    boardObjects.forEach(obj => {
        const objBounds = getObjectBounds(obj);
        if (objBounds && !rectsIntersect(objBounds, samplesBounds) && obj.type !== 'text') {
            nextObjects.push(obj);
            return;
        }
        const relevantSamples = objBounds && obj.type !== 'text'
            ? boundedSamples.filter(sample => rectsIntersect(objBounds, sample.bounds))
            : boundedSamples;
        const replacement = eraseObjectWithSamples(obj, relevantSamples);
        if (replacement.length !== 1 || replacement[0] !== obj) changed = true;
        nextObjects.push(...replacement);
    });
    if (changed) {
        boardObjects.splice(0, boardObjects.length, ...nextObjects);
        selectedIds.clear();
        clearSelectionFrame();
    }
    return changed;
}

function getEraserSamplesBetween(from, to) {
    if (!from || !to) return [];
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const size = Math.max(1, to.size || from.size || 1);
    const step = Math.max(1, size * 0.28);
    const count = Math.max(1, Math.ceil(distance / step));
    const samples = [];
    for (let i = 1; i <= count; i++) {
        const t = i / count;
        samples.push({
            x: from.x + (to.x - from.x) * t,
            y: from.y + (to.y - from.y) * t,
            shape: to.shape || from.shape || 'circle',
            size
        });
    }
    return samples;
}

function applyFreeEraserPath(from, to) {
    applyFreeEraserSamples(getEraserSamplesBetween(from, to));
}

function getPolylineLength(points) {
    let length = 0;
    for (let i = 1; i < points.length; i++) {
        length += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }
    return length;
}

function resampleStrokePoints(points, step) {
    if (!points.length) return [];
    const sampled = [{ ...points[0], distance: 0 }];
    let travelled = 0;
    let nextDistance = step;

    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const segmentLength = Math.hypot(b.x - a.x, b.y - a.y);
        if (segmentLength <= 0) continue;

        while (nextDistance <= travelled + segmentLength) {
            const t = (nextDistance - travelled) / segmentLength;
            sampled.push({ ...interpolatePoint(a, b, t), distance: nextDistance });
            nextDistance += step;
        }
        travelled += segmentLength;
    }

    const last = points[points.length - 1];
    if (sampled[sampled.length - 1].distance < travelled) {
        sampled.push({ ...last, distance: travelled });
    }
    return sampled;
}

function splitPolylineByLasso(polyline, polygon, obj, forceDashed = false) {
    if (!polyline || polyline.length < 2) return [];

    const segments = [];
    let currentSegment = { inside: null, points: [] };

    for (let i = 0; i < polyline.length - 1; i++) {
        const a = polyline[i];
        const b = polyline[i + 1];
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const inside = pointInPolygon(mid, polygon);

        if (currentSegment.inside === null) {
            currentSegment.inside = inside;
            currentSegment.points.push(clonePoint(a), clonePoint(b));
        } else if (currentSegment.inside === inside) {
            currentSegment.points.push(clonePoint(b));
        } else {
            segments.push(currentSegment);
            currentSegment = { inside: inside, points: [clonePoint(a), clonePoint(b)] };
        }
    }
    if (currentSegment.points.length > 0) {
        segments.push(currentSegment);
    }

    const startPoint = polyline[0];
    const endPoint = polyline[polyline.length - 1];

    return segments.map(seg => {
        let style = obj.style || 'solid';
        let dash = obj.dash;
        let lineCap = obj.lineCap || 'round';
        
        if (forceDashed) {
            style = 'dashed';
            dash = getDashArray?.('dashed', obj.size || 3) || [6, 5];
            lineCap = 'butt';
        } else if (seg.inside) {
            style = 'dashed';
            dash = getDashArray?.('dashed', obj.size || 3) || [6, 5];
            lineCap = 'butt';
        }

        const isStartSegment = dist(seg.points[0], startPoint) < 0.1;
        const isEndSegment = dist(seg.points[seg.points.length - 1], endPoint) < 0.1;

        let hasArrowHeadStart = false;
        let hasArrowHeadEnd = false;

        if (obj.type === 'shape2d' && obj.shape === 'arrow') {
            const arrowHeadsMode = obj.arrowHeads || (obj.shiftMode ? 'double' : 'single');
            if (isStartSegment && arrowHeadsMode === 'double') {
                hasArrowHeadStart = true;
            }
            if (isEndSegment && (arrowHeadsMode === 'single' || arrowHeadsMode === 'double')) {
                hasArrowHeadEnd = true;
            }
        }

        return {
            id: nextObjectId++,
            type: 'stroke',
            tool: 'pen',
            points: seg.points,
            color: obj.color || '#000000',
            size: obj.size || 3,
            style: style,
            dash: dash,
            lineCap: lineCap,
            alpha: obj.alpha ?? 1,
            composite: obj.composite || 'source-over',
            hasArrowHeadStart,
            hasArrowHeadEnd
        };
    });
}

function applyLassoGapEraser(polygon) {
    if (!polygon || polygon.length < 3) return false;

    let historyPushed = false;
    const nextObjects = [];
    let changed = false;

    boardObjects.forEach(obj => {
        if (obj.type !== 'stroke' && obj.type !== 'shape2d') {
            nextObjects.push(obj);
            return;
        }

        if (!objectIntersectsLasso(obj, polygon)) {
            nextObjects.push(obj);
            return;
        }

        if (!historyPushed) {
            pushHistory();
            historyPushed = true;
        }

        changed = true;

        if (obj.type === 'stroke') {
            const polyline = obj.points || [];
            const step = Math.max(1.5, Math.min(4, getPolylineLength(polyline) / 200));
            const sampled = resampleStrokePoints(polyline, step);
            const pieces = splitPolylineByLasso(sampled, polygon, obj, false);
            nextObjects.push(...pieces);
        } else if (obj.type === 'shape2d') {
            const polylines = shapeBoundaryPolylines(obj);
            polylines.forEach(item => {
                const polyline = Array.isArray(item) ? item : item.points;
                const isHidden = !Array.isArray(item) && item.isHidden;

                const step = Math.max(1.5, Math.min(4, getPolylineLength(polyline) / 200));
                const sampled = resampleStrokePoints(polyline, step);
                const pieces = splitPolylineByLasso(sampled, polygon, obj, isHidden);
                nextObjects.push(...pieces);
            });
        }
    });

    if (changed) {
        boardObjects.splice(0, boardObjects.length, ...nextObjects);
        selectedIds.clear();
        clearSelectionFrame();
    }
    return changed;
}

function addLaserStroke(stroke) {
    stroke.createdAt = performance.now();
    stroke.duration = 1000;
    laserObjects.push(stroke);
    if (!laserAnimationRunning) animateLaserFade();
}

function animateLaserFade() {
    laserAnimationRunning = true;
    const now = performance.now();
    for (let i = laserObjects.length - 1; i >= 0; i--) {
        const elapsed = now - (laserObjects[i].createdAt || now);
        laserObjects[i].alpha = Math.max(0, 1 - elapsed / (laserObjects[i].duration || 1000));
        if (laserObjects[i].alpha <= 0) laserObjects.splice(i, 1);
    }
    renderCanvas();
    if (laserObjects.length) requestAnimationFrame(animateLaserFade);
    else laserAnimationRunning = false;
}

function updateCanvasCursor() {
    if (!canvas) return;
    if (activeTool !== 'eraser' || interaction?.type === 'pan') hideEraserCursor();
    if (interaction?.type === 'pan') canvas.style.cursor = 'grabbing';
    else if (noteHoverAction) canvas.style.cursor = 'pointer';
    else if (activeTool === 'hand') canvas.style.cursor = 'grab';
    else if (activeTool === 'select') canvas.style.cursor = 'default';
    else if (activeTool === 'eraser') canvas.style.cursor = 'none';
    else if (activeTool === 'text' || activeTool === 'stickynote') canvas.style.cursor = 'text';
    else if (activeTool === 'pen') {
        const color = penConfig.color || '#111111';
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" shape-rendering="geometricPrecision">
            <!-- White outline backdrop for extreme contrast and sharpness -->
            <path d="M0 0 L2 6 L5 11 L18 24 L21 27 L27 21 L24 18 L11 5 L6 2 Z" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />
            <!-- Main pen parts -->
            <path d="M5 11 L18 24 L24 18 L11 5 Z" fill="${color}" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M18 24 L21 27 L27 21 L24 18 Z" fill="#333333" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M2 6 L5 11 L11 5 L6 2 Z" fill="#e0cda9" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M0 0 L2 6 L6 2 Z" fill="${color}" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M11 6 L17 12" stroke="#ffffff" stroke-width="1" stroke-linecap="round" />
        </svg>`;
        canvas.style.cursor = `url('data:image/svg+xml;utf8,${encodeURIComponent(svg)}') 0 0, crosshair`;
    }
    else if (activeTool === 'highlight') {
        const color = getColorValue('#tb-highlight', '#f1c40f');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" shape-rendering="geometricPrecision">
            <!-- White outline backdrop for extreme contrast and sharpness -->
            <path d="M 0 4 L 4 0 L 10 6 L 24 20 L 27 23 L 23 27 L 20 24 L 6 10 Z" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />
            <!-- Highlighter parts -->
            <path d="M 10 14 L 20 24 L 24 20 L 14 10 Z" fill="${color}" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M 20 24 L 23 27 L 27 23 L 24 20 Z" fill="${color}" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M 6 10 L 10 6 L 14 10 L 10 14 Z" fill="#555555" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
            <path d="M 0 4 L 4 0 L 10 6 L 6 10 Z" fill="${color}" stroke="#000000" stroke-width="1" stroke-linejoin="round" />
        </svg>`;
        canvas.style.cursor = `url('data:image/svg+xml;utf8,${encodeURIComponent(svg)}') 0 0, crosshair`;
    }
    else canvas.style.cursor = 'crosshair';
}

function updateSelectCursor(point) {
    if (activeTool !== 'select' || interaction) return;
    if (hitShapeControlPoint(point)) {
        canvas.style.cursor = 'grab';
        return;
    }
    const handle = hitSelectionHandle(point);
    const cursorMap = {
        n: 'ns-resize',
        s: 'ns-resize',
        e: 'ew-resize',
        w: 'ew-resize',
        nw: 'nwse-resize',
        se: 'nwse-resize',
        ne: 'nesw-resize',
        sw: 'nesw-resize',
        rotate: 'grab'
    };
    if (handle) {
        canvas.style.cursor = cursorMap[handle.name] || 'default';
        return;
    }
    const box = getSelectionBounds();
    const frame = getSelectionFrame();
    canvas.style.cursor = frame && pointInFrame(point, frame) ? 'move' : 'default';
}

function measureEditorText(text, config) {
    ctx.save();
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const scaledFontSize = config.fontSize / baseScale;
    ctx.font = `${scaledFontSize}px ${config.font}`;
    const rawLines = (text || ' ').split('\n');
    const lineHeight = scaledFontSize * 1.35;
    const padding = (config.kind === 'note' ? NOTE_PADDING : TEXT_PADDING) / baseScale;
    const screen = worldToScreen(activeEditor?.point || { x: 0, y: 0 });
    const viewportRoom = Math.max(NOTE_MIN_WIDTH, (canvasCssSize.width - screen.x - 24) / Math.max(viewport.scale, 0.01));
    const manualLimit = activeEditor?.manualWidth || viewportRoom;
    const noteWrapWidth = Math.max(NOTE_MIN_WIDTH, Math.min(manualLimit, viewportRoom));
    const maxTextWidth = config.kind === 'note' ? Math.max(40, noteWrapWidth - padding * 2) : Infinity;
    const lines = [];
    rawLines.forEach(rawLine => {
        const words = rawLine.split(/(\s+)/);
        let current = '';
        words.forEach(word => {
            const candidate = current + word;
            if (config.kind === 'note' && current && ctx.measureText(candidate).width > maxTextWidth) {
                lines.push(current.trimEnd());
                current = word.trimStart();
            } else {
                current = candidate;
            }
        });
        lines.push(current || ' ');
    });
    const longest = Math.max(...lines.map(line => ctx.measureText(line || ' ').width), 1);
    ctx.restore();
    const minWidth = (config.kind === 'note' ? NOTE_MIN_WIDTH : 24) / baseScale;
    const minHeight = config.kind === 'note' ? (NOTE_MIN_HEIGHT - NOTE_HEADER_HEIGHT) / baseScale : Math.ceil(lineHeight + padding * 2);
    const width = config.kind === 'note'
        ? Math.max(minWidth, Math.min(noteWrapWidth, longest + padding * 2))
        : Math.max(minWidth, longest + padding * 2 + TEXT_EDITOR_EXTRA_WIDTH / baseScale);
    return {
        width,
        height: Math.max(minHeight, lines.length * lineHeight + padding * 2 + TEXT_EDITOR_EXTRA_HEIGHT / baseScale),
        lineHeight,
        padding,
        visualLineCount: lines.length
    };
}

function captureEditorManualSize() {
    if (!activeEditor || activeEditor.kind !== 'note') return;
    const { editor } = activeEditor;
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    const width = ((editor.offsetWidth || parseFloat(editor.style.width) || 0) / viewport.scale) * baseScale;
    const height = (((editor.offsetHeight || parseFloat(editor.style.height) || 0) / viewport.scale) * baseScale) + NOTE_HEADER_HEIGHT;
    if (width && height) {
        activeEditor.manualWidth = Math.max(NOTE_MIN_WIDTH, width);
        activeEditor.manualHeight = Math.max(NOTE_MIN_HEIGHT, height);
    }
}

function applyTextEditorStyles() {
    if (!activeEditor) return;
    const { editor, point, kind } = activeEditor;
    const config = getActiveEditorConfig();
    activeEditor.config = config;
    const screen = worldToScreen(point);
    const editorText = getEditorPlainText(editor);
    const metrics = measureEditorText(editorText || ' ', config);
    const baseScale = workspaceMode === 'infinite' ? 1.0 : getA4BaseScale();
    if (kind === 'note') {
        metrics.width = Math.max(NOTE_MIN_WIDTH / baseScale, metrics.width, (activeEditor.manualWidth || 0) / baseScale);
        metrics.height = Math.max(NOTE_MIN_HEIGHT / baseScale, metrics.height + NOTE_HEADER_HEIGHT / baseScale, (activeEditor.manualHeight || 0) / baseScale);
    }
    const scale = viewport.scale;
    const contentTop = kind === 'note' ? NOTE_HEADER_HEIGHT / baseScale : 0;
    const contentHeight = kind === 'note' ? metrics.height - NOTE_HEADER_HEIGHT / baseScale : metrics.height;
    const blockHeight = (metrics.visualLineCount || (editorText || ' ').split('\n').length) * metrics.lineHeight;
    let paddingTop = metrics.padding;
    if (config.valign === 'middle') paddingTop = Math.max(metrics.padding, (contentHeight - blockHeight) / 2);
    if (config.valign === 'bottom') paddingTop = Math.max(metrics.padding, contentHeight - blockHeight - metrics.padding);

    applyingEditorStyles = true;
    editor.style.left = `${screen.x}px`;
    editor.style.top = `${screen.y + contentTop * scale}px`;
    editor.style.width = `${metrics.width * scale}px`;
    editor.style.height = `${contentHeight * scale}px`;
    editor.style.padding = `${paddingTop * scale}px ${metrics.padding * scale}px ${metrics.padding * scale}px`;
    editor.style.fontFamily = config.font;
    editor.style.fontSize = `${(config.fontSize / baseScale) * scale}px`;
    editor.style.lineHeight = `${(metrics.lineHeight) * scale}px`;
    editor.style.color = config.color;
    editor.style.fontWeight = config.bold ? 'bold' : 'normal';
    editor.style.fontStyle = config.italic ? 'italic' : 'normal';
    const decorations = [];
    if (config.underline) decorations.push('underline');
    if (config.strikethrough) decorations.push('line-through');
    editor.style.textDecoration = decorations.join(' ') || 'none';
    editor.style.textAlign = config.align;
    editor.style.background = kind === 'note'
        ? rgbaFromColor(config.bgColor, 1)
        : (config.borderFill ? rgbaFromColor(config.bgColor, config.bgOpacity) : 'transparent');
    editor.style.borderColor = kind === 'note'
        ? 'rgba(0,0,0,0.16)'
        : (config.borderFill ? config.bgColor : '#5c5cff');
    editor.style.borderStyle = kind === 'text' && !config.borderFill ? 'dashed' : 'solid';
    editor.style.borderWidth = kind === 'note' ? '1px' : '1.5px';
    editor.style.boxShadow = kind === 'note' ? '0 8px 18px rgba(0, 0, 0, 0.16)' : '0 0 0 2px rgba(92, 92, 255, 0.12)';
    editor.style.resize = 'none';
    editor.style.whiteSpace = kind === 'note' ? 'pre-wrap' : 'pre';
    editor.wrap = kind === 'note' ? 'soft' : 'off';
    editor.style.overflowWrap = kind === 'note' ? 'break-word' : 'normal';
    requestAnimationFrame(() => { applyingEditorStyles = false; });

    if (activeEditor.chrome) {
        activeEditor.chrome.style.left = `${screen.x}px`;
        activeEditor.chrome.style.top = `${screen.y}px`;
        activeEditor.chrome.style.width = `${metrics.width * scale}px`;
        activeEditor.chrome.style.height = `${(NOTE_HEADER_HEIGHT / baseScale) * scale}px`;
        activeEditor.chrome.style.background = darkenColor(config.bgColor, 0.13);
        activeEditor.chrome.querySelectorAll('.note-editor-action').forEach(btn => {
            const width = btn.dataset.action === 'pin' ? NOTE_PIN_BUTTON_WIDTH : NOTE_BUTTON_SIZE;
            btn.style.width = `${(width / baseScale) * scale}px`;
            btn.style.height = `${(NOTE_BUTTON_SIZE / baseScale) * scale}px`;
            btn.style.fontSize = `${(12 / baseScale) * scale}px`;
        });
    }

    if (activeEditor.resizeHandles) {
        const w = metrics.width * scale;
        const h = metrics.height * scale;
        const nw = activeEditor.resizeHandles.nw;
        if (nw) {
            nw.style.left = `${screen.x}px`;
            nw.style.top = `${screen.y}px`;
        }
        const ne = activeEditor.resizeHandles.ne;
        if (ne) {
            ne.style.left = `${screen.x + w}px`;
            ne.style.top = `${screen.y}px`;
        }
        const sw = activeEditor.resizeHandles.sw;
        if (sw) {
            sw.style.left = `${screen.x}px`;
            sw.style.top = `${screen.y + h}px`;
        }
        const se = activeEditor.resizeHandles.se;
        if (se) {
            se.style.left = `${screen.x + w}px`;
            se.style.top = `${screen.y + h}px`;
        }
    }
}

function refreshActiveTextEditor() {
    applyTextEditorStyles();
}

function setupNoteResizeDrag(handle, dir) {
    handle.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const startX = e.clientX;
        const startY = e.clientY;
        const startPointX = activeEditor.point.x;
        const startPointY = activeEditor.point.y;
        const startWidth = activeEditor.manualWidth || (activeEditor.editor.offsetWidth / viewport.scale);
        const startHeight = activeEditor.manualHeight || ((activeEditor.editor.offsetHeight / viewport.scale) + NOTE_HEADER_HEIGHT);
        
        const onPointerMove = (moveEv) => {
            if (!activeEditor) return;
            const dx = (moveEv.clientX - startX) / viewport.scale;
            const dy = (moveEv.clientY - startY) / viewport.scale;
            
            let newWidth = startWidth;
            let newHeight = startHeight;
            let newPointX = startPointX;
            let newPointY = startPointY;
            
            if (dir.includes('e')) {
                newWidth = Math.max(NOTE_MIN_WIDTH, startWidth + dx);
            } else if (dir.includes('w')) {
                const potentialWidth = startWidth - dx;
                if (potentialWidth >= NOTE_MIN_WIDTH) {
                    newWidth = potentialWidth;
                    newPointX = startPointX + dx;
                } else {
                    newWidth = NOTE_MIN_WIDTH;
                    newPointX = startPointX + (startWidth - NOTE_MIN_WIDTH);
                }
            }
            
            if (dir.includes('s')) {
                newHeight = Math.max(NOTE_MIN_HEIGHT, startHeight + dy);
            } else if (dir.includes('n')) {
                const potentialHeight = startHeight - dy;
                if (potentialHeight >= NOTE_MIN_HEIGHT) {
                    newHeight = potentialHeight;
                    newPointY = startPointY + dy;
                } else {
                    newHeight = NOTE_MIN_HEIGHT;
                    newPointY = startPointY + (startHeight - NOTE_MIN_HEIGHT);
                }
            }
            
            activeEditor.manualWidth = newWidth;
            activeEditor.manualHeight = newHeight;
            activeEditor.point.x = newPointX;
            activeEditor.point.y = newPointY;
            
            applyTextEditorStyles();
        };
        
        const onPointerUp = () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        };
        
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
    });
}

function setupNoteHeaderDrag(chrome) {
    chrome.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.note-editor-action')) return;
        e.preventDefault();
        e.stopPropagation();
        
        const startX = e.clientX;
        const startY = e.clientY;
        const startPointX = activeEditor.point.x;
        const startPointY = activeEditor.point.y;
        
        const onPointerMove = (moveEv) => {
            if (!activeEditor) return;
            const dx = (moveEv.clientX - startX) / viewport.scale;
            const dy = (moveEv.clientY - startY) / viewport.scale;
            
            activeEditor.point.x = startPointX + dx;
            activeEditor.point.y = startPointY + dy;
            
            applyTextEditorStyles();
        };
        
        const onPointerUp = () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        };
        
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
    });
}

function startTextEditor(point, kind, existingObj = null) {
    commitActiveEditor();
    const initialConfig = existingObj
        ? {
            color: existingObj.color,
            font: existingObj.font,
            fontSize: existingObj.fontSize,
            bold: !!existingObj.bold,
            italic: !!existingObj.italic,
            underline: !!existingObj.underline,
            strikethrough: !!existingObj.strikethrough,
            align: existingObj.align || 'center',
            valign: existingObj.valign || 'middle',
            borderFill: !!existingObj.borderFill,
            bgColor: existingObj.bgColor,
            bgOpacity: existingObj.bgOpacity
        }
        : getTextConfig(kind);
    const editor = document.createElement('div');
    editor.className = `canvas-text-editor ${kind === 'note' ? 'note-editor' : 'text-editor'}`;
    editor.contentEditable = 'true';
    editor.role = 'textbox';
    editor.ariaMultiline = 'true';
    editor.title = '';
    editor.innerHTML = existingObj?.html || escapeHtml(existingObj?.text || '').replace(/\n/g, '<br>');
    editor.spellcheck = false;
    document.body.appendChild(editor);
    let chrome = null;
    if (kind === 'note') {
        chrome = document.createElement('div');
        chrome.className = 'note-editor-header';
        chrome.innerHTML = '<button class="note-editor-action note-pin-action" data-action="pin" title="Ghim">Ghim</button><button class="note-editor-action" data-action="close" title="Close"><i class="fa-solid fa-xmark"></i></button>';
        document.body.appendChild(chrome);
        setupNoteHeaderDrag(chrome);
        chrome.querySelector('[data-action="pin"]')?.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            activeEditor.pinned = !activeEditor.pinned;
            chrome.querySelector('[data-action="pin"]')?.classList.toggle('active', activeEditor.pinned);
        });
        chrome.querySelector('[data-action="close"]')?.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const id = activeEditor?.objectId;
            removeActiveEditor();
            if (id) deleteObjects(new Set([id]));
            else renderCanvas();
        });
    }
    activeEditor = {
        editor,
        chrome,
        point,
        kind,
        objectId: existingObj?.id || null,
        config: initialConfig,
        pinned: !!existingObj?.pinned,
        manualWidth: existingObj?.width || (kind === 'note' ? NOTE_MIN_WIDTH : 0),
        manualHeight: existingObj?.height || (kind === 'note' ? NOTE_MIN_HEIGHT : 0),
        resizeObserver: null,
        resizeHandles: null,
        savedRange: null,
        baseConfig: initialConfig
    };
    if (kind === 'note') {
        activeEditor.resizeHandles = {};
        ['nw', 'ne', 'sw', 'se'].forEach(dir => {
            const handle = document.createElement('div');
            handle.className = `note-resize-handle ${dir}`;
            document.body.appendChild(handle);
            activeEditor.resizeHandles[dir] = handle;
            setupNoteResizeDrag(handle, dir);
        });
    }
    chrome?.querySelector('[data-action="pin"]')?.classList.toggle('active', activeEditor.pinned);
    if (existingObj) syncPropertyMenuForSelection(kind === 'note' ? 'stickynote' : 'text');

    editor.addEventListener('input', () => {
        hideContextHint();
        saveActiveEditorSelection();
        updateActiveTextToolbarState();
        applyTextEditorStyles();
    });
    editor.addEventListener('keyup', () => {
        saveActiveEditorSelection();
        updateActiveTextToolbarState();
    });
    editor.addEventListener('mouseup', () => {
        saveActiveEditorSelection();
        updateActiveTextToolbarState();
        captureEditorManualSize();
        applyTextEditorStyles();
    });
    editor.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            cancelCurrentAction();
        }
    });
    if (kind === 'note' && window.ResizeObserver) {
        activeEditor.resizeObserver = new ResizeObserver(() => {
            if (!activeEditor || applyingEditorStyles) return;
            captureEditorManualSize();
            applyTextEditorStyles();
        });
        activeEditor.resizeObserver.observe(editor);
    }
    applyTextEditorStyles();
    showContextHint(i18n[currentLang].math_text_hint || i18n.vi.math_text_hint);
    requestAnimationFrame(() => {
        editor.focus();
        const range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        saveActiveEditorSelection();
    });
}

function removeActiveEditor() {
    activeEditor?.resizeObserver?.disconnect?.();
    activeEditor?.chrome?.remove();
    activeEditor?.editor.remove();
    if (activeEditor?.resizeHandles) {
        Object.values(activeEditor.resizeHandles).forEach(h => h.remove());
    }
    activeEditor = null;
}

function commitActiveEditor() {
    if (!activeEditor) return;
    captureEditorManualSize();
    const { editor, point, kind, objectId, manualWidth, manualHeight, pinned } = activeEditor;
    const config = getActiveEditorConfig();
    const text = getEditorPlainText(editor);
    const html = normalizeEditorHtmlForBaseConfig(getEditorHtml(editor));
    removeActiveEditor();
    if (kind !== 'note' && !text.trim()) {
        if (objectId) deleteObjects(new Set([objectId]));
        return;
    }

    const payload = {
        type: 'text',
        text,
        html,
        x: point.x,
        y: point.y,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        width: kind === 'note' ? Math.max(NOTE_MIN_WIDTH, manualWidth || NOTE_MIN_WIDTH) : undefined,
        height: kind === 'note' ? Math.max(NOTE_MIN_HEIGHT, manualHeight || NOTE_MIN_HEIGHT) : undefined,
        pinned: kind === 'note' ? pinned : false,
        ...config
    };

    if (objectId) {
        const target = getObjectById(objectId);
        if (target) {
            pushHistory();
            Object.assign(target, payload, { id: objectId });
            renderCanvas();
        }
        return;
    }

    pushHistory();
    const id = nextObjectId++;
    boardObjects.push({
        id,
        ...payload
    });
    clearSelectionFrame();
    if (shouldReturnToSelectAfterCreate('text', kind)) {
        selectedIds = new Set([id]);
        selectTool('select');
        updatePropertyMenuForSelection();
    } else {
        selectedIds.clear();
    }
    renderCanvas();
}

function deleteObjects(ids, recordHistory = true) {
    if (!ids.size) return;
    const toDelete = new Set([...ids].filter(id => {
        const obj = getObjectById(id);
        return obj && !obj.locked;
    }));
    if (!toDelete.size) return;
    if (recordHistory) pushHistory();
    for (let i = boardObjects.length - 1; i >= 0; i--) {
        if (toDelete.has(boardObjects[i].id)) boardObjects.splice(i, 1);
    }
    for (const id of toDelete) {
        selectedIds.delete(id);
    }
    clearSelectionFrame();
    renderCanvas();
}

function selectAllObjects() {
    commitActiveEditor();
    resetBrowserFocusAndSelection();
    interaction = null;
    eraserPreview = null;
    
    const filteredObjects = workspaceMode === 'infinite'
        ? boardObjects
        : boardObjects.filter(obj => isObjectOnPage(obj, currentPageIndex));
        
    selectedIds = new Set(filteredObjects.map(obj => obj.id));
    clearSelectionFrame();
    selectTool('select');
    updatePropertyMenuForSelection();
    renderCanvas();
}

function cancelCurrentAction() {
    interaction = null;
    eraserPreview = null;
    selectedIds.clear();
    clearSelectionFrame();
    closeObjectContextMenu();
    removeActiveEditor();
    closeShapeSubmenus();
    shortcutsModal?.classList.remove('show');
    aboutModal?.classList.remove('show');
    selectTool('select');
    renderCanvas();
}

function getShapeHint(shape = activeShape2d) {
    return getShapeStepHint(shape, 0);
}

function getShapeStepHint(shape = activeShape2d, placedCount = 0) {
    if (shape === 'circleTangent') {
        const isCircleFirst = interaction && interaction.type === 'shape2d' && interaction.shape === 'circleTangent' && interaction.mode === 'circle-first';
        if (placedCount === 0) {
            return currentLang === 'vi'
                ? "Click điểm thứ nhất nằm ngoài đường tròn, hoặc click trực tiếp vào đường tròn."
                : "Click a point outside the circle, or click directly on the circle.";
        } else if (placedCount === 1) {
            if (isCircleFirst) {
                return currentLang === 'vi'
                    ? "Di chuyển chuột để chọn tiếp điểm trên đường tròn, click để xác định."
                    : "Move mouse to choose the tangent point on the circle, click to confirm.";
            } else {
                return currentLang === 'vi'
                    ? "Click vào đường tròn để vẽ tiếp tuyến."
                    : "Click on the circle to draw the tangent.";
            }
        }
    }
    if (shape === 'axialSymmetry' && placedCount === 1) {
        return currentLang === 'vi'
            ? "Click điểm đầu của trục [2] (hoặc click vào đường thẳng có sẵn làm trục đối xứng)."
            : "Click the first axis point [2] (or click an existing line as the symmetry axis).";
    }
    if (shape === 'parallelLine' || shape === 'perpendicularLine') {
        const refLineExists = interaction && interaction.type === 'shape2d' && interaction.shape === shape && interaction.refLine;
        if (placedCount === 0) {
            return currentLang === 'vi' 
                ? "Click đường thẳng có sẵn (hoặc click điểm thứ nhất để tự định nghĩa đường thẳng)." 
                : "Click an existing line (or click the first point to define a line).";
        } else if (placedCount === 1) {
            if (refLineExists) {
                return currentLang === 'vi' 
                    ? "Click điểm mà đường thẳng đi qua." 
                    : "Click the point that the line passes through.";
            } else {
                return currentLang === 'vi' 
                    ? "Click điểm thứ hai để xác định đường thẳng tham chiếu." 
                    : "Click the second point to define the reference line.";
            }
        } else if (placedCount === 2) {
            return currentLang === 'vi' 
                ? "Click điểm mà đường thẳng đi qua." 
                : "Click the point that the line passes through.";
        }
    }
    const stepHints = {
        vi: {
            line: ['Click và kéo thả. Giữ Shift để vẽ đường thẳng ngang (hoặc đứng).'],
            arrow: ['Click và kéo thả. Giữ Shift để vẽ ngang hoặc dọc. Chọn 1 đầu/2 đầu trên thanh công cụ.'],
            triangle: ['Click đỉnh thứ nhất.', 'Click đỉnh thứ hai.', 'Click đỉnh thứ ba.'],
            isosceles: ['Click điểm đầu cạnh đáy.', 'Click điểm cuối cạnh đáy.', 'Click phía đỉnh. Giữ Shift: tam giác đều.'],
            rectangle: ['Kéo theo đường chéo để tạo hình. Giữ Shift: hình vuông.'],
            parallelogram: ['Click đỉnh thứ nhất.', 'Click đỉnh thứ hai.', 'Click đỉnh thứ ba. Giữ Shift: hình thoi.'],
            circleCenter: ['Click tâm.', 'Click điểm trên đường tròn.'],
            circle3: ['Click điểm thứ nhất trên đường tròn (hoặc click vào tam giác có sẵn).', 'Click điểm thứ hai.', 'Click điểm thứ ba.'],
            inscribedCircle: ['Click đỉnh tam giác thứ nhất (hoặc click vào tam giác có sẵn).', 'Click đỉnh tam giác thứ hai.', 'Click đỉnh tam giác thứ ba.'],
            circleTangent: ['Click điểm thứ nhất [1] nằm ngoài đường tròn.', 'Click vào đường tròn để vẽ tiếp tuyến.'],
            ellipse: ['Click tiêu điểm thứ nhất.', 'Click tiêu điểm thứ hai.', 'Click điểm nằm trên elip.'],
            freeEllipse: ['Kéo theo khung để tạo elip. Giữ Shift: hình tròn.'],
            halfEllipse: ['Click đầu mút thứ nhất.', 'Click đầu mút thứ hai.', 'Click để chọn độ cong. Giữ Shift: nửa đường tròn.'],
            sector: ['Click tâm.', 'Click điểm bán kính.', 'Click để chọn góc quạt.'],
            midpoint: ['Kéo từ điểm 1 đến điểm 2 để tạo trung điểm (hoặc click vào đường tròn có sẵn).'],
            centralSymmetry: ['Click điểm cần đối xứng [1].', 'Click tâm đối xứng [2].'],
            axialSymmetry: ['Click điểm cần đối xứng [1].', 'Click điểm đầu của trục [2].', 'Click điểm thứ hai của trục [3].'],
            perpendicularBisector: ['Kéo từ điểm 1 đến điểm 2 để tạo đường trung trực.'],
            angleBisector: ['Click đỉnh góc.', 'Click điểm trên cạnh thứ nhất.', 'Click điểm trên cạnh thứ hai.'],
            brace: ['Kéo như đường thẳng để vẽ ngoặc nhọn.'],
            parabola3: ['Click điểm thứ nhất.', 'Click điểm thứ hai.', 'Click điểm thứ ba.'],
            interpolationCurve: ['Click điểm thứ nhất.', 'Click điểm tiếp theo. Enter hoặc chuột phải để chốt.'],
            freePolygon: ['Click đỉnh thứ nhất.', 'Click đỉnh tiếp theo. Enter, chuột phải, hoặc click lại điểm đầu để chốt.'],
            closedCurve: ['Click điểm thứ nhất.', 'Click điểm tiếp theo. Enter, chuột phải, hoặc click lại điểm đầu để chốt.']
        },
        en: {
            line: ['Click and drag. Hold Shift to draw a horizontal (or vertical) line.'],
            arrow: ['Click and drag. Hold Shift to draw horizontally or vertically. Pick single/double head in the toolbar.'],
            triangle: ['Click the first vertex.', 'Click the second vertex.', 'Click the third vertex.'],
            isosceles: ['Click the first base point.', 'Click the second base point.', 'Click the apex side. Hold Shift for equilateral.'],
            rectangle: ['Drag by the diagonal. Hold Shift for square.'],
            parallelogram: ['Click the first vertex.', 'Click the second vertex.', 'Click the third vertex. Hold Shift for rhombus.'],
            circleCenter: ['Click the center.', 'Click a point on the circle.'],
            circle3: ['Click the first point on the circle (or click on an existing triangle).', 'Click the second point.', 'Click the third point.'],
            inscribedCircle: ['Click the first triangle vertex (or click on an existing triangle).', 'Click the second vertex.', 'Click the third vertex.'],
            circleTangent: ['Click the first point [1] outside the circle.', 'Click on the circle to draw the tangent.'],
            ellipse: ['Click the first focus.', 'Click the second focus.', 'Click a point on the ellipse.'],
            freeEllipse: ['Drag by the bounding box. Hold Shift for circle.'],
            halfEllipse: ['Click the first endpoint.', 'Click the second endpoint.', 'Click to set the curve. Hold Shift for semicircle.'],
            sector: ['Click the center.', 'Click the radius point.', 'Click to set the sector angle.'],
            midpoint: ['Drag from point 1 to point 2 to create the midpoint (or click on an existing circle).'],
            centralSymmetry: ['Click the source point [1].', 'Click the center [2].'],
            axialSymmetry: ['Click the source point [1].', 'Click the first axis point [2].', 'Click the second axis point [3].'],
            perpendicularBisector: ['Drag from point 1 to point 2 to create the perpendicular bisector.'],
            angleBisector: ['Click the angle vertex.', 'Click a point on the first side.', 'Click a point on the second side.'],
            brace: ['Drag like a line to draw a brace.'],
            parabola3: ['Click the first point.', 'Click the second point.', 'Click the third point.'],
            interpolationCurve: ['Click the first point.', 'Click the next point. Press Enter or right-click to finish.'],
            freePolygon: ['Click the first vertex.', 'Click the next vertex. Press Enter, right-click, or click the first point to finish.'],
            closedCurve: ['Click the first point.', 'Click the next point. Press Enter, right-click, or click the first point to finish.']
        }
    };
    const localized = stepHints[currentLang]?.[shape] || stepHints.vi[shape];
    if (localized?.length) return localized[Math.min(placedCount, localized.length - 1)];
    const key = {
        line: 'hint_shape_line',
        arrow: 'hint_shape_arrow',
        triangle: 'hint_shape_triangle',
        isosceles: 'hint_shape_isosceles',
        rectangle: 'hint_shape_rectangle',
        parallelogram: 'hint_shape_parallelogram',
        circleCenter: 'hint_shape_circle_center',
        circle3: 'hint_shape_circle_3pts',
        inscribedCircle: 'hint_shape_inscribed_circle',
        circleTangent: 'hint_shape_circle_tangent',
        ellipse: 'hint_shape_ellipse',
        halfEllipse: 'hint_shape_half_ellipse',
        freeEllipse: 'hint_shape_free_ellipse',
        sector: 'hint_shape_sector',
        midpoint: 'hint_shape_midpoint',
        perpendicularBisector: 'hint_shape_perpendicular_bisector',
        angleBisector: 'hint_shape_angle_bisector',
        brace: 'hint_shape_brace',
        centralSymmetry: 'hint_shape_central_symmetry',
        axialSymmetry: 'hint_shape_axial_symmetry',
        parabola3: 'hint_shape_parabola3',
        interpolationCurve: 'hint_shape_interpolation_curve',
        freePolygon: 'hint_shape_free_polygon',
        closedCurve: 'hint_shape_closed_curve'
    }[shape];
    return i18n[currentLang][key] || i18n.vi[key] || '';
}

function finishCreatedShape(shapeObject) {
    if (!shapeObject) {
        interaction = null;
        renderCanvas();
        return;
    }
    const splitObjects = splitA4StrokeOrObject(shapeObject);
    splitObjects.forEach(obj => {
        boardObjects.push(obj);
    });
    interaction = null;
    clearSelectionFrame();
    const createScope = ['rectangularPrism', 'cone', 'parallelepiped', 'triangularPrism', 'sphere', 'halfSphere', 'cylinder', 'truncatedPyramid', 'truncatedCone'].includes(shapeObject.shape) ? 'shape3d' : 'shape2d';
    if (shouldReturnToSelectAfterCreate(createScope, shapeObject.shape)) {
        selectedIds = new Set(splitObjects.map(obj => obj.id));
        selectTool('select');
        updatePropertyMenuForSelection();
    } else {
        selectedIds.clear();
        showContextHint(getShapeStepHint(shapeObject.shape, 0));
    }
}

function startShape2dDrag(point, e) {
    selectedIds.clear();
    clearSelectionFrame();
    interaction = {
        type: 'shape2d-drag',
        shape: activeShape2d,
        points: [clonePoint(point)],
        current: clonePoint(point),
        shiftKey: !!e.shiftKey
    };
    showContextHint(getShapeStepHint(activeShape2d, 0));
    renderCanvas();
}

function handleShape2dClick(point, e) {
    if (activeShape2d === 'parallelLine' || activeShape2d === 'perpendicularLine') {
        if (!interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d) {
            selectedIds.clear();
            clearSelectionFrame();
            interaction = {
                type: 'shape2d',
                shape: activeShape2d,
                refLine: hoveredLine,
                points: [clonePoint(point)],
                current: clonePoint(point),
                shiftKey: !!e.shiftKey
            };
            showContextHint(getShapeStepHint(activeShape2d, 1));
            renderCanvas();
            return;
        } else {
            if (interaction.refLine) {
                const rp = interaction.refLine.points || [];
                if (rp.length >= 2) {
                    const refVector = { x: rp[1].x - rp[0].x, y: rp[1].y - rp[0].y };
                    const refLen = dist(rp[0], rp[1]);
                    const len = Math.max(0.0001, Math.hypot(refVector.x, refVector.y));
                    let ux = refVector.x / len;
                    let uy = refVector.y / len;
                    if (activeShape2d === 'perpendicularLine') {
                        const tx = -uy;
                        const ty = ux;
                        ux = tx;
                        uy = ty;
                    }
                    const A = { x: point.x - ux * refLen / 2, y: point.y - uy * refLen / 2 };
                    const B = { x: point.x + ux * refLen / 2, y: point.y + uy * refLen / 2 };
                    const shapeObject = makeShapeObject('line', [A, B], false);
                    if (shapeObject) {
                        pushHistory();
                        finishCreatedShape(shapeObject);
                    }
                }
                interaction = null;
                hoveredLine = null;
                renderCanvas();
                return;
            } else {
                if (interaction.points.length === 1) {
                    interaction.points.push(clonePoint(point));
                    showContextHint(getShapeStepHint(activeShape2d, 2));
                    renderCanvas();
                    return;
                } else if (interaction.points.length === 2) {
                    const p1 = interaction.points[0];
                    const p2 = interaction.points[1];
                    const refVector = { x: p2.x - p1.x, y: p2.y - p1.y };
                    const refLen = dist(p1, p2);
                    const len = Math.max(0.0001, Math.hypot(refVector.x, refVector.y));
                    let ux = refVector.x / len;
                    let uy = refVector.y / len;
                    if (activeShape2d === 'perpendicularLine') {
                        const tx = -uy;
                        const ty = ux;
                        ux = tx;
                        uy = ty;
                    }
                    const A = { x: point.x - ux * refLen / 2, y: point.y - uy * refLen / 2 };
                    const B = { x: point.x + ux * refLen / 2, y: point.y + uy * refLen / 2 };
                    const shapeObject = makeShapeObject('line', [A, B], false);
                    if (shapeObject) {
                        pushHistory();
                        finishCreatedShape(shapeObject);
                    }
                    interaction = null;
                    hoveredLine = null;
                    renderCanvas();
                    return;
                }
            }
        }
    }
    if (activeShape2d === 'circleTangent') {
        const circleObj = findCircleUnderPoint(point);
        const isFirstClick = !interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d;
        
        if (isFirstClick) {
            selectedIds.clear();
            clearSelectionFrame();
            
            if (circleObj) {
                // Circle clicked first! Mode B (Circle-First)
                const circle = getCircleGeometry(circleObj);
                if (circle) {
                    const theta = Math.atan2(point.y - circle.center.y, point.x - circle.center.x);
                    const T = {
                        x: circle.center.x + circle.radius * Math.cos(theta),
                        y: circle.center.y + circle.radius * Math.sin(theta)
                    };
                    interaction = {
                        type: 'shape2d',
                        shape: activeShape2d,
                        mode: 'circle-first',
                        circleId: circleObj.id,
                        circleCenter: circle.center,
                        circleRadius: circle.radius,
                        points: [T],
                        current: clonePoint(point),
                        shiftKey: !!e.shiftKey
                    };
                    showContextHint(getShapeStepHint(activeShape2d, 1));
                    renderCanvas();
                    return;
                }
            }
            
            // Standard Mode: point clicked first (Point-First)
            interaction = {
                type: 'shape2d',
                shape: activeShape2d,
                mode: 'point-first',
                points: [clonePoint(point)],
                current: clonePoint(point),
                shiftKey: !!e.shiftKey
            };
            showContextHint(getShapeStepHint(activeShape2d, 1));
            renderCanvas();
            return;
            
        } else {
            // Second click
            if (interaction.mode === 'circle-first') {
                let circle = null;
                if (interaction.circleId) {
                    const circleObj = getObjectById(interaction.circleId);
                    if (circleObj) {
                        circle = getCircleGeometry(circleObj);
                    }
                }
                if (!circle && interaction.circleCenter) {
                    circle = { center: interaction.circleCenter, radius: interaction.circleRadius };
                }
                
                if (circle) {
                    const theta = Math.atan2(point.y - circle.center.y, point.x - circle.center.x);
                    const T = {
                        x: circle.center.x + circle.radius * Math.cos(theta),
                        y: circle.center.y + circle.radius * Math.sin(theta)
                    };
                    const ux = -Math.sin(theta);
                    const uy = Math.cos(theta);
                    const A = { x: T.x - ux * 100, y: T.y - uy * 100 };
                    const B = { x: T.x + ux * 100, y: T.y + uy * 100 };
                    
                    const shapeObject = makeShapeObject('circleTangent', [T, A, B], false, {
                        circleId: interaction.circleId,
                        circleCenter: circle.center,
                        circleRadius: circle.radius
                    });
                    if (shapeObject) {
                        pushHistory();
                        finishCreatedShape(shapeObject);
                    }
                }
                interaction = null;
                hoveredCircle = null;
                renderCanvas();
                return;
                
            } else {
                // Point-First Mode second click: clicked point p1 first, now clicked a circle
                if (!circleObj) {
                    showContextHint(currentLang === 'vi' ? "Không thể vẽ, vui lòng thực hiện theo hướng dẫn" : "Cannot draw, please follow instructions");
                    interaction = null;
                    hoveredCircle = null;
                    renderCanvas();
                    return;
                }
                const circle = getCircleGeometry(circleObj);
                if (!circle) {
                    showContextHint(currentLang === 'vi' ? "Không thể vẽ, vui lòng thực hiện theo hướng dẫn" : "Cannot draw, please follow instructions");
                    interaction = null;
                    hoveredCircle = null;
                    renderCanvas();
                    return;
                }
                const p1 = interaction.points[0];
                const d = dist(p1, circle.center);
                if (d < circle.radius - 0.0001) {
                    showContextHint(currentLang === 'vi' ? "Không thể vẽ, điểm thứ nhất phải nằm ngoài đường tròn" : "Cannot draw, the first point must be outside the circle");
                    interaction = null;
                    hoveredCircle = null;
                    renderCanvas();
                    return;
                }
                
                const theta = Math.atan2(p1.y - circle.center.y, p1.x - circle.center.x);
                const alpha = Math.acos(Math.min(1, circle.radius / d));
                const t1 = {
                    x: circle.center.x + circle.radius * Math.cos(theta + alpha),
                    y: circle.center.y + circle.radius * Math.sin(theta + alpha)
                };
                const t2 = {
                    x: circle.center.x + circle.radius * Math.cos(theta - alpha),
                    y: circle.center.y + circle.radius * Math.sin(theta - alpha)
                };
                const T = dist(point, t1) < dist(point, t2) ? t1 : t2;
                
                const A = clonePoint(p1);
                const B = { x: T.x * 2 - A.x, y: T.y * 2 - A.y };
                
                const shapeObject = makeShapeObject('circleTangent', [T, A, B], false, {
                    circleId: circleObj.id,
                    circleCenter: circle.center,
                    circleRadius: circle.radius
                });
                
                if (shapeObject) {
                    pushHistory();
                    finishCreatedShape(shapeObject);
                }
                interaction = null;
                hoveredCircle = null;
                renderCanvas();
                return;
            }
        }
    }

    if (activeShape2d === 'inscribedCircle' || activeShape2d === 'circle3') {
        const isFirstClick = !interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d;
        if (isFirstClick) {
            const clickedTriangle = findTriangleUnderPoint(point);
            if (clickedTriangle) {
                const vertices = shapePolygonPoints(clickedTriangle);
                if (vertices && vertices.length >= 3) {
                    selectedIds.clear();
                    clearSelectionFrame();
                    const shapeObject = makeShapeObject(activeShape2d, vertices.map(clonePoint), false);
                    if (shapeObject) {
                        pushHistory();
                        finishCreatedShape(shapeObject);
                        renderCanvas();
                        return;
                    }
                }
            }
        }
    }

    if (SHAPE2D_CLOSED_MULTI_POINT.has(activeShape2d)) {
        handleClosedMultiPointShapeClick(point, e);
        return;
    }
    if (activeShape2d === 'interpolationCurve') {
        handleInterpolationCurveClick(point, e);
        return;
    }
    const required = SHAPE2D_POINT_COUNTS[activeShape2d] || 2;
    if (!interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d) {
        selectedIds.clear();
        clearSelectionFrame();
        interaction = {
            type: 'shape2d',
            shape: activeShape2d,
            points: [clonePoint(point)],
            current: clonePoint(point),
            shiftKey: !!e.shiftKey
        };
        showContextHint(getShapeStepHint(activeShape2d, 1));
        renderCanvas();
        return;
    }

    if (activeShape2d === 'axialSymmetry' && interaction.points.length === 1 && hoveredLine) {
        const lp = hoveredLine.points || [];
        if (lp.length >= 2) {
            interaction.points.push(clonePoint(lp[0]));
            interaction.points.push(clonePoint(lp[1]));
            const shapeObject = makeShapeObject('axialSymmetry', interaction.points, interaction.shiftKey);
            if (shapeObject) {
                pushHistory();
                finishCreatedShape(shapeObject);
            }
            interaction = null;
            hoveredLine = null;
            renderCanvas();
            return;
        }
    }

    updateSectorSweepInteraction(interaction, point);
    interaction.points.push(clonePoint(point));
    interaction.current = clonePoint(point);
    interaction.shiftKey = !!e.shiftKey;
    if (interaction.points.length >= required) {
        const extra = interaction.shape === 'sector' && interaction.sectorSweepState
            ? { sectorSweep: interaction.sectorSweepState.sweep, sectorDirection: interaction.sectorSweepState.direction }
            : {};
        const shapeObject = makeShapeObject(interaction.shape, interaction.points, interaction.shiftKey, extra);
        if (!shapeObject) {
            interaction.points.pop();
            showContextHint(getShapeStepHint(interaction.shape, interaction.points.length));
            renderCanvas();
            return;
        }
        pushHistory();
        finishCreatedShape(shapeObject);
    } else {
        showContextHint(getShapeStepHint(interaction.shape, interaction.points.length));
    }
    renderCanvas();
}

function finishClosedMultiPointShape() {
    if (!interaction || interaction.type !== 'shape2d' || !SHAPE2D_CLOSED_MULTI_POINT.has(interaction.shape)) return false;
    if ((interaction.points || []).length < 3) {
        interaction = null;
        renderCanvas();
        return true;
    }
    const shapeObject = makeClosedMultiPointShapeObject(interaction.shape, interaction.points);
    if (!shapeObject) {
        interaction = null;
        renderCanvas();
        return true;
    }
    pushHistory();
    finishCreatedShape(shapeObject);
    renderCanvas();
    return true;
}

function handleClosedMultiPointShapeClick(point, e) {
    if (!interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d) {
        selectedIds.clear();
        clearSelectionFrame();
        interaction = {
            type: 'shape2d',
            shape: activeShape2d,
            points: [clonePoint(point)],
            current: clonePoint(point),
            shiftKey: !!e.shiftKey
        };
        showContextHint(getShapeStepHint(activeShape2d, 1));
        renderCanvas();
        return;
    }

    const firstPoint = interaction.points[0];
    const closeRadius = Math.max(10, 10 / Math.max(0.5, viewport.scale || 1));
    if (interaction.points.length >= 3 && dist(point, firstPoint) <= closeRadius) {
        finishClosedMultiPointShape();
        return;
    }

    interaction.points.push(clonePoint(point));
    interaction.current = clonePoint(point);
    showContextHint(getShapeStepHint(interaction.shape, interaction.points.length));
    renderCanvas();
}

function finishInterpolationCurve() {
    if (!interaction || interaction.type !== 'shape2d' || interaction.shape !== 'interpolationCurve') return false;
    if ((interaction.points || []).length < 2) {
        interaction = null;
        renderCanvas();
        return true;
    }
    const shapeObject = makeInterpolationCurveObject(interaction.points);
    if (!shapeObject) {
        showContextHint(currentLang === 'en'
            ? 'Interpolation points need different x positions.'
            : 'Các điểm nội suy cần có hoành độ khác nhau.');
        renderCanvas();
        return true;
    }
    pushHistory();
    finishCreatedShape(shapeObject);
    renderCanvas();
    return true;
}

function handleInterpolationCurveClick(point, e) {
    if (!interaction || interaction.type !== 'shape2d' || interaction.shape !== 'interpolationCurve') {
        selectedIds.clear();
        clearSelectionFrame();
        interaction = {
            type: 'shape2d',
            shape: 'interpolationCurve',
            points: [clonePoint(point)],
            current: clonePoint(point),
            shiftKey: !!e.shiftKey
        };
        showContextHint(getShapeStepHint('interpolationCurve', 1));
        renderCanvas();
        return;
    }
    const nextPoints = [...interaction.points, clonePoint(point)];
    if (!hasUniqueInterpolationX(nextPoints)) {
        showContextHint(currentLang === 'en'
            ? 'Choose a point with a different x position.'
            : 'Chọn điểm có hoành độ khác với các điểm trước.');
        renderCanvas();
        return;
    }
    interaction.points.push(clonePoint(point));
    interaction.current = clonePoint(point);
    showContextHint(getShapeStepHint('interpolationCurve', interaction.points.length));
    renderCanvas();
}

function updateSectorSweepInteraction(state, point) {
    if (state?.shape !== 'sector' || state.points?.length < 2) return;
    state.sectorSweepState = getSectorSweepState(state.points[0], state.points[1], point, state.sectorSweepState);
}

function getObjectContextMenuItems() {
    const labels = {
        copy: i18n[currentLang].obj_copy || 'Copy',
        paste: i18n[currentLang].obj_paste || 'Paste',
        delete: i18n[currentLang].obj_delete || 'Delete',
        lock: i18n[currentLang].obj_lock || 'Lock',
        unlock: i18n[currentLang].obj_unlock || 'Unlock',
        forward: i18n[currentLang].obj_forward || 'Bring forward',
        backward: i18n[currentLang].obj_backward || 'Send backward',
        back: i18n[currentLang].obj_back || 'Send to back',
        front: i18n[currentLang].obj_front || 'Bring to front',
        duplicate: i18n[currentLang].obj_duplicate || 'Duplicate',
        flipVertical: i18n[currentLang].obj_flip_vertical || 'Flip vertical',
        flipHorizontal: i18n[currentLang].obj_flip_horizontal || 'Flip horizontal',
        rotateLeft: i18n[currentLang].obj_rotate_left || 'Rotate 90° left',
        rotateRight: i18n[currentLang].obj_rotate_right || 'Rotate 90° right'
    };
    
    const selected = getSelectedObjects();
    const allLocked = selected.length > 0 && selected.every(obj => obj.locked);
    
    const hasShape2d = selected.some(obj => obj.type === 'shape2d');
    const allPointsShown = hasShape2d && selected.filter(obj => obj.type === 'shape2d').every(obj => obj.showPoints);
    const togglePointsLabel = allPointsShown
        ? (currentLang === 'vi' ? 'Ẩn điểm neo' : 'Hide points')
        : (currentLang === 'vi' ? 'Hiển thị điểm neo' : 'Show points');

    const menuItems = [
        { action: 'copy', icon: 'fa-copy', label: labels.copy, shortcut: `${primaryShortcutLabel}+C` },
        { action: 'paste', icon: 'fa-paste', label: labels.paste, shortcut: `${primaryShortcutLabel}+V`, disabled: !internalClipboard.length },
        { action: 'delete', icon: 'fa-trash', label: labels.delete, shortcut: 'Delete', disabled: allLocked },
        { action: 'toggle-lock', icon: allLocked ? 'fa-lock-open' : 'fa-lock', label: allLocked ? labels.unlock : labels.lock, shortcut: `${primaryShortcutLabel}+Shift+L` }
    ];

    if (hasShape2d) {
        menuItems.push({ action: 'toggle-points', icon: 'fa-circle-dot', label: togglePointsLabel });
    }

    menuItems.push(
        { separator: true },
        { action: 'forward', icon: 'fa-arrow-up', label: labels.forward, shortcut: `${primaryShortcutLabel}+]` },
        { action: 'backward', icon: 'fa-arrow-down', label: labels.backward, shortcut: `${primaryShortcutLabel}+[` },
        { action: 'back', icon: 'fa-angles-down', label: labels.back, shortcut: `${primaryShortcutLabel}+Shift+[` },
        { action: 'front', icon: 'fa-angles-up', label: labels.front, shortcut: `${primaryShortcutLabel}+Shift+]` },
        { separator: true },
        { action: 'duplicate', icon: 'fa-copy', label: labels.duplicate, shortcut: `${primaryShortcutLabel}+Shift+D` },
        { separator: true },
        { action: 'flip-vertical', icon: 'fa-up-down', label: labels.flipVertical, shortcut: 'Shift+V', disabled: allLocked },
        { action: 'flip-horizontal', icon: 'fa-left-right', label: labels.flipHorizontal, shortcut: 'Shift+H', disabled: allLocked },
        { action: 'rotate-left', icon: 'fa-rotate-left', label: labels.rotateLeft, shortcut: 'Shift+←', disabled: allLocked },
        { action: 'rotate-right', icon: 'fa-rotate-right', label: labels.rotateRight, shortcut: 'Shift+→', disabled: allLocked }
    );

    if (workspaceMode === 'a4' && allLocked) {
        const pageIndex = objectContextMenuWorldPoint ? getPointPageIndex(objectContextMenuWorldPoint) : currentPageIndex;
        const centers = getPageCenters();
        
        let insidePage = false;
        let foundIdx = -1;
        if (objectContextMenuWorldPoint && centers.length > 0 && pageIndex >= 0 && pageIndex < centers.length) {
            const p = centers[pageIndex];
            insidePage = (objectContextMenuWorldPoint.x >= p.x - p.w / 2 && 
                          objectContextMenuWorldPoint.x <= p.x + p.w / 2 && 
                          objectContextMenuWorldPoint.y >= p.startY && 
                          objectContextMenuWorldPoint.y <= p.endY);
            if (insidePage) foundIdx = pageIndex;
        }
        
        const targetRotateIdx = insidePage && foundIdx !== -1 ? foundIdx : currentPageIndex;
        
        const isSeamless = typeof isSeamlessPages === 'boolean' ? isSeamlessPages : false;
        const toggleGapLabel = isSeamless
            ? (currentLang === 'vi' ? 'Hiện khoảng hở giữa các trang' : 'Show page gaps')
            : (currentLang === 'vi' ? 'Ẩn khoảng hở giữa các trang' : 'Hide page gaps');
            
        const isZen = document.body.classList.contains('zen-mode');
        const isCollapsed = document.getElementById('main-topbar')?.classList.contains('collapsed');
        
        const labelsEmpty = {
            selectAll: i18n[currentLang].menu_select_all || 'Select all',
            hideSidebar: isZen 
                ? (i18n[currentLang].menu_show_sidebar || 'Show sidebar')
                : (i18n[currentLang].menu_hide_sidebar || 'Hide sidebar'),
            hideTopbar: isCollapsed
                ? (i18n[currentLang].menu_show_topbar || 'Show topbar')
                : (i18n[currentLang].menu_hide_topbar || 'Hide topbar'),
            insertImage: i18n[currentLang].menu_insert_image || 'Insert image',
            insertPdf: i18n[currentLang].menu_insert_pdf || 'Insert PDF'
        };

        menuItems.push(
            { separator: true },
            { action: 'select-all', icon: 'fa-object-group', label: labelsEmpty.selectAll, shortcut: `${primaryShortcutLabel}+A` },
            { separator: true },
            { action: 'toggle-sidebar', icon: 'fa-columns', label: labelsEmpty.hideSidebar, shortcut: 'Shift+Z' },
            { action: 'toggle-topbar', icon: 'fa-window-maximize', label: labelsEmpty.hideTopbar, shortcut: `${primaryShortcutLabel}+M` },
            { separator: true },
            { action: 'insert-image', icon: 'fa-image', label: labelsEmpty.insertImage },
            { action: 'insert-pdf', icon: 'fa-file-pdf', label: labelsEmpty.insertPdf }
        );

        menuItems.push({ separator: true });
        
        if (targetRotateIdx >= 0 && targetRotateIdx < pages.length) {
            const pageLabel = currentLang === 'vi' ? `trang ${targetRotateIdx + 1}` : `page ${targetRotateIdx + 1}`;
            const rotateLabel = currentLang === 'vi' 
                ? `Xoay chiều ${pageLabel} (Ngang/Dọc)` 
                : `Rotate ${pageLabel} (Landscape/Portrait)`;
            menuItems.push({ 
                action: `a4-rotate-page-${targetRotateIdx}`, 
                icon: 'fa-rotate', 
                label: rotateLabel 
            });
        }
        
        menuItems.push({ 
            action: 'a4-toggle-gaps', 
            icon: 'fa-arrows-up-down', 
            label: toggleGapLabel 
        });
    }

    return menuItems;
}

function getEmptyContextMenuItems() {
    const isZen = document.body.classList.contains('zen-mode');
    const isCollapsed = document.getElementById('main-topbar')?.classList.contains('collapsed');
    
    const labels = {
        paste: i18n[currentLang].menu_paste || 'Paste',
        selectAll: i18n[currentLang].menu_select_all || 'Select all',
        hideSidebar: isZen 
            ? (i18n[currentLang].menu_show_sidebar || 'Show sidebar')
            : (i18n[currentLang].menu_hide_sidebar || 'Hide sidebar'),
        hideTopbar: isCollapsed
            ? (i18n[currentLang].menu_show_topbar || 'Show topbar')
            : (i18n[currentLang].menu_hide_topbar || 'Hide topbar'),
        insertImage: i18n[currentLang].menu_insert_image || 'Insert image',
        insertPdf: i18n[currentLang].menu_insert_pdf || 'Insert PDF'
    };

    const menuItems = [
        { action: 'paste', icon: 'fa-paste', label: labels.paste, shortcut: `${primaryShortcutLabel}+V`, disabled: !internalClipboard.length },
        { action: 'select-all', icon: 'fa-object-group', label: labels.selectAll, shortcut: `${primaryShortcutLabel}+A` },
        { separator: true },
        { action: 'toggle-sidebar', icon: 'fa-columns', label: labels.hideSidebar, shortcut: 'Shift+Z' },
        { action: 'toggle-topbar', icon: 'fa-window-maximize', label: labels.hideTopbar, shortcut: `${primaryShortcutLabel}+M` },
        { separator: true },
        { action: 'insert-image', icon: 'fa-image', label: labels.insertImage },
        { action: 'insert-pdf', icon: 'fa-file-pdf', label: labels.insertPdf }
    ];

    if (workspaceMode === 'a4' && objectContextMenuWorldPoint) {
        const pageIndex = getPointPageIndex(objectContextMenuWorldPoint);
        const centers = getPageCenters();
        
        let insidePage = false;
        let foundIdx = -1;
        if (centers.length > 0 && pageIndex >= 0 && pageIndex < centers.length) {
            const p = centers[pageIndex];
            insidePage = (objectContextMenuWorldPoint.x >= p.x - p.w / 2 && 
                          objectContextMenuWorldPoint.x <= p.x + p.w / 2 && 
                          objectContextMenuWorldPoint.y >= p.startY && 
                          objectContextMenuWorldPoint.y <= p.endY);
            if (insidePage) foundIdx = pageIndex;
        }
        
        const targetRotateIdx = insidePage && foundIdx !== -1 ? foundIdx : currentPageIndex;
        
        const isSeamless = typeof isSeamlessPages === 'boolean' ? isSeamlessPages : false;
        const toggleGapLabel = isSeamless
            ? (currentLang === 'vi' ? 'Hiện khoảng hở giữa các trang' : 'Show page gaps')
            : (currentLang === 'vi' ? 'Ẩn khoảng hở giữa các trang' : 'Hide page gaps');
            
        menuItems.push({ separator: true });
        
        if (targetRotateIdx >= 0 && targetRotateIdx < pages.length) {
            const pageLabel = currentLang === 'vi' ? `trang ${targetRotateIdx + 1}` : `page ${targetRotateIdx + 1}`;
            const rotateLabel = currentLang === 'vi' 
                ? `Xoay chiều ${pageLabel} (Ngang/Dọc)` 
                : `Rotate ${pageLabel} (Landscape/Portrait)`;
            menuItems.push({ 
                action: `a4-rotate-page-${targetRotateIdx}`, 
                icon: 'fa-rotate', 
                label: rotateLabel 
            });
        }
        
        menuItems.push({ 
            action: 'a4-toggle-gaps', 
            icon: 'fa-arrows-up-down', 
            label: toggleGapLabel 
        });
    }

    return menuItems;
}

function closeObjectContextMenu() {
    objectContextMenu?.remove();
    objectContextMenu = null;
    objectContextMenuWorldPoint = null;
}

function ensureObjectContextSelection(point) {
    const frame = getSelectionFrame();
    if (selectedIds.size && frame && pointInFrame(point, frame)) return true;
    const controlPoint = hitShapeControlPoint(point);
    if (controlPoint) {
        selectedIds = new Set([controlPoint.obj.id]);
        clearSelectionFrame();
        updatePropertyMenuForSelection();
        renderCanvas();
        return true;
    }
    const hit = findTopObject(point, { includeLocked: true });
    if (!hit) return false;
    selectedIds = new Set([hit.id]);
    clearSelectionFrame();
    updatePropertyMenuForSelection();
    renderCanvas();
    return true;
}

function openObjectContextMenu(clientX, clientY, options = {}) {
    closeObjectContextMenu();
    objectContextMenuWorldPoint = options.worldPoint || null;
    const menu = document.createElement('div');
    menu.className = 'object-context-menu panel';
    menu.setAttribute('role', 'menu');
    const items = options.items ? options.items : (options.empty ? getEmptyContextMenuItems() : getObjectContextMenuItems());
    items.forEach(item => {
        if (item.separator) {
            const separator = document.createElement('div');
            separator.className = 'object-context-separator';
            menu.appendChild(separator);
            return;
        }
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'object-context-item';
        button.dataset.action = item.action;
        button.disabled = !!item.disabled;
        if (item.shortcut) {
            button.innerHTML = `<i class="fa-solid ${item.icon}"></i><span>${item.label}</span><span class="object-context-shortcut">${item.shortcut}</span>`;
        } else {
            button.innerHTML = `<i class="fa-solid ${item.icon}"></i><span>${item.label}</span>`;
        }
        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (button.disabled) return;
            const action = button.dataset.action;
            const point = objectContextMenuWorldPoint ? { ...objectContextMenuWorldPoint } : null;
            closeObjectContextMenu();
            objectContextMenuWorldPoint = point;
            executeObjectContextAction(action);
            objectContextMenuWorldPoint = null;
        });
        menu.appendChild(button);
    });
    document.body.appendChild(menu);
    const padding = 8;
    const rect = menu.getBoundingClientRect();
    const left = Math.min(clientX, window.innerWidth - rect.width - padding);
    const top = Math.min(clientY, window.innerHeight - rect.height - padding);
    menu.style.left = `${Math.max(padding, left)}px`;
    menu.style.top = `${Math.max(padding, top)}px`;
    objectContextMenu = menu;
}

function openObjectContextMenuAtEvent(e) {
    const point = getCanvasPoint(e);
    if (!ensureObjectContextSelection(point)) return false;
    commitActiveEditor();
    ignoreNextDocumentClick = true;
    openObjectContextMenu(e.clientX, e.clientY, { worldPoint: point });
    return true;
}

function openEmptyContextMenuAtEvent(e) {
    if (activeTool !== 'select' && activeTool !== 'hand') return false;
    const point = getCanvasPoint(e);
    selectedIds.clear();
    clearSelectionFrame();
    updatePropertyMenuForSelection();
    commitActiveEditor();
    ignoreNextDocumentClick = true;
    renderCanvas();
    openObjectContextMenu(e.clientX, e.clientY, { empty: true, worldPoint: point });
    return true;
}

function beginPendingPan(e) {
    commitActiveEditor();
    ignoreNextDocumentClick = true;
    closeObjectContextMenu();
    if (e.pointerId != null) canvas.setPointerCapture?.(e.pointerId);
    interaction = {
        type: 'pending-pan',
        button: e.button,
        startClient: { x: e.clientX, y: e.clientY },
        lastClient: { x: e.clientX, y: e.clientY },
        startViewport: { ...viewport },
        panned: false
    };
}

function handleRightDoubleClick(e) {
    const now = performance.now();
    const current = { time: now, x: e.clientX, y: e.clientY };
    const previous = lastRightClick;
    lastRightClick = current;
    if (!previous) return false;
    const closeEnough = Math.hypot(e.clientX - previous.x, e.clientY - previous.y) <= 8;
    if (!closeEnough || now - previous.time > RIGHT_DOUBLE_CLICK_MS) return false;
    lastRightClick = null;
    const point = getCanvasPoint(e);
    if (activeTool === 'select') {
        if (!ensureObjectContextSelection(point)) return false;
        openObjectContextMenu(e.clientX, e.clientY, { worldPoint: point });
        return true;
    }
    if (activeTool === 'hand') {
        if (ensureObjectContextSelection(point)) openObjectContextMenu(e.clientX, e.clientY, { worldPoint: point });
        else openObjectContextMenu(e.clientX, e.clientY, { empty: true, worldPoint: point });
        return true;
    }
    return false;
}

function _handleCanvasDownInternal(e) {
    closePaletteEditor();
    e.stopPropagation?.();
    suppressNextHintHide = false;
    hideContextHint();

    if (e.button === 2) {
        e.preventDefault();
        if (activeTool === 'shape2d' && interaction?.type === 'shape2d' && SHAPE2D_CLOSED_MULTI_POINT.has(interaction.shape)) {
            finishClosedMultiPointShape();
            ignoreNextDocumentClick = true;
            return;
        }
        if (activeTool === 'shape2d' && interaction?.type === 'shape2d' && interaction.shape === 'interpolationCurve') {
            finishInterpolationCurve();
            ignoreNextDocumentClick = true;
            return;
        }
        
        commitActiveEditor();
        ignoreNextDocumentClick = true;
        closeObjectContextMenu();
        if (e.pointerId != null) canvas.setPointerCapture?.(e.pointerId);
        
        interaction = {
            type: 'right-click-pending',
            startClient: { x: e.clientX, y: e.clientY },
            lastClient: { x: e.clientX, y: e.clientY },
            startViewport: { ...viewport },
            panned: false,
            pointerId: e.pointerId
        };
        eraserPreview = null;
        updateCanvasCursor();
        return;
    }

    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'pen' || e.pointerType === 'touch' || ['pen', 'highlight', 'laser', 'eraser', 'shape2d', 'shape3d', 'hand'].includes(activeTool)) {
        e.preventDefault();
    }
    closeObjectContextMenu();
    if (e.pointerId != null) canvas.setPointerCapture?.(e.pointerId);
    const point = getCanvasPoint(e);
    const noteAction = getNoteActionAtPoint(point);
    if (noteAction) {
        e.preventDefault();
        notePressedAction = { id: noteAction.id, action: noteAction.action };
        pushHistory();
        if (noteAction.action === 'pin') {
            noteAction.obj.pinned = !noteAction.obj.pinned;
        } else {
            deleteObjects(new Set([noteAction.obj.id]), false);
        }
        ignoreNextDocumentClick = true;
        renderCanvas();
        return;
    }

    if (activeTool === 'text' || activeTool === 'stickynote') {
        if (activeEditor) {
            commitActiveEditor();
            ignoreNextDocumentClick = true;
            return;
        }
        startTextEditor(point, activeTool === 'stickynote' ? 'note' : 'text');
        ignoreNextDocumentClick = true;
        return;
    }

    commitActiveEditor();
    ignoreNextDocumentClick = true;

    if (activeTool === 'export-select') {
        if (e.pointerId != null) canvas.setPointerCapture?.(e.pointerId);
        interaction = {
            type: 'export-rect',
            start: point,
            current: point
        };
        renderCanvas();
        return;
    }

    if (activeTool === 'hand') {
        interaction = { type: 'pan', startClient: { x: e.clientX, y: e.clientY }, startViewport: { ...viewport } };
        canvas.style.cursor = 'grabbing';
        return;
    }

    if (activeTool === 'fill') {
        const fillObject = createBucketFillObject(getScreenPoint(e));
        if (fillObject) {
            pushHistory();
            boardObjects.push(fillObject);
            selectedIds.clear();
            clearSelectionFrame();
            renderCanvas();
        }
        return;
    }

    if (activeTool === 'select') {
        const shapePointHandle = hitShapeControlPoint(point);
        if (shapePointHandle) {
            pushHistory();
            interaction = {
                type: 'move-shape-point',
                objectId: shapePointHandle.obj.id,
                pointIndex: shapePointHandle.index,
                pointRole: shapePointHandle.role
            };
            const obj = shapePointHandle.obj;
            if (['rectangularPrism', 'parallelepiped'].includes(obj.shape)) {
                let msg = '';
                if (shapePointHandle.index === 1) {
                    msg = currentLang === 'vi' 
                        ? "Giữ Shift để di chuyển điểm [2] theo phương ngang" 
                        : "Hold Shift to move anchor [2] horizontally";
                } else if (shapePointHandle.index === 2) {
                    msg = currentLang === 'vi' 
                        ? "Giữ Shift để di chuyển cả cạnh [3]-[4]" 
                        : "Hold Shift to move the entire [3]-[4] edge";
                } else if (shapePointHandle.index === 3) {
                    msg = currentLang === 'vi' 
                        ? "Giữ Shift để di chuyển điểm [4] theo phương thẳng đứng" 
                        : "Hold Shift to move anchor [4] vertically";
                }
                if (msg) showContextHint(msg);
            }
            renderCanvas();
            return;
        }
        const handle = hitSelectionHandle(point);
        const frame = getSelectionFrame();
        if (handle) {
            pushHistory();
            const originalObjects = cloneSelectedObjects();
            interaction = handle.type === 'rotate'
                ? { type: 'rotate-selection', handle, originalObjects, frame: { ...frame }, center: frame.center, startPoint: point }
                : { type: 'resize-selection', handle, originalObjects, startBox: frameToBounds(frame), anchor: getResizeAnchor(frameToBounds(frame), handle.name) };
        } else {
            let hitUnlocked = findTopObject(point, { includeLocked: false });
            let hitObject = findTopObject(point, { includeLocked: true });
            
            let clickedInsideFrame = false;
            // If the user clicked inside the current selection bounding frame, treat it as hitting the selected objects
            if (!hitUnlocked && frame && pointInFrame(point, frame)) {
                const firstUnlockedSelected = boardObjects.find(obj => selectedIds.has(obj.id) && !obj.locked);
                if (firstUnlockedSelected) {
                    hitUnlocked = firstUnlockedSelected;
                    hitObject = firstUnlockedSelected;
                    clickedInsideFrame = true;
                }
            }

            interaction = {
                type: 'select-press',
                startPoint: point,
                startClient: { x: e.clientX, y: e.clientY },
                hitUnlocked: hitUnlocked,
                hitObject: hitObject,
                clickedInsideFrame: clickedInsideFrame
            };
        }
        renderCanvas();
        return;
    }

    if (activeTool === 'pen' || activeTool === 'highlight' || activeTool === 'laser') {
        const cfg = getStrokeConfig(activeTool);
        const startPoint = { ...point };
        if (activeTool === 'pen' || activeTool === 'laser') {
            startPoint.w = cfg.size * getPenTaperFactor(0, 6);
            startPoint.rawW = cfg.size;
        }
        const stroke = {
            id: nextObjectId++,
            type: 'stroke',
            tool: activeTool,
            points: [startPoint],
            ...cfg
        };
        interaction = { 
            type: 'draw', 
            stroke, 
            isStraightLine: false,
            lastScreen: getScreenPoint(e),
            lastTime: e.timeStamp || Date.now(),
            lastSpeed: 0
        };
        renderCanvas();
        return;
    }

    if (activeTool === 'shape2d') {
        const shapePoint = getShapeCanvasPoint(e);
        if (activeShape2d === 'midpoint' && hoveredCircle) {
            const circle = getCircleGeometry(hoveredCircle);
            if (circle) {
                selectedIds.clear();
                clearSelectionFrame();
                const shapeObject = makeShapeObject('midpoint', [clonePoint(circle.center)], false);
                if (shapeObject) {
                    pushHistory();
                    finishCreatedShape(shapeObject);
                    renderCanvas();
                    return;
                }
            }
        }
        if (SHAPE2D_DRAG_CREATE.has(activeShape2d)) {
            startShape2dDrag(shapePoint, e);
            return;
        }
        handleShape2dClick(shapePoint, e);
        return;
    }

    if (activeTool === 'shape3d' && ['rectangularPrism', 'cone', 'parallelepiped', 'triangularPrism', 'sphere', 'halfSphere', 'cylinder', 'truncatedPyramid', 'truncatedCone'].includes(activeShape3d)) {
        interaction = {
            type: 'shape3d-drag',
            shape: activeShape3d,
            points: [clonePoint(point)],
            current: clonePoint(point)
        };
        showContextHint(getShape3dHint(activeShape3d));
        renderCanvas();
        return;
    }

    if (activeTool === 'eraser') {
        const cfg = getEraserConfig();
        eraserPointerVisible = true;
        eraserPreview = point;
        updateEraserCursor(getScreenPoint(e));
        if (cfg.mode === 'stroke') {
            interaction = { type: 'erase-stroke', historyPushed: false };
            const hit = findTopObjectAtEraserSample({ ...point, shape: cfg.shape, size: cfg.size });
            if (hit) {
                pushHistory();
                interaction.historyPushed = true;
                deleteObjects(new Set([hit.id]), false);
            }
        } else {
            const sample = { ...point, shape: cfg.shape, size: cfg.size };
            if (cfg.mode === 'gap') {
                interaction = { type: 'erase-gap', points: [point] };
            } else {
                pushHistory();
                applyFreeEraserSample(sample);
                interaction = { type: 'erase-free', lastSample: sample };
            }
        }
        renderCanvas();
        return;
    }
}

function handleCanvasDown(e) {
    const rect = canvas.getBoundingClientRect();
    lastRawPoint = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    if (workspaceMode !== 'infinite' && pages.length > 0) {
        const point = getCanvasPoint(e);
        const clickedPageIndex = getPageIndexAtPoint(point);
        if (clickedPageIndex !== -1) {
            selectPageWithoutScroll(clickedPageIndex);
        }
        
        const isPanning = (activeTool === 'hand') || (e.button === 2);
        if (!isPanning && !isPointInsideVisiblePage(point)) {
            e.preventDefault();
            return;
        }
    }
    _handleCanvasDownInternal(e);
    if (interaction) {
        const point = getCanvasPoint(e);
        const idx = getPageIndexAtPoint(point);
        interaction.startPageIndex = idx !== -1 ? idx : getPointPageIndex(point);
    }
}

canvas.addEventListener('pointerdown', handleCanvasDown);
canvas.addEventListener('mousedown', (e) => {
    if (window.PointerEvent) return;
    handleCanvasDown(e);
});
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return;
    }
    e.preventDefault();
});

canvas.addEventListener('pointermove', (e) => {
    if (interaction) {
        e.preventDefault();
    }
    lastMouseScreen = getScreenPoint(e);
    let point = getCanvasPoint(e);
    
    const rect = canvas.getBoundingClientRect();
    const rawPoint = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    const prevRawPoint = lastRawPoint;
    lastRawPoint = rawPoint;
    
    if (workspaceMode !== 'infinite' && interaction && interaction.type !== 'pan' && interaction.type !== 'right-click-pending') {
        const currentPtPageIndex = getPageIndexAtPoint(rawPoint);
        const insideActivePage = currentPtPageIndex === currentPageIndex;
        
        if (!insideActivePage) {
            if (interaction.type === 'draw') {
                const centers = getPageCenters();
                const p = centers[currentPageIndex];
                if (p) {
                    const xMin = p.x - p.w / 2;
                    const xMax = p.x + p.w / 2;
                    const yMin = p.y - p.h / 2;
                    const yMax = p.y + p.h / 2;
                    const pStart = interaction.stroke.points[interaction.stroke.points.length - 1];
                    if (pStart) {
                        const intersect = getPageBoundaryIntersection(pStart, rawPoint, xMin, xMax, yMin, yMax);
                        if (intersect) {
                            interaction.stroke.points.push(intersect);
                        }
                    }
                }
                handleCanvasUp(e, { keepCapture: true });
                wasDrawingBeforeSuspension = true;
                return;
            } else {
                interaction.suspended = true;
            }
        } else {
            if (interaction.suspended) {
                interaction.suspended = false;
            }
        }
    }
    
    if (e.buttons !== 1) {
        wasDrawingBeforeSuspension = false;
    }
    
    if (workspaceMode !== 'infinite' && !interaction && wasDrawingBeforeSuspension) {
        const currentPtPageIndex = getPageIndexAtPoint(rawPoint);
        const insideActivePage = currentPtPageIndex === currentPageIndex;
        if (insideActivePage && e.buttons === 1) {
            wasDrawingBeforeSuspension = false;
            if (activeTool === 'pen' || activeTool === 'highlight' || activeTool === 'laser') {
                if (e.pointerId != null) canvas.setPointerCapture?.(e.pointerId);
                
                let startPoint = point;
                if (prevRawPoint) {
                    const centers = getPageCenters();
                    const p = centers[currentPageIndex];
                    if (p) {
                        const xMin = p.x - p.w / 2;
                        const xMax = p.x + p.w / 2;
                        const yMin = p.y - p.h / 2;
                        const yMax = p.y + p.h / 2;
                        const intersect = getPageBoundaryIntersection(prevRawPoint, rawPoint, xMin, xMax, yMin, yMax);
                        if (intersect) {
                            startPoint = intersect;
                        }
                    }
                }
                
                const cfg = getStrokeConfig(activeTool);
                let startPointObj = { ...startPoint };
                if (activeTool === 'pen' || activeTool === 'laser') {
                    startPointObj.w = cfg.size * getPenTaperFactor(0, 6);
                    startPointObj.rawW = cfg.size;
                }
                const stroke = {
                    id: nextObjectId++,
                    type: 'stroke',
                    tool: activeTool,
                    points: [startPointObj],
                    ...cfg
                };
                interaction = { 
                    type: 'draw', 
                    stroke, 
                    isStraightLine: false,
                    lastScreen: getScreenPoint(e),
                    lastTime: e.timeStamp || Date.now(),
                    lastSpeed: 0
                };
                
                if (startPoint !== point) {
                    const drawPoint = { ...point };
                    if (activeTool === 'pen' || activeTool === 'laser') {
                        const sDist = Math.hypot(point.x - startPoint.x, point.y - startPoint.y) * (viewport.scale || 1);
                        const dx = point.x - startPoint.x;
                        const dy = point.y - startPoint.y;
                        drawPoint.rawW = getStrokePointWidth(cfg.size, sDist / 16.0, e.pressure, e.pointerType, startPointObj.w, dx, dy);
                        drawPoint.w = drawPoint.rawW;
                    }
                    interaction.stroke.points.push(drawPoint);
                }
                
                renderCanvas();
                return;
            }
        }
    }
    
    if (interaction?.suspended) {
        renderCanvas();
        return;
    }
    
    if (workspaceMode !== 'infinite' && interaction && typeof interaction.startPageIndex === 'number') {
        if (['shape3d-drag'].includes(interaction.type)) {
            point = constrainPointToSpecificPage(point, interaction.startPageIndex);
        }
    }
    

    
    if (activeTool === 'shape2d' && (activeShape2d === 'inscribedCircle' || activeShape2d === 'circle3')) {
        const isFirstClickPending = !interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d;
        if (isFirstClickPending) {
            const triangle = findTriangleUnderPoint(point);
            if (hoveredTriangle !== triangle) {
                hoveredTriangle = triangle;
                renderCanvas();
            }
        } else {
            if (hoveredTriangle) {
                hoveredTriangle = null;
                renderCanvas();
            }
        }
    } else {
        if (hoveredTriangle) {
            hoveredTriangle = null;
            renderCanvas();
        }
    }

    if (activeTool === 'shape2d' && (activeShape2d === 'midpoint' || activeShape2d === 'circleTangent')) {
        const isPending = activeShape2d === 'midpoint' ||
            !interaction ||
            (interaction.type === 'shape2d' && interaction.shape === 'circleTangent' && interaction.mode === 'point-first' && interaction.points.length === 1);
        if (isPending) {
            const circle = findCircleUnderPoint(point);
            if (hoveredCircle !== circle) {
                hoveredCircle = circle;
                renderCanvas();
            }
        } else {
            if (hoveredCircle) {
                hoveredCircle = null;
                renderCanvas();
            }
        }
    } else {
        if (hoveredCircle) {
            hoveredCircle = null;
            renderCanvas();
        }
    }

    if (activeTool === 'shape2d' && (activeShape2d === 'parallelLine' || activeShape2d === 'perpendicularLine')) {
        const isPending = !interaction || interaction.type !== 'shape2d' || interaction.shape !== activeShape2d;
        if (isPending) {
            const line = findLineUnderPoint(point);
            if (hoveredLine !== line) {
                hoveredLine = line;
                renderCanvas();
            }
        } else {
            if (hoveredLine) {
                hoveredLine = null;
                renderCanvas();
            }
        }
    } else if (activeTool === 'shape2d' && activeShape2d === 'axialSymmetry' && interaction && interaction.type === 'shape2d' && interaction.shape === 'axialSymmetry' && interaction.points.length === 1) {
        const line = findLineUnderPoint(point);
        if (hoveredLine !== line) {
            hoveredLine = line;
            renderCanvas();
        }
    } else {
        if (hoveredLine) {
            hoveredLine = null;
            renderCanvas();
        }
    }

    const shapePoint = (interaction?.type === 'shape2d' || interaction?.type === 'shape2d-drag') ? getShapeCanvasPoint(e) : point;
    const nextNoteHover = !interaction ? getNoteActionAtPoint(point) : null;
    const nextHoverState = nextNoteHover ? { id: nextNoteHover.id, action: nextNoteHover.action } : null;
    const noteHoverChanged = (noteHoverAction?.id !== nextHoverState?.id) || (noteHoverAction?.action !== nextHoverState?.action);
    if (noteHoverChanged) {
        noteHoverAction = nextHoverState;
        if (!interaction) updateCanvasCursor();
    }
    if (interaction?.type === 'pan') eraserPreview = null;
    else {
        if (activeTool === 'eraser') {
            eraserPointerVisible = true;
            eraserPreview = point;
            updateEraserCursor(lastMouseScreen);
        }
        if (activeTool === 'select') updateSelectCursor(point);
    }

    if (!interaction) {
        if (activeTool === 'eraser' && !noteHoverChanged) return;
        renderCanvas();
        return;
    }

    if (interaction.type === 'select-press') {
        const dx = e.clientX - interaction.startClient.x;
        const dy = e.clientY - interaction.startClient.y;
        if (Math.hypot(dx, dy) >= 3) {
            const startPoint = interaction.startPoint;
            const hitUnlocked = interaction.hitUnlocked;
            
            if (hitUnlocked) {
                pushHistory();
                if (!selectedIds.has(hitUnlocked.id)) {
                    if (isPrimaryShortcut(e)) {
                        selectedIds.add(hitUnlocked.id);
                    } else {
                        selectedIds = new Set([hitUnlocked.id]);
                    }
                    clearSelectionFrame();
                    updatePropertyMenuForSelection();
                }
                interaction = { type: 'move-selection', last: startPoint };
                
                let moveDx = point.x - startPoint.x;
                let moveDy = point.y - startPoint.y;
                
                if (workspaceMode !== 'infinite') {
                    const centers = getPageCenters();
                    let minDx = -Infinity;
                    let maxDx = Infinity;
                    let minDy = -Infinity;
                    let maxDy = Infinity;
                    
                    boardObjects.forEach(obj => {
                        if (!selectedIds.has(obj.id)) return;
                        const pageIdx = getObjectPageIndex(obj);
                        const p = centers[pageIdx];
                        if (p) {
                            const pageXMin = p.x - p.w / 2;
                            const pageXMax = p.x + p.w / 2;
                            const pageYMin = p.y - p.h / 2;
                            const pageYMax = p.y + p.h / 2;
                            
                            const box = getObjectBounds(obj);
                            if (box) {
                                const hMargin = Math.min(0.03 * box.width, p.w * 0.97);
                                const objMinDx = pageXMin + hMargin - (box.x + box.width);
                                const objMaxDx = pageXMax - hMargin - box.x;
                                
                                const vMargin = Math.min(0.03 * box.height, p.h * 0.97);
                                const objMinDy = pageYMin + vMargin - (box.y + box.height);
                                const objMaxDy = pageYMax - vMargin - box.y;
                                
                                minDx = Math.max(minDx, objMinDx);
                                maxDx = Math.min(maxDx, objMaxDx);
                                minDy = Math.max(minDy, objMinDy);
                                maxDy = Math.min(maxDy, objMaxDy);
                            }
                        }
                    });
                    
                    if (minDx <= maxDx) moveDx = Math.max(minDx, Math.min(maxDx, moveDx));
                    if (minDy <= maxDy) moveDy = Math.max(minDy, Math.min(maxDy, moveDy));
                }
                
                boardObjects.forEach(obj => {
                    if (!selectedIds.has(obj.id)) return;
                    if (obj.type === 'text') {
                        obj.x += moveDx;
                        obj.y += moveDy;
                    } else {
                        translateObjectGeometry(obj, moveDx, moveDy);
                    }
                });
                if (selectionFrame) {
                    selectionFrame.center.x += moveDx;
                    selectionFrame.center.y += moveDy;
                }
                interaction.last = point;
            } else {
                if (!isPrimaryShortcut(e)) {
                    selectedIds.clear();
                    clearSelectionFrame();
                    showTopbarForTool('select');
                }
                const mode = getActiveValue('#tb-select .select-mode-group', 'rect');
                interaction = mode === 'lasso'
                    ? { type: 'select-lasso', points: [startPoint, point] }
                    : { type: 'select-rect', start: startPoint, current: point };
            }
        }
        renderCanvas();
        return;
    }

    if (interaction.type === 'right-click-pending') {
        const dx = e.clientX - interaction.startClient.x;
        const dy = e.clientY - interaction.startClient.y;
        if (interaction.panned || Math.hypot(dx, dy) >= 3) {
            interaction.panned = true;
            const pinnedPositions = getPinnedNoteScreenPositions();
            viewport.x = interaction.startViewport.x + dx;
            viewport.y = interaction.startViewport.y + dy;
            viewport.scale = interaction.startViewport.scale;
            restorePinnedNoteScreenPositions(pinnedPositions);
            refreshActiveTextEditor();
            canvas.style.cursor = 'grabbing';
            renderCanvas();
        }
        interaction.lastClient = { x: e.clientX, y: e.clientY };
        return;
    }

    if (interaction.type === 'pan') {
        const pinnedPositions = getPinnedNoteScreenPositions();
        viewport.x = interaction.startViewport.x + e.clientX - interaction.startClient.x;
        viewport.y = interaction.startViewport.y + e.clientY - interaction.startClient.y;
        viewport.scale = interaction.startViewport.scale;
        restorePinnedNoteScreenPositions(pinnedPositions);
        refreshActiveTextEditor();
        renderCanvas();
        return;
    }

    if (interaction.type === 'draw') {
        const firstPoint = interaction.stroke.points[0];
        if ((interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'highlight') && e.shiftKey && firstPoint) {
            const straightPt = { ...point };
            if (interaction.stroke.tool === 'pen') {
                straightPt.w = interaction.stroke.size;
                straightPt.rawW = interaction.stroke.size;
            }
            interaction.stroke.points = [firstPoint, straightPt];
            interaction.lastScreen = getScreenPoint(e);
            interaction.isStraightLine = true;
        } else if (e.getCoalescedEvents) {
            const coalesced = e.getCoalescedEvents();
            if (coalesced && coalesced.length > 0) {
                for (const coalescedEvent of coalesced) {
                    const currentScreen = getScreenPoint(coalescedEvent);
                    if (!interaction.lastScreen) {
                        interaction.lastScreen = currentScreen;
                        interaction.lastTime = coalescedEvent.timeStamp || e.timeStamp;
                        interaction.lastSpeed = 0;
                    }
                    const sDist = Math.hypot(currentScreen.x - interaction.lastScreen.x, currentScreen.y - interaction.lastScreen.y);
                    const dt = (coalescedEvent.timeStamp || e.timeStamp) - (interaction.lastTime || (coalescedEvent.timeStamp || e.timeStamp));
                    const speed = dt > 0 ? (sDist / dt) : (interaction.lastSpeed || 0);
                    
                    if (interaction.stroke.points.length === 0 || sDist >= 2) {
                        const coalescedPoint = getCanvasPoint(coalescedEvent);
                        const drawPoint = interaction.stroke.tool === 'highlight' && e.shiftKey && firstPoint
                            ? constrainHorizontalEnd(firstPoint, coalescedPoint)
                            : coalescedPoint;
                        if (interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'laser') {
                            const lastPt = interaction.stroke.points[interaction.stroke.points.length - 1];
                            const prevW = lastPt ? lastPt.w : interaction.stroke.size;
                            const dx = drawPoint.x - (lastPt ? lastPt.x : drawPoint.x);
                            const dy = drawPoint.y - (lastPt ? lastPt.y : drawPoint.y);
                            drawPoint.rawW = getStrokePointWidth(interaction.stroke.size, speed, coalescedEvent.pressure, coalescedEvent.pointerType, prevW, dx, dy);
                            drawPoint.w = drawPoint.rawW;
                            
                            // Real-time start taper
                            const pts = interaction.stroke.points;
                            const taperCount = Math.min(6, Math.floor((pts.length + 1) / 2));
                            for (let i = 0; i < taperCount; i++) {
                                const factor = getPenTaperFactor(i, taperCount);
                                pts[i].w = (pts[i].rawW ?? interaction.stroke.size) * factor;
                            }
                        }
                        interaction.stroke.points.push(drawPoint);
                        interaction.lastScreen = currentScreen;
                        interaction.lastTime = coalescedEvent.timeStamp || e.timeStamp;
                        interaction.lastSpeed = speed;
                    }
                }
            } else {
                const currentScreen = getScreenPoint(e);
                if (!interaction.lastScreen) {
                    interaction.lastScreen = currentScreen;
                    interaction.lastTime = e.timeStamp;
                    interaction.lastSpeed = 0;
                }
                const sDist = Math.hypot(currentScreen.x - interaction.lastScreen.x, currentScreen.y - interaction.lastScreen.y);
                const dt = e.timeStamp - (interaction.lastTime || e.timeStamp);
                const speed = dt > 0 ? (sDist / dt) : (interaction.lastSpeed || 0);
                
                if (interaction.stroke.points.length === 0 || sDist >= 2) {
                    const drawPoint = interaction.stroke.tool === 'highlight' && e.shiftKey && firstPoint
                        ? constrainHorizontalEnd(firstPoint, point)
                        : point;
                    if (interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'laser') {
                        const lastPt = interaction.stroke.points[interaction.stroke.points.length - 1];
                        const prevW = lastPt ? lastPt.w : interaction.stroke.size;
                        const dx = drawPoint.x - (lastPt ? lastPt.x : drawPoint.x);
                        const dy = drawPoint.y - (lastPt ? lastPt.y : drawPoint.y);
                        drawPoint.rawW = getStrokePointWidth(interaction.stroke.size, speed, e.pressure, e.pointerType, prevW, dx, dy);
                        drawPoint.w = drawPoint.rawW;
                        
                        // Real-time start taper
                        const pts = interaction.stroke.points;
                        const taperCount = Math.min(6, Math.floor((pts.length + 1) / 2));
                        for (let i = 0; i < taperCount; i++) {
                            const factor = getPenTaperFactor(i, taperCount);
                            pts[i].w = (pts[i].rawW ?? interaction.stroke.size) * factor;
                        }
                    }
                    interaction.stroke.points.push(drawPoint);
                    interaction.lastScreen = currentScreen;
                    interaction.lastTime = e.timeStamp;
                    interaction.lastSpeed = speed;
                }
            }
        } else {
            const currentScreen = getScreenPoint(e);
            if (!interaction.lastScreen) {
                interaction.lastScreen = currentScreen;
                interaction.lastTime = e.timeStamp;
                interaction.lastSpeed = 0;
            }
            const sDist = Math.hypot(currentScreen.x - interaction.lastScreen.x, currentScreen.y - interaction.lastScreen.y);
            const dt = e.timeStamp - (interaction.lastTime || e.timeStamp);
            const speed = dt > 0 ? (sDist / dt) : (interaction.lastSpeed || 0);
            
            if (interaction.stroke.points.length === 0 || sDist >= 2) {
                const drawPoint = interaction.stroke.tool === 'highlight' && e.shiftKey && firstPoint
                    ? constrainHorizontalEnd(firstPoint, point)
                    : point;
                if (interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'laser') {
                    const lastPt = interaction.stroke.points[interaction.stroke.points.length - 1];
                    const prevW = lastPt ? lastPt.w : interaction.stroke.size;
                    const dx = drawPoint.x - (lastPt ? lastPt.x : drawPoint.x);
                    const dy = drawPoint.y - (lastPt ? lastPt.y : drawPoint.y);
                    drawPoint.rawW = getStrokePointWidth(interaction.stroke.size, speed, e.pressure, e.pointerType, prevW, dx, dy);
                    drawPoint.w = drawPoint.rawW;
                    
                    // Real-time start taper
                    const pts = interaction.stroke.points;
                    const taperCount = Math.min(6, Math.floor((pts.length + 1) / 2));
                    for (let i = 0; i < taperCount; i++) {
                        const factor = getPenTaperFactor(i, taperCount);
                        pts[i].w = (pts[i].rawW ?? interaction.stroke.size) * factor;
                    }
                }
                interaction.stroke.points.push(drawPoint);
                interaction.lastScreen = currentScreen;
                interaction.lastTime = e.timeStamp;
                interaction.lastSpeed = speed;
            }
        }
        renderCanvas();
        return;
    }

    if (interaction.type === 'shape2d' || interaction.type === 'shape2d-drag') {
        interaction.current = shapePoint;
        interaction.shiftKey = !!e.shiftKey;
        updateSectorSweepInteraction(interaction, shapePoint);
        renderCanvas();
        return;
    }

    if (interaction.type === 'shape3d-drag') {
        interaction.current = point;
        renderCanvas();
        return;
    }

    if (interaction.type === 'erase-free') {
        const cfg = getEraserConfig();
        const sample = { ...point, shape: cfg.shape, size: cfg.size };
        applyFreeEraserPath(interaction.lastSample || sample, sample);
        interaction.lastSample = sample;
        renderCanvas();
        return;
    }

    if (interaction.type === 'erase-gap') {
        const last = interaction.points[interaction.points.length - 1];
        if (!last || Math.hypot(point.x - last.x, point.y - last.y) >= 2) {
            interaction.points.push(point);
        }
        renderCanvas();
        return;
    }

    if (interaction.type === 'erase-stroke') {
        const cfg = getEraserConfig();
        const hit = findTopObjectAtEraserSample({ ...point, shape: cfg.shape, size: cfg.size });
        if (hit) {
            if (!interaction.historyPushed) {
                pushHistory();
                interaction.historyPushed = true;
            }
            deleteObjects(new Set([hit.id]), false);
            renderCanvas();
        }
        return;
    }

    if (interaction.type === 'select-rect' || interaction.type === 'export-rect') {
        interaction.current = point;
        renderCanvas();
        return;
    }

    if (interaction.type === 'select-lasso') {
        interaction.points.push(point);
        renderCanvas();
        return;
    }

    if (interaction.type === 'move-selection') {
        let dx = point.x - interaction.last.x;
        let dy = point.y - interaction.last.y;
        
        if (workspaceMode !== 'infinite') {
            const centers = getPageCenters();
            let minDx = -Infinity;
            let maxDx = Infinity;
            let minDy = -Infinity;
            let maxDy = Infinity;
            
            boardObjects.forEach(obj => {
                if (!selectedIds.has(obj.id)) return;
                const pageIdx = getObjectPageIndex(obj);
                const p = centers[pageIdx];
                if (p) {
                    const pageXMin = p.x - p.w / 2;
                    const pageXMax = p.x + p.w / 2;
                    const pageYMin = p.y - p.h / 2;
                    const pageYMax = p.y + p.h / 2;
                    
                    const box = getObjectBounds(obj);
                    if (box) {
                        const hMargin = Math.min(0.03 * box.width, p.w * 0.97);
                        const objMinDx = pageXMin + hMargin - (box.x + box.width);
                        const objMaxDx = pageXMax - hMargin - box.x;
                        
                        const vMargin = Math.min(0.03 * box.height, p.h * 0.97);
                        const objMinDy = pageYMin + vMargin - (box.y + box.height);
                        const objMaxDy = pageYMax - vMargin - box.y;
                        
                        minDx = Math.max(minDx, objMinDx);
                        maxDx = Math.min(maxDx, objMaxDx);
                        minDy = Math.max(minDy, objMinDy);
                        maxDy = Math.min(maxDy, objMaxDy);
                    }
                }
            });
            
            if (minDx <= maxDx) dx = Math.max(minDx, Math.min(maxDx, dx));
            if (minDy <= maxDy) dy = Math.max(minDy, Math.min(maxDy, dy));
        }
        
        boardObjects.forEach(obj => {
            if (!selectedIds.has(obj.id)) return;
            if (obj.locked) return;
            if (obj.type === 'text') {
                obj.x += dx;
                obj.y += dy;
            } else {
                translateObjectGeometry(obj, dx, dy);
            }
        });
        if (selectionFrame) {
            selectionFrame.center.x += dx;
            selectionFrame.center.y += dy;
        }
        interaction.last = point;
        renderCanvas();
        return;
    }

    if (interaction.type === 'move-shape-point') {
        const obj = getObjectById(interaction.objectId);
        if (obj?.type === 'shape2d') {
            if (obj.shape === 'circleTangent') {
                let circle = null;
                if (obj.circleId) {
                    const circleObj = getObjectById(obj.circleId);
                    if (circleObj) {
                        circle = getCircleGeometry(circleObj);
                    }
                }
                if (!circle && obj.circleCenter && typeof obj.circleRadius === 'number') {
                    circle = { center: obj.circleCenter, radius: obj.circleRadius };
                }
                
                if (circle) {
                    if (interaction.pointRole === 'tangent') {
                        const C = circle.center;
                        const R = circle.radius;
                        const theta = Math.atan2(point.y - C.y, point.x - C.x);
                        
                        const T_new = {
                            x: C.x + R * Math.cos(theta),
                            y: C.y + R * Math.sin(theta)
                        };
                        
                        const lenA = dist(obj.points[0], obj.points[1]);
                        const lenB = dist(obj.points[0], obj.points[2]);
                        
                        const ux = -Math.sin(theta);
                        const uy = Math.cos(theta);
                        
                        const oldTheta = Math.atan2(obj.points[0].y - C.y, obj.points[0].x - C.x);
                        const oldUx = -Math.sin(oldTheta);
                        const oldUy = Math.cos(oldTheta);
                        
                        const projA = (obj.points[1].x - obj.points[0].x) * oldUx + (obj.points[1].y - obj.points[0].y) * oldUy;
                        const projB = (obj.points[2].x - obj.points[0].x) * oldUx + (obj.points[2].y - obj.points[0].y) * oldUy;
                        
                        const signA = projA >= 0 ? 1 : -1;
                        const signB = projB >= 0 ? 1 : -1;
                        
                        obj.points[0] = T_new;
                        obj.points[1] = {
                            x: T_new.x + ux * lenA * signA,
                            y: T_new.y + uy * lenA * signA
                        };
                        obj.points[2] = {
                            x: T_new.x + ux * lenB * signB,
                            y: T_new.y + uy * lenB * signB
                        };
                    } else if (interaction.pointRole === 'endpoint') {
                        const T = obj.points[0];
                        const C = circle.center;
                        const theta = Math.atan2(T.y - C.y, T.x - C.x);
                        const ux = -Math.sin(theta);
                        const uy = Math.cos(theta);
                        
                        const targetLinePoint = { x: T.x + ux, y: T.y + uy };
                        const projected = projectPointOnLine(T, targetLinePoint, point);
                        
                        obj.points[interaction.pointIndex] = projected;
                    }
                } else {
                    obj.points[interaction.pointIndex] = clonePoint(point);
                }
                
                clearSelectionFrame();
                renderCanvas();
                return;
            }

            if (interaction.pointRole === 'construction') {
                const constructionCount = ['angleBisector', 'parabola3', 'axialSymmetry'].includes(obj.shape) ? 3 : 2;
                obj.constructionPoints ??= getConstructionPoints(obj)?.slice(0, constructionCount).map(clonePoint) || [];
                if (obj.constructionPoints[interaction.pointIndex]) {
                    obj.constructionPoints[interaction.pointIndex] = obj.shape === 'parabola3'
                        ? inverseTransformParabolaPoint(obj, point)
                        : clonePoint(point);
                    recomputeConstructedShape(obj);
                }
                clearSelectionFrame();
                renderCanvas();
                return;
            }

            if (obj.shape === 'perpendicularBisector' && interaction.pointRole === 'endpoint') {
                constrainPerpendicularEndpoint(obj, interaction.pointIndex, point);
                clearSelectionFrame();
                renderCanvas();
                return;
            }

    if (obj.shape === 'angleBisector' && interaction.pointRole === 'endpoint') {
                constrainAngleBisectorEndpoint(obj, point);
                clearSelectionFrame();
                renderCanvas();
                return;
            }

            if (obj.shape === 'parabola3' && interaction.pointRole === 'endpoint') {
                constrainParabolaEndpoint(obj, interaction.pointIndex, point);
                clearSelectionFrame();
                renderCanvas();
                return;
            }

            if (['rectangularPrism', 'parallelepiped'].includes(obj.shape) && ['anchor', 'dimension'].includes(interaction.pointRole)) {
                constrainRectangularPrismHandle(obj, interaction.pointIndex, point, e.shiftKey);
                clearSelectionFrame();
                renderCanvas();
                return;
            }
            if (obj.shape === 'triangularPrism' && ['anchor', 'dimension'].includes(interaction.pointRole)) {
                constrainTriangularPrismHandle(obj, interaction.pointIndex, point);
                clearSelectionFrame();
                renderCanvas();
                return;
            }
            if ((obj.shape === 'sphere' || obj.shape === 'halfSphere') && ['anchor', 'dimension'].includes(interaction.pointRole)) {
                constrainSphereHandle(obj, interaction.pointIndex, point);
                clearSelectionFrame();
                renderCanvas();
                return;
            }

            if (!obj.points?.[interaction.pointIndex]) return;
            obj.points[interaction.pointIndex] = clonePoint(point);
            if (obj.shape !== 'midpoint') {
                if (obj.shape === 'rectangle' || obj.shape === 'freeEllipse' || obj.shape === 'line' || obj.shape === 'arrow') {
                    obj.shiftMode = !!e.shiftKey;
                }
                obj.points = getShapePoints(obj.shape, obj.points, e.shiftKey);
            }
            if (obj.shape === 'sector' && interaction.pointIndex === 2 && obj.points.length >= 3) {
                const start = Math.atan2(obj.points[1].y - obj.points[0].y, obj.points[1].x - obj.points[0].x);
                const target = Math.atan2(obj.points[2].y - obj.points[0].y, obj.points[2].x - obj.points[0].x);
                obj.sectorDirection = obj.sectorDirection || 1;
                obj.sectorSweep = obj.sectorDirection >= 0 ? normalizeAngle(target - start) : normalizeAngle(start - target);
            }
            clearSelectionFrame();
            renderCanvas();
        }
        return;
    }

    if (interaction.type === 'resize-selection') {
        applyResizeTransform(interaction, point, e.shiftKey);
        syncPropertyMenuForSelection(getSelectionToolName());
        clearSelectionFrame();
        renderCanvas();
        return;
    }

    if (interaction.type === 'rotate-selection') {
        applyRotateTransform(interaction, point);
        renderCanvas();
    }
});

function handleCanvasUp(e, options = {}) {
    const keepCapture = !!options.keepCapture;
    if (!keepCapture) {
        lastRawPoint = null;
        wasDrawingBeforeSuspension = false;
        if (e && e.pointerId != null && canvas.releasePointerCapture) {
            try {
                canvas.releasePointerCapture(e.pointerId);
            } catch (err) {}
        }
    }
    notePressedAction = null;
    if (!interaction) return;

    if (interaction.type === 'select-press') {
        const hitObject = interaction.hitObject;
        if (hitObject) {
            if (isPrimaryShortcut(e)) {
                if (!interaction.clickedInsideFrame) {
                    if (selectedIds.has(hitObject.id)) {
                        selectedIds.delete(hitObject.id);
                    } else {
                        selectedIds.add(hitObject.id);
                    }
                    clearSelectionFrame();
                    updatePropertyMenuForSelection();
                }
            } else {
                // Keep the entire selection group intact if clicking inside the existing selected objects
                if (!selectedIds.has(hitObject.id)) {
                    selectedIds = new Set([hitObject.id]);
                    clearSelectionFrame();
                    updatePropertyMenuForSelection();
                }
            }
        } else {
            if (!isPrimaryShortcut(e)) {
                selectedIds.clear();
                clearSelectionFrame();
                showTopbarForTool('select');
            }
        }
        interaction = null;
        updateCanvasCursor();
        renderCanvas();
        return;
    }

    if (interaction.type === 'right-click-pending') {
        const panned = interaction.panned;
        const startClient = interaction.startClient;
        interaction = null;
        updateCanvasCursor();
        renderCanvas();
        
        if (!panned) {
            const clickEvent = { clientX: startClient.x, clientY: startClient.y };
            const point = screenToWorld(startClient.x, startClient.y);
            const hit = findTopObject(point, { includeLocked: true });
            if (hit) {
                if (!selectedIds.has(hit.id)) {
                    selectedIds = new Set([hit.id]);
                    clearSelectionFrame();
                    updatePropertyMenuForSelection();
                    renderCanvas();
                }
                ignoreNextDocumentClick = true;
                openObjectContextMenu(clickEvent.clientX, clickEvent.clientY, { worldPoint: point });
            } else {
                selectedIds.clear();
                clearSelectionFrame();
                updatePropertyMenuForSelection();
                renderCanvas();
                ignoreNextDocumentClick = true;
                openObjectContextMenu(clickEvent.clientX, clickEvent.clientY, { empty: true, worldPoint: point });
            }
        }
        return;
    }
    if (interaction.type === 'shape2d') return;

    if (interaction.type === 'shape3d-drag') {
        const point = getCanvasPoint(e);
        const start = interaction.points[0];
        interaction.current = point;
        if (start && dist(start, point) >= DRAG_CREATE_MIN_DISTANCE) {
            pushHistory();
            let created;
            if (interaction.shape === 'cone') {
                created = makeConeObject(start, point);
            } else if (interaction.shape === 'triangularPrism') {
                created = makeTriangularPrismObject(start, point);
            } else if (interaction.shape === 'sphere') {
                created = makeSphereObject(start, point);
            } else if (interaction.shape === 'halfSphere') {
                created = makeHalfSphereObject(start, point);
            } else if (interaction.shape === 'cylinder') {
                created = makeCylinderObject(start, point);
            } else if (interaction.shape === 'truncatedPyramid') {
                created = makeTruncatedPyramidObject(start, point);
            } else if (interaction.shape === 'truncatedCone') {
                created = makeTruncatedConeObject(start, point);
            } else {
                created = makeRectangularPrismObject(start, point);
            }
            finishCreatedShape(created);
        } else {
            interaction = null;
        }
        updateCanvasCursor();
        renderCanvas();
        return;
    }

    if (interaction.type === 'shape2d-drag') {
        const point = getShapeCanvasPoint(e);
        const start = interaction.points[0];
        interaction.current = point;
        interaction.shiftKey = !!e.shiftKey;
        if (start && dist(start, point) >= DRAG_CREATE_MIN_DISTANCE) {
            pushHistory();
            const created = makeShapeObject(interaction.shape, [start, point], interaction.shiftKey);
            finishCreatedShape(created);
        } else {
            interaction = null;
        }
        updateCanvasCursor();
        renderCanvas();
        return;
    }

    if (interaction.type === 'draw') {
        if (interaction.stroke.points.length >= 1) {
            if (interaction.stroke.tool === 'laser') {
                addLaserStroke(interaction.stroke);
            } else {
                pushHistory();
                if (interaction.isStraightLine && (interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'highlight')) {
                    const pStart = interaction.stroke.points[0];
                    const pEnd = interaction.stroke.points[interaction.stroke.points.length - 1];
                    const lineObj = makeShapeObject('line', [clonePoint(pStart), clonePoint(pEnd)], false, {
                        color: interaction.stroke.color,
                        size: interaction.stroke.size,
                        style: interaction.stroke.style,
                        dash: interaction.stroke.dash,
                        lineCap: interaction.stroke.lineCap,
                        alpha: interaction.stroke.alpha,
                        composite: interaction.stroke.composite
                    });
                    const toSplit = lineObj || interaction.stroke;
                    const splitList = splitA4StrokeOrObject(toSplit);
                    splitList.forEach(obj => boardObjects.push(obj));
                } else {
                    if (interaction.stroke.tool === 'pen' || interaction.stroke.tool === 'laser') {
                        const pts = interaction.stroke.points;
                        const baseSize = interaction.stroke.size;
                        
                        // Ensure rawW is set on all points
                        for (let i = 0; i < pts.length; i++) {
                            pts[i].rawW = pts[i].rawW ?? pts[i].w ?? baseSize;
                        }
                        
                        // Apply end and start taper upon stroke completion
                        const taperCount = Math.min(6, Math.floor(pts.length / 2));
                        for (let i = 0; i < taperCount; i++) {
                            const factor = getPenTaperFactor(i, taperCount);
                            pts[i].w = pts[i].rawW * factor;
                            const endIdx = pts.length - 1 - i;
                            pts[endIdx].w = pts[endIdx].rawW * factor;
                        }
                    }
                    // Áp dụng bộ lọc mịn Gaussi/Binomial để loại bỏ hoàn toàn các nốt lồi lõm răng cưa
                    interaction.stroke.points = getSmoothedStrokePoints(
                        interaction.stroke.points,
                        interaction.stroke.tool === 'pen' ? 2 : 1
                    );
                    interaction.stroke.curveSmoothed = true;
                    const splitList = splitA4StrokeOrObject(interaction.stroke);
                    splitList.forEach(obj => boardObjects.push(obj));
                }
            }
        }
    }

    if (interaction.type === 'select-rect') {
        const rect = rectFromPoints(interaction.start, interaction.current);
        const newIds = boardObjects.filter(obj => obj.type !== 'eraser' && objectIntersectsRect(obj, rect)).map(obj => obj.id);
        if (isPrimaryShortcut(e)) {
            newIds.forEach(id => selectedIds.add(id));
        } else {
            selectedIds = new Set(newIds);
        }
        clearSelectionFrame();
        updatePropertyMenuForSelection();
    }

    if (interaction.type === 'export-rect') {
        const rect = rectFromPoints(interaction.start, interaction.current);
        const restoreTool = (typeof previousToolBeforeExport !== 'undefined' && previousToolBeforeExport)
            ? previousToolBeforeExport
            : 'select';
        selectTool(restoreTool);
        
        if (rect && rect.width > 5 && rect.height > 5) {
            openExportModal({ type: 'selection-rect', bounds: rect });
        }
    }

    if (interaction.type === 'select-lasso') {
        const polygon = interaction.points;
        const newIds = boardObjects.filter(obj => obj.type !== 'eraser' && objectIntersectsLasso(obj, polygon)).map(obj => obj.id);
        if (isPrimaryShortcut(e)) {
            newIds.forEach(id => selectedIds.add(id));
        } else {
            selectedIds = new Set(newIds);
        }
        clearSelectionFrame();
        updatePropertyMenuForSelection();
    }

    if (interaction.type === 'erase-gap') {
        applyLassoGapEraser(interaction.points);
    }

    interaction = null;
    hideContextHint(true);
    updateCanvasCursor();
    renderCanvas();
}

canvas.addEventListener('pointerup', handleCanvasUp);
canvas.addEventListener('pointercancel', handleCanvasUp);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && activeTool === 'shape2d' && interaction?.type === 'shape2d' && SHAPE2D_CLOSED_MULTI_POINT.has(interaction.shape)) {
        e.preventDefault();
        e.stopImmediatePropagation?.();
        finishClosedMultiPointShape();
        return;
    }
    if (e.key === 'Enter' && activeTool === 'shape2d' && interaction?.type === 'shape2d' && interaction.shape === 'interpolationCurve') {
        e.preventDefault();
        e.stopImmediatePropagation?.();
        finishInterpolationCurve();
        return;
    }
    if (e.key === 'Shift' && (interaction?.type === 'shape2d' || interaction?.type === 'shape2d-drag')) {
        interaction.shiftKey = true;
        renderCanvas();
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Shift' && (interaction?.type === 'shape2d' || interaction?.type === 'shape2d-drag')) {
        interaction.shiftKey = false;
        renderCanvas();
    }
});

canvas.addEventListener('pointerleave', () => {
    eraserPreview = null;
    hideEraserCursor();
    noteHoverAction = null;
    notePressedAction = null;
    updateCanvasCursor();
    renderCanvas();
});

canvas.addEventListener('dblclick', (e) => {
    if (activeTool !== 'select') return;
    e.preventDefault();
    const point = getCanvasPoint(e);
    const controlPoint = hitShapeControlPoint(point);
    if (controlPoint) {
        selectedIds = new Set([controlPoint.obj.id]);
        clearSelectionFrame();
        updatePropertyMenuForSelection();
        renderCanvas();

        const allPointsShown = controlPoint.obj.showPoints;
        const togglePointsLabel = allPointsShown
            ? (currentLang === 'vi' ? 'Ẩn điểm neo' : 'Hide points')
            : (currentLang === 'vi' ? 'Hiển thị điểm neo' : 'Show points');
        openObjectContextMenu(e.clientX, e.clientY, {
            worldPoint: point,
            items: [
                { action: 'toggle-points', icon: 'fa-circle-dot', label: togglePointsLabel }
            ]
        });
        return;
    }
    const hit = findTopObject(point, { includeLocked: true });
    if (hit && hit.type === 'text' && !hit.locked) {
        const kind = isNoteObject(hit) ? 'note' : 'text';
        startTextEditor({ x: hit.x, y: hit.y }, kind, hit);
    }
});

document.addEventListener('keydown', (e) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && !isTypingTarget(e.target) && selectedIds.size) {
        e.preventDefault();
        deleteObjects(selectedIds);
    }
});

// Paste event listener for files (images & PDFs) from clipboard
document.addEventListener('paste', async (e) => {
    if (isTypingTarget(e.target)) return;
    
    if (e.clipboardData?.files && e.clipboardData.files.length > 0) {
        const file = e.clipboardData.files[0];
        const isImage = file.type.startsWith('image/');
        const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
        
        if (isImage || isPdf) {
            e.preventDefault();
            const centerPoint = screenToWorld(lastMouseScreen.x, lastMouseScreen.y);
            if (isImage) {
                insertImageFile(file, centerPoint);
            } else {
                insertPdfFile(file, centerPoint);
            }
        }
    }
});

// Drag and drop event listeners for files (images & PDFs)
document.addEventListener('dragover', (e) => {
    if (e.dataTransfer?.types.includes('Files')) {
        e.preventDefault();
    }
});

document.addEventListener('drop', async (e) => {
    if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        const isImage = file.type.startsWith('image/');
        const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
        
        if (isImage || isPdf) {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const dropPoint = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
            if (isImage) {
                insertImageFile(file, dropPoint);
            } else {
                insertPdfFile(file, dropPoint);
            }
        }
    }
});

window.whiteboardReady = true;
updateZoomLabel();
syncCreationModeControls();
syncActiveShapeIndicator();
syncShapeFillPaletteDots();
syncStrokePaletteDots();
syncTextBgPaletteDots();
renderCanvas();
updateCanvasCursor();
window.MathJax?.startup?.promise?.then(() => {
    mathSvgCache.clear();
    renderCanvas();
});

// ==============================================================================
// KHỐI 6: MENU PLUG HOÀN TÁC, LÀM LẠI & ZOOM
// ==============================================================================
document.querySelectorAll('.zoom-option').forEach(item => {
    item.addEventListener('click', (e) => {
        document.getElementById('zoom-menu').classList.remove('show');
        const zoom = item.getAttribute('data-zoom');
        if (zoom === 'fit') {
            if (workspaceMode === 'a4') {
                fitA4PageToAxis('width');
            } else {
                fitToObjects();
            }
        }
        else if (zoom === 'fit-width') {
            if (workspaceMode === 'a4') {
                fitA4PageToAxis('width');
            } else {
                fitObjectsToAxis('width');
            }
        }
        else if (zoom === 'fit-height') {
            if (workspaceMode === 'a4') {
                fitA4PageToAxis('height');
            } else {
                fitObjectsToAxis('height');
            }
        }
        else {
            let scaleVal = Number(zoom);
            if (workspaceMode !== 'infinite') {
                const baseScale = getA4BaseScale();
                updateA4ZoomReferenceScale(baseScale);
                scaleVal = scaleVal * baseScale;
            }
            setZoom(scaleVal, lastMouseScreen);
        }
    });
});

document.getElementById('btn-zoom-in')?.addEventListener('click', () => zoomBy(1.15, lastMouseScreen));
document.getElementById('btn-zoom-out')?.addEventListener('click', () => zoomBy(1 / 1.15, lastMouseScreen));

function flashButton(button) {
    if (!button) return;
    button.classList.add('shortcut-flash');
    setTimeout(() => button.classList.remove('shortcut-flash'), 180);
}

const btnUndo = document.getElementById('btn-undo');
const btnRedo = document.getElementById('btn-redo');
btnUndo?.addEventListener('click', undoBoard);
btnRedo?.addEventListener('click', redoBoard);

const jsonFileInput = document.createElement('input');
jsonFileInput.type = 'file';
jsonFileInput.accept = 'application/json,.json';
jsonFileInput.style.display = 'none';
document.body.appendChild(jsonFileInput);

const imageFileInput = document.createElement('input');
imageFileInput.type = 'file';
imageFileInput.accept = 'image/*';
imageFileInput.style.display = 'none';
document.body.appendChild(imageFileInput);

const pdfFileInput = document.createElement('input');
pdfFileInput.type = 'file';
pdfFileInput.accept = 'application/pdf,.pdf';
pdfFileInput.style.display = 'none';
document.body.appendChild(pdfFileInput);

document.getElementById('btn-save-json')?.addEventListener('click', saveBoardJson);
document.getElementById('btn-load-json')?.addEventListener('click', () => {
    jsonFileInput.value = '';
    jsonFileInput.click();
});
jsonFileInput.addEventListener('change', () => loadBoardJsonFile(jsonFileInput.files?.[0]));
document.getElementById('btn-import-img')?.addEventListener('click', () => openImageInsertPicker(getVisibleCenterWorld()));
document.getElementById('btn-import-pdf')?.addEventListener('click', () => openPdfInsertPicker(getVisibleCenterWorld()));
imageFileInput.addEventListener('change', async () => {
    const target = pendingInsertTarget || getVisibleCenterWorld();
    pendingInsertTarget = null;
    await insertImageFile(imageFileInput.files?.[0], target);
});
pdfFileInput.addEventListener('change', async () => {
    const target = pendingInsertTarget || getVisibleCenterWorld();
    pendingInsertTarget = null;
    await insertPdfFile(pdfFileInput.files?.[0], target);
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    lastMouseScreen = getScreenPoint(e);
    
    const isZoom = e.ctrlKey || e.metaKey;
    const isHorizontalScroll = e.shiftKey;
    
    if (isZoom) {
        zoomBy(e.deltaY < 0 ? 1.1 : 1 / 1.1, lastMouseScreen);
    } else {
        let triggerSwitch = false;
        let direction = 0; // 1 for next page (scroll down), -1 for prev page (scroll up)
        
        if (workspaceMode !== 'infinite' && (a4LayoutMode === 'single-page' || a4LayoutMode === '2-pages')) {
            const centers = getPageCenters();
            let visibleCenters = centers;
            if (a4LayoutMode === 'single-page') {
                visibleCenters = [centers[currentPageIndex]];
            } else {
                const startIdx = currentPageIndex - (currentPageIndex % 2);
                visibleCenters = centers.slice(startIdx, startIdx + 2);
            }
            const firstPage = visibleCenters[0];
            const lastPage = visibleCenters[visibleCenters.length - 1];
            const stackH = lastPage.endY - firstPage.startY;
            const paperStackH = stackH * viewport.scale;
            const viewH = canvasCssSize.height || window.innerHeight;
            
            const now = Date.now();
            if (now - lastPageSwitchTime > PAGE_SWITCH_COOLDOWN) {
                if (e.deltaY > 5) {
                    if (paperStackH <= viewH) {
                        triggerSwitch = true;
                        direction = 1;
                    } else {
                        const verticalPadding = 120;
                        const minY = viewH - verticalPadding - lastPage.endY * viewport.scale;
                        if (viewport.y <= minY + 2) {
                            triggerSwitch = true;
                            direction = 1;
                        }
                    }
                } else if (e.deltaY < -5) {
                    if (paperStackH <= viewH) {
                        triggerSwitch = true;
                        direction = -1;
                    } else {
                        const verticalPadding = 120;
                        const maxY = verticalPadding - firstPage.startY * viewport.scale;
                        if (viewport.y >= maxY - 2) {
                            triggerSwitch = true;
                            direction = -1;
                        }
                    }
                }
            }
        }
        
        if (triggerSwitch) {
            const step = (a4LayoutMode === '2-pages') ? 2 : 1;
            const nextIdx = currentPageIndex + direction * step;
            if (nextIdx >= 0 && nextIdx < pages.length) {
                lastPageSwitchTime = Date.now();
                currentPageIndex = nextIdx;
                if (a4LayoutMode === '2-pages') {
                    currentPageIndex = currentPageIndex - (currentPageIndex % 2);
                }
                userSelectedPageExplicitly = false;
                updatePageIndicator();
                
                const nextCenters = getPageCenters();
                let nextVisible = nextCenters;
                if (a4LayoutMode === 'single-page') {
                    nextVisible = [nextCenters[currentPageIndex]];
                } else {
                    const startIdx = currentPageIndex - (currentPageIndex % 2);
                    nextVisible = nextCenters.slice(startIdx, startIdx + 2);
                }
                const firstPage = nextVisible[0];
                const lastPage = nextVisible[nextVisible.length - 1];
                const stackH = lastPage.endY - firstPage.startY;
                const paperStackH = stackH * viewport.scale;
                const viewH = canvasCssSize.height || window.innerHeight;
                
                if (paperStackH <= viewH) {
                    const stackCenterY = firstPage.startY + stackH / 2;
                    viewport.y = viewH / 2 - stackCenterY * viewport.scale;
                } else {
                    const verticalPadding = 120;
                    if (direction > 0) {
                        viewport.y = verticalPadding - firstPage.startY * viewport.scale;
                    } else {
                        viewport.y = viewH - verticalPadding - lastPage.endY * viewport.scale;
                    }
                }
                
                constrainA4Viewport();
                renderCanvas();
                return;
            }
        }
        
        const pinnedPositions = typeof getPinnedNoteScreenPositions === 'function' ? getPinnedNoteScreenPositions() : null;
        
        if (isHorizontalScroll) {
            const dx = e.deltaX !== 0 ? e.deltaX : e.deltaY;
            viewport.x -= dx;
        } else {
            viewport.y -= e.deltaY;
            if (e.deltaX !== 0) {
                viewport.x -= e.deltaX;
            }
        }
        
        if (pinnedPositions && typeof restorePinnedNoteScreenPositions === 'function') {
            restorePinnedNoteScreenPositions(pinnedPositions);
        }
        if (typeof refreshActiveTextEditor === 'function') {
            refreshActiveTextEditor();
        }
        constrainA4Viewport();
        renderCanvas();
    }
}, { passive: false });

// ==============================================================================
// KHỐI 7: HIỆU ỨNG ZEN MODE (SHIFT+Z) VÀ COLLAPSE TOPBAR PROPERTY (CMD/CTRL+M)
// ==============================================================================
function isTypingTarget(target) {
    if (numberInputBlurredByPointer && target?.matches?.('input[type="number"]')) return false;
    return !!activeEditor || target?.matches?.('input, textarea, select, [contenteditable="true"]');
}

function isRealTextEditingTarget(target) {
    return !!activeEditor || target?.matches?.('textarea, input[type="text"], input[type="search"], input[type="url"], input[type="email"], input[type="password"], [contenteditable="true"]');
}

function toggleTopbarCollapsed() {
    const topbar = document.getElementById('main-topbar');
    const btnToggleTopbar = document.getElementById('btn-toggle-topbar');

    if (!topbar || !btnToggleTopbar) return;

    const icon = btnToggleTopbar.querySelector('i');
    topbar.classList.toggle('collapsed');
    if (icon) icon.className = topbar.classList.contains('collapsed')
        ? 'fa-solid fa-chevron-right'
        : 'fa-solid fa-chevron-left';
    if (!topbar.classList.contains('collapsed')) scheduleTopbarLayout();
}

function moveSidebarSelection(direction) {
    const toolList = Array.from(tools);
    const currentIndex = sidebarKeyboardIndex >= 0
        ? sidebarKeyboardIndex
        : Math.max(0, toolList.findIndex(tool => tool.classList.contains('active')));
    const selectedTool = setSidebarKeyboardSelection(currentIndex + direction);
    const nextTool = selectedTool?.getAttribute('data-tool');
    if (nextTool) selectTool(nextTool);
}

function isBrowsingShape2dMenu() {
    return shape2dKeyboardMode
        && shape2dMenu?.classList.contains('show')
        && activeTool === 'shape2d';
}

function handleShape2dMenuKeyboard(e) {
    if (!isBrowsingShape2dMenu()) return false;

    const columns = getShape2dMenuColumnCount();
    if (e.key === 'ArrowLeft' && shape2dKeyboardIndex % columns === 0) {
        e.preventDefault();
        closeShapeSubmenus();
        syncSidebarKeyboardSelection('shape2d');
        return true;
    }

    const moves = {
        ArrowRight: 1,
        ArrowLeft: -1,
        ArrowDown: columns,
        ArrowUp: -columns
    };

    if (e.key in moves) {
        e.preventDefault();
        setShape2dKeyboardSelection(shape2dKeyboardIndex + moves[e.key]);
        return true;
    }

    if (e.key === 'Enter') {
        e.preventDefault();
        selectShape2dItem(getShape2dMenuItems()[shape2dKeyboardIndex]);
        return true;
    }

    return false;
}

window.addEventListener('keydown', (e) => {
    suppressNextHintHide = false;
    hideContextHint();
    const key = e.key.toLowerCase();
    const typing = isTypingTarget(e.target);
    const primaryDown = isPrimaryShortcut(e);
    const isSelectAllShortcut = primaryDown && key === 'a' && !e.altKey && !e.shiftKey;

    if (e.key === 'Escape') {
        e.preventDefault();
        resetBrowserFocusAndSelection();
        closeObjectContextMenu();
        cancelCurrentAction();
        return;
    }

    if (handleTextFormattingShortcut(e, key, primaryDown)) return;
    if (handleSelectedTextFormattingShortcut(e, key, primaryDown)) return;

    if (isSelectAllShortcut && !isRealTextEditingTarget(e.target)) {
        e.preventDefault();
        selectAllObjects();
        return;
    }

    if (typing) return;

    if (!primaryDown && !e.altKey && !e.metaKey && key === 'i') {
        e.preventDefault();
        shortcutsModal?.classList.toggle('show');
        return;
    }

    if (e.altKey && !primaryDown && !e.metaKey && (key === 'g' || e.code === 'KeyG')) {
        e.preventDefault();
        toggleSnapToGrid();
        flashButton(getSnapGridButton());
        return;
    }

    if (e.altKey && !primaryDown && !e.metaKey && (key === 'l' || e.code === 'KeyL')) {
        e.preventDefault();
        toggleLanguage();
        flashButton(langBtn);
        return;
    }

    if (e.altKey && !primaryDown && !e.metaKey && (key === 't' || e.code === 'KeyT')) {
        e.preventDefault();
        toggleTheme();
        flashButton(themeBtn);
        return;
    }

    const isMac = isMacPlatform;
    const isFullscreenShortcut = (e.key === 'F11') || (isMac && e.ctrlKey && e.metaKey && key === 'f');
    if (isFullscreenShortcut) {
        e.preventDefault();
        btnFullscreen?.click();
        return;
    }

    if (shortcutsModal?.classList.contains('show')) return;

    if (handleShape2dMenuKeyboard(e)) return;

    const isNKey = (key === 'n' || e.code === 'KeyN');
    const isCtrlAltN = (e.altKey && primaryDown && isNKey);
    const isPrimaryN = (primaryDown && isNKey && !e.altKey && !e.shiftKey);
    if (isPrimaryN || isCtrlAltN) {
        e.preventDefault();
        if (workspaceMode === 'a4') {
            addNewPage();
            flashButton(document.getElementById('btn-add-page'));
        }
        return;
    }

    if (isSelectAllShortcut) {
        e.preventDefault();
        selectAllObjects();
        return;
    }

    if (primaryDown && key === 'c') {
        if (copySelectedObjectsToClipboard()) e.preventDefault();
        return;
    }

    if (primaryDown && key === 'x') {
        if (cutSelectedObjectsToClipboard()) e.preventDefault();
        return;
    }

    if (primaryDown && key === 'v') {
        if (pasteClipboardAtCursor()) e.preventDefault();
        return;
    }

    if (e.shiftKey && !primaryDown && key === 'z') {
        e.preventDefault();
        document.body.classList.toggle('zen-mode');
        return;
    }

    if (primaryDown && key === 'm') {
        e.preventDefault();
        toggleTopbarCollapsed();
        return;
    }

    if (primaryDown && e.shiftKey && key === 'z') {
        e.preventDefault();
        flashButton(btnRedo);
        document.getElementById('btn-redo')?.click();
        return;
    }

    if (primaryDown && key === 'z') {
        e.preventDefault();
        flashButton(btnUndo);
        document.getElementById('btn-undo')?.click();
        return;
    }

    if (primaryDown && key === 's') {
        e.preventDefault();
        saveBoardJson();
        return;
    }

    if (primaryDown && key === 'o') {
        e.preventDefault();
        jsonFileInput.value = '';
        jsonFileInput.click();
        return;
    }

    if (!primaryDown && !e.altKey && !e.metaKey && key === 's') {
        e.preventDefault();
        settingsPanel?.classList.toggle('show');
        return;
    }

    if (primaryDown && e.shiftKey && key === 'l') {
        const selected = getSelectedObjects();
        if (selected.length) {
            e.preventDefault();
            pushHistory();
            const shouldLock = !selected.every(obj => obj.locked);
            selected.forEach(obj => { obj.locked = shouldLock; });
            if (shouldLock) selectedIds.clear();
            clearSelectionFrame();
            updatePropertyMenuForSelection();
            renderCanvas();
        }
        return;
    }

    if (primaryDown && e.shiftKey && key === 'd') {
        if (selectedIds.size) {
            e.preventDefault();
            duplicateSelectedObjects();
        }
        return;
    }

    if (primaryDown && (e.key === '[' || e.key === ']')) {
        if (selectedIds.size) {
            e.preventDefault();
            pushHistory();
            const action = e.key === '['
                ? (e.shiftKey ? 'back' : 'backward')
                : (e.shiftKey ? 'front' : 'forward');
            const changed = moveSelectedLayer(action);
            if (!changed) undoStack.pop();
        }
        return;
    }

    if (e.shiftKey && !primaryDown && !e.altKey && key === 'h') {
        if (selectedIds.size) {
            e.preventDefault();
            pushHistory();
            const changed = transformSelectedAroundBounds('flip-horizontal');
            if (!changed) undoStack.pop();
            else updatePropertyMenuForSelection();
        }
        return;
    }

    if (e.shiftKey && !primaryDown && !e.altKey && key === 'v') {
        if (selectedIds.size) {
            e.preventDefault();
            pushHistory();
            const changed = transformSelectedAroundBounds('flip-vertical');
            if (!changed) undoStack.pop();
            else updatePropertyMenuForSelection();
        }
        return;
    }

    if (e.shiftKey && !primaryDown && !e.altKey && e.key === 'ArrowRight') {
        if (selectedIds.size) {
            e.preventDefault();
            pushHistory();
            const changed = transformSelectedAroundBounds('rotate-right');
            if (!changed) undoStack.pop();
            else updatePropertyMenuForSelection();
        }
        return;
    }

    if (e.shiftKey && !primaryDown && !e.altKey && e.key === 'ArrowLeft') {
        if (selectedIds.size) {
            e.preventDefault();
            pushHistory();
            const changed = transformSelectedAroundBounds('rotate-left');
            if (!changed) undoStack.pop();
            else updatePropertyMenuForSelection();
        }
        return;
    }

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveSidebarSelection(1);
        return;
    }

    if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveSidebarSelection(-1);
        return;
    }

    if (e.key === 'Enter') {
        const toolList = Array.from(tools);
        const selectedTool = toolList[sidebarKeyboardIndex] || document.activeElement?.closest?.('.sidebar .tool-btn');
        const selectedToolName = selectedTool?.getAttribute?.('data-tool');
        if (selectedToolName) {
            e.preventDefault();
            shape2dKeyboardMode = selectedToolName === 'shape2d';
            selectTool(selectedToolName, { toggleSubmenu: selectedToolName === 'shape2d' || selectedToolName === 'shape3d' });
            return;
        }
    }

    if (e.key === 'ArrowRight') {
        if (activeTool === 'shape2d' || activeTool === 'shape3d') {
            e.preventDefault();
            shape2dKeyboardMode = activeTool === 'shape2d';
            toggleShapeSubmenu(activeTool, true);
        }
        return;
    }

    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        closeShapeSubmenus();
        return;
    }

    if (e.shiftKey && (e.key === '2' || e.code === 'Digit2')) {
        e.preventDefault();
        shape2dKeyboardMode = true;
        selectTool('shape2d', { toggleSubmenu: true });
        return;
    }

    if (e.shiftKey && (e.key === '3' || e.code === 'Digit3')) {
        e.preventDefault();
        selectTool('shape3d', { toggleSubmenu: true });
        return;
    }

    if (e.ctrlKey || e.altKey || e.metaKey) return;

    const toolShortcuts = {
        v: 'select',
        h: 'hand',
        p: 'pen',
        e: 'eraser',
        f: 'fill',
        l: 'highlight',
        k: 'laser',
        t: 'text',
        n: 'stickynote'
    };

    if (toolShortcuts[key]) {
        e.preventDefault();
        selectTool(toolShortcuts[key]);
        return;
    }

    if (key === 'a') {
        e.preventDefault();
        btnApplications?.click();
    }
});

const btnToggleTopbar = document.getElementById('btn-toggle-topbar');
btnToggleTopbar?.addEventListener('click', () => {
    toggleTopbarCollapsed();
});

/* ==========================================================================
   2D SHAPES SUBMENU CUSTOMIZATION & REORDERING (LOCALSTORAGE PERSISTED)
   ========================================================================== */

const DEFAULT_SHAPE2D_LIST = [
    'line', 'arrow', 'perpendicularBisector', 'angleBisector', 'parallelLine', 'perpendicularLine', 'triangle', 
    'isosceles', 'rectangle', 'parallelogram', 'freeEllipse', 'ellipse', 
    'circleCenter', 'circle3', 'inscribedCircle', 'circleTangent', 'sector', 
    'halfEllipse', 'parabola3', 'interpolationCurve', 'freePolygon', 
    'closedCurve', 'brace', 'midpoint', 'centralSymmetry', 'axialSymmetry'
];

const DEFAULT_SHAPE3D_LIST = [
    'rectangularPrism', 'cone', 'triangularPrism', 'sphere', 'halfSphere', 'cylinder', 'truncatedPyramid', 'truncatedCone'
];

function saveCurrentPageState() {
    // Deprecated in continuous mode as all shapes coexist globally in boardObjects.
    if (!pages[currentPageIndex]) return;
    pages[currentPageIndex].boardObjects = [...boardObjects];
}

function switchPage(targetIndex) {
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    
    currentPageIndex = targetIndex;
    userSelectedPageExplicitly = false;
    
    selectedIds.clear();
    clearSelectionFrame();
    interaction = null;
    
    scrollToPage(targetIndex);
    updatePageIndicator();
    
    if (document.getElementById('page-manager-popover')?.style.display === 'block') {
        renderPageManagerList();
    }
}

function addNewPage() {
    const newId = pages.length > 0 ? Math.max(...pages.map(p => p.id)) + 1 : 1;
    const newPage = { id: newId };
    
    pages.push(newPage);
    updatePageIndicator();
    if (document.getElementById('page-manager-popover')?.style.display === 'block') {
        renderPageManagerList();
    }
    renderCanvas();
}

function deleteCurrentPage() {
    if (pages.length <= 1) return;
    
    const confirmMsg = currentLang === 'vi' 
        ? "Bạn có chắc chắn muốn xóa trang này không?" 
        : "Are you sure you want to delete this page?";
        
    if (!confirm(confirmMsg)) return;
    
    const i = currentPageIndex;
    const centers = getPageCenters();
    const pageH = centers[i].h;
    const isSeamless = typeof isSeamlessPages === 'boolean' ? isSeamlessPages : false;
    const pageGap = isSeamless ? 0 : 40;
    const shiftAmount = pageH + pageGap;
    
    boardObjects = boardObjects.filter(obj => getObjectPageIndex(obj) !== i);
    
    boardObjects.forEach(obj => {
        const idx = getObjectPageIndex(obj);
        if (idx > i) {
            shiftObjectCoordinates(obj, -shiftAmount);
        }
    });
    
    pages.splice(i, 1);
    
    clearPageIndexCache();
    
    let nextIndex = i;
    if (nextIndex >= pages.length) {
        nextIndex = pages.length - 1;
    }
    
    selectedIds.clear();
    clearSelectionFrame();
    interaction = null;
    
    switchPage(nextIndex);
}

function movePage(index, direction) {
    if (index < 0 || index >= pages.length) return;
    
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    
    const centers = getPageCenters();
    const pageY_A = centers[index].y;
    const pageY_B = centers[targetIndex].y;
    const shiftAmount = pageY_B - pageY_A;
    
    boardObjects.forEach(obj => {
        const idx = getObjectPageIndex(obj);
        if (idx === index) {
            shiftObjectCoordinates(obj, shiftAmount);
        } else if (idx === targetIndex) {
            shiftObjectCoordinates(obj, -shiftAmount);
        }
    });
    
    const temp = pages[index];
    pages[index] = pages[targetIndex];
    pages[targetIndex] = temp;
    
    clearPageIndexCache();
    
    let nextActiveIndex = currentPageIndex;
    if (currentPageIndex === index) {
        nextActiveIndex = targetIndex;
    } else if (currentPageIndex === targetIndex) {
        nextActiveIndex = index;
    }
    
    switchPage(nextActiveIndex);
}

function renderPageManagerList() {
    const listContainer = document.getElementById('page-manager-list');
    if (!listContainer) return;
    
    listContainer.innerHTML = '';
    
    const viewMode = localStorage.getItem('eduboard:page-manager-view-mode') || 'list';
    
    if (viewMode === 'grid') {
        listContainer.className = 'page-manager-list grid-layout';
        
        const popover = document.getElementById('page-manager-popover');
        if (popover) popover.classList.add('grid-view');
        
        const centers = getPageCenters();
        
        pages.forEach((page, index) => {
            const item = document.createElement('div');
            item.className = `page-manager-grid-item ${index === currentPageIndex ? 'active' : ''}`;
            item.setAttribute('draggable', 'true');
            item.setAttribute('data-index', index);
            
            const thumbContainer = document.createElement('div');
            thumbContainer.className = 'page-manager-grid-thumbnail-container';
            
            const isLandscape = !!page.isLandscape;
            thumbContainer.style.aspectRatio = isLandscape ? '1.414 / 1' : '1 / 1.414';
            
            const p = centers[index];
            if (p) {
                const pageW = p.w;
                const pageH = p.h;
                const targetW = 120;
                const scale = targetW / pageW;
                
                const gridDot = document.getElementById('grid-dot');
                const gridHor = document.getElementById('grid-horizontal');
                const gridVer = document.getElementById('grid-vertical');
                const isGridActive = (gridDot?.classList.contains('active') || gridHor?.classList.contains('active') || gridVer?.classList.contains('active'));
                
                const tempCanvas = renderPageToCanvas(index, pageW, pageH, scale, isGridActive);
                
                const img = document.createElement('img');
                img.className = 'page-manager-grid-thumbnail';
                img.src = tempCanvas.toDataURL('image/png');
                thumbContainer.appendChild(img);
            }
            
            item.appendChild(thumbContainer);
            
            const label = document.createElement('div');
            label.className = 'page-manager-grid-label';
            label.textContent = currentLang === 'vi' ? `Trang ${index + 1}` : `Page ${index + 1}`;
            item.appendChild(label);
            
            item.addEventListener('click', () => {
                switchPage(index);
            });
            
            listContainer.appendChild(item);
        });
        
        setupPageManagerDragAndDrop();
    } else {
        listContainer.className = 'page-manager-list';
        
        const popover = document.getElementById('page-manager-popover');
        if (popover) popover.classList.remove('grid-view');
        
        pages.forEach((page, index) => {
            const item = document.createElement('div');
            item.className = `page-manager-item ${index === currentPageIndex ? 'active' : ''}`;
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'page-manager-item-name';
            nameSpan.textContent = currentLang === 'vi' ? `Trang ${index + 1}` : `Page ${index + 1}`;
            nameSpan.addEventListener('click', () => {
                switchPage(index);
            });
            item.appendChild(nameSpan);
            
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'page-manager-item-actions';
            
            const upBtn = document.createElement('button');
            upBtn.className = 'page-manager-action-btn';
            upBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
            upBtn.title = currentLang === 'vi' ? 'Di chuyển lên' : 'Move Up';
            upBtn.disabled = index === 0;
            upBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                movePage(index, -1);
            });
            actionsDiv.appendChild(upBtn);
            
            const downBtn = document.createElement('button');
            downBtn.className = 'page-manager-action-btn';
            downBtn.innerHTML = '<i class="fa-solid fa-arrow-down"></i>';
            downBtn.title = currentLang === 'vi' ? 'Di chuyển xuống' : 'Move Down';
            downBtn.disabled = index === pages.length - 1;
            downBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                movePage(index, 1);
            });
            actionsDiv.appendChild(downBtn);
            
            item.appendChild(actionsDiv);
            listContainer.appendChild(item);
        });
    }
}

function setupPageManagerDragAndDrop() {
    const list = document.getElementById('page-manager-list');
    if (!list) return;
    
    let dragSrcEl = null;
    
    const items = list.querySelectorAll('.page-manager-grid-item');
    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            dragSrcEl = item;
            item.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', item.getAttribute('data-index'));
        });
        
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            const gridItems = list.querySelectorAll('.page-manager-grid-item');
            gridItems.forEach(x => {
                x.classList.remove('drag-over');
            });
        });
        
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            return false;
        });
        
        item.addEventListener('dragenter', () => {
            if (item !== dragSrcEl) {
                item.classList.add('drag-over');
            }
        });
        
        item.addEventListener('dragleave', () => {
            item.classList.remove('drag-over');
        });
        
        item.addEventListener('drop', (e) => {
            e.stopPropagation();
            if (dragSrcEl !== item) {
                const srcIndex = parseInt(dragSrcEl.getAttribute('data-index'));
                const targetIndex = parseInt(item.getAttribute('data-index'));
                
                reorderPages(srcIndex, targetIndex);
            }
            return false;
        });
    });
}

function getObjectPageIndexWithCenters(obj, centers) {
    if (workspaceMode === 'infinite') return 0;
    
    let midX = 0;
    let midY = 0;
    let count = 0;
    
    const accum = (pt) => {
        if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
            midX += pt.x;
            midY += pt.y;
            count++;
        }
    };
    
    if (obj.points && obj.points.length > 0) {
        obj.points.forEach(accum);
    } else if (obj.constructionPoints && obj.constructionPoints.length > 0) {
        obj.constructionPoints.forEach(accum);
    } else if (typeof obj.x === 'number' && typeof obj.y === 'number') {
        midX = obj.x + (obj.width || 0) / 2;
        midY = obj.y + (obj.height || 0) / 2;
        count = 1;
    }
    
    if (count > 0) {
        midX /= count;
        midY /= count;
    } else {
        midX = obj.x || 0;
        midY = obj.y || 0;
    }
    
    if (!centers || centers.length === 0) return 0;
    
    let bestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
        const dx = centers[i].x - midX;
        const dy = centers[i].y - midY;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
            minDist = dist;
            bestIdx = i;
        }
    }
    return bestIdx;
}

function reorderPages(fromIndex, toIndex) {
    if (fromIndex === toIndex) return;
    if (fromIndex < 0 || fromIndex >= pages.length || toIndex < 0 || toIndex >= pages.length) return;
    
    pushHistory();
    
    const centersBefore = getPageCenters();
    const parsedUndo = undoStack.map(snapshot => JSON.parse(snapshot));
    const parsedRedo = redoStack.map(snapshot => JSON.parse(snapshot));
    
    const cacheOldPageIndices = (list) => {
        list.forEach(obj => {
            if (!obj) return;
            delete obj.pageIndex;
            obj.oldPageIndex = getObjectPageIndexWithCenters(obj, centersBefore);
        });
    };
    
    cacheOldPageIndices(boardObjects);
    parsedUndo.forEach(cacheOldPageIndices);
    parsedRedo.forEach(cacheOldPageIndices);
    
    const pageIdByIndex = pages.map(p => p.id);
    
    const [movedPage] = pages.splice(fromIndex, 1);
    pages.splice(toIndex, 0, movedPage);
    
    const centersAfter = getPageCenters();
    
    const shiftObj = (obj) => {
        const oldPageIdx = obj.oldPageIndex;
        delete obj.oldPageIndex;
        
        if (oldPageIdx === undefined || oldPageIdx < 0 || oldPageIdx >= centersBefore.length) return;
        
        const pageId = pageIdByIndex[oldPageIdx];
        const newPageIdx = pages.findIndex(p => p.id === pageId);
        if (newPageIdx < 0 || newPageIdx >= centersAfter.length) return;
        
        const dx = centersAfter[newPageIdx].x - centersBefore[oldPageIdx].x;
        const dy = centersAfter[newPageIdx].y - centersBefore[oldPageIdx].y;
        
        if (dx === 0 && dy === 0) return;
        
        const shiftPt = (pt) => {
            if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
                pt.x += dx;
                pt.y += dy;
            }
        };
        if (obj.points) obj.points.forEach(shiftPt);
        if (obj.constructionPoints) obj.constructionPoints.forEach(shiftPt);
        if (obj.eraseSamples) obj.eraseSamples.forEach(shiftPt);
        if (obj.strokeEraseSamples) obj.strokeEraseSamples.forEach(shiftPt);
        if (typeof obj.x === 'number') obj.x += dx;
        if (typeof obj.y === 'number') obj.y += dy;
    };
    
    boardObjects.forEach(obj => {
        if (obj) shiftObj(obj);
    });
    
    undoStack = parsedUndo.map(list => {
        list.forEach(obj => {
            if (obj) shiftObj(obj);
        });
        return JSON.stringify(list);
    });
    
    redoStack = parsedRedo.map(list => {
        list.forEach(obj => {
            if (obj) shiftObj(obj);
        });
        return JSON.stringify(list);
    });
    
    clearPageIndexCache();
    
    let nextActiveIndex = currentPageIndex;
    if (currentPageIndex === fromIndex) {
        nextActiveIndex = toIndex;
    } else if (fromIndex < toIndex) {
        if (currentPageIndex > fromIndex && currentPageIndex <= toIndex) {
            nextActiveIndex = currentPageIndex - 1;
        }
    } else {
        if (currentPageIndex >= toIndex && currentPageIndex < fromIndex) {
            nextActiveIndex = currentPageIndex + 1;
        }
    }
    
    switchPage(nextActiveIndex);
    renderCanvas();
    renderPageManagerList();
}

/* ==========================================================================
   HIGH-DEFINITION A4 PDF EXPORT & CANVAS PREVIEW EXPORT SYSTEM
   ========================================================================== */

async function exportA4PagesToPdf() {
    const { jsPDF } = window.jspdf;
    
    saveCurrentPageState();
    const centers = getPageCenters();
    if (centers.length === 0) return;
    
    const firstPage = centers[0];
    const doc = new jsPDF({
        orientation: firstPage.w > firstPage.h ? 'landscape' : 'portrait',
        unit: 'px',
        format: [firstPage.w, firstPage.h],
        hotfixes: ["px_scaling"]
    });
    
    const hintEl = document.getElementById('context-hint');
    const originalHint = hintEl ? hintEl.textContent : '';
    if (hintEl) {
        hintEl.textContent = currentLang === 'vi' 
            ? 'Đang chuẩn bị xuất PDF...' 
            : 'Preparing PDF export...';
    }
    
    try {
        for (let i = 0; i < pages.length; i++) {
            const p = centers[i];
            const pageW = p.w;
            const pageH = p.h;
            
            if (i > 0) {
                doc.addPage([pageW, pageH], pageW > pageH ? 'landscape' : 'portrait');
            }
            
            const tempCanvas = renderPageToCanvas(i, pageW, pageH, 2);
            const imgData = tempCanvas.toDataURL('image/jpeg', 0.95);
            doc.addImage(imgData, 'JPEG', 0, 0, pageW, pageH);
        }
        const stamp = new Date().toISOString().slice(0, 10);
        doc.save(`eduboard-export-${stamp}.pdf`);
        
        if (hintEl) {
            hintEl.textContent = currentLang === 'vi' 
                ? 'Xuất PDF thành công!' 
                : 'PDF exported successfully!';
            setTimeout(() => {
                hintEl.textContent = originalHint;
            }, 3000);
        }
    } catch (err) {
        console.error('PDF Export Error:', err);
        if (hintEl) {
            hintEl.textContent = currentLang === 'vi' 
                ? 'Lỗi xuất PDF: ' + err.message 
                : 'PDF Export Error: ' + err.message;
        }
    }
}

function renderPageToCanvas(pageIndex, w, h, exportScale = 2, showGrid = true, transparent = false) {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = w * exportScale;
    tempCanvas.height = h * exportScale;
    const tempCtx = tempCanvas.getContext('2d');
    
    const originalCtx = ctx;
    ctx = tempCtx;
    
    ctx.save();
    ctx.scale(exportScale, exportScale);
    
    if (!transparent) {
        ctx.fillStyle = getPaperColorValue();
        ctx.fillRect(0, 0, w, h);
    }
    
    if (showGrid) {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        drawGridOnCanvas(ctx, w, h);
        ctx.restore();
    }
    
    ctx.save();
    const centers = getPageCenters();
    const pageY = centers[pageIndex].y;
    
    // Add page-level clipping mask for export to prevent bleed-through
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    
    ctx.translate(w / 2, h / 2 - pageY);
    
    boardObjects.forEach(obj => {
        if (isObjectOnPage(obj, pageIndex) && !isNoteObject(obj)) drawBoardObject(obj);
    });
    boardObjects.forEach(obj => {
        if (isObjectOnPage(obj, pageIndex) && isNoteObject(obj)) drawBoardObject(obj);
    });
    
    ctx.restore();
    ctx.restore();
    
    ctx = originalCtx;
    return tempCanvas;
}

function getObjectsBounds(objs) {
    if (!objs || objs.length === 0) return null;
    return unionBounds(objs.map(getObjectBounds));
}

function getViewportWorldBounds() {
    const leftTop = screenToWorld(0, 0);
    const rightBottom = screenToWorld(canvas.width / canvasDpr, canvas.height / canvasDpr);
    return {
        x: leftTop.x,
        y: leftTop.y,
        width: rightBottom.x - leftTop.x,
        height: rightBottom.y - leftTop.y
    };
}

let activeExportContext = null;

function renderExportPreview() {
    if (!activeExportContext) return;
    
    const typeGroup = document.getElementById('export-type-group');
    const activeTypeBtn = typeGroup?.querySelector('.active');
    const fileType = activeTypeBtn?.getAttribute('data-type') || 'png';
    
    const showBg = document.getElementById('exp-bg')?.checked ?? true;
    const showGrid = document.getElementById('exp-grid')?.checked ?? false;
    const transparent = document.getElementById('exp-transparent')?.checked ?? false;
    
    const transInput = document.getElementById('exp-transparent');
    if (transInput) {
        if (fileType !== 'png') {
            transInput.disabled = true;
            transInput.checked = false;
        } else {
            transInput.disabled = false;
        }
    }
    
    const bounds = activeExportContext.bounds;
    const padding = activeExportContext.type === 'selection-rect' ? 0 : 20;
    const w = bounds.width + padding * 2;
    const h = bounds.height + padding * 2;
    const exportScale = 2;
    
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = w * exportScale;
    tempCanvas.height = h * exportScale;
    const tempCtx = tempCanvas.getContext('2d');
    
    const originalCtx = ctx;
    ctx = tempCtx;
    
    ctx.save();
    ctx.scale(exportScale, exportScale);
    
    if (showBg) {
        ctx.fillStyle = transparent && fileType === 'png' ? 'transparent' : getPaperColorValue();
        if (!transparent || fileType !== 'png') {
            ctx.fillRect(0, 0, w, h);
        }
    } else {
        ctx.fillStyle = transparent && fileType === 'png' ? 'transparent' : '#ffffff';
        if (!transparent || fileType !== 'png') {
            ctx.fillRect(0, 0, w, h);
        }
    }
    
    if (showGrid) {
        if (workspaceMode === 'infinite') {
            ctx.save();
            const gridColor = getComputedStyle(document.body).getPropertyValue('--grid-color') || 'rgba(0,0,0,0.1)';
            ctx.strokeStyle = gridColor;
            ctx.fillStyle = gridColor;
            ctx.lineWidth = 1;
            
            const isDot = gridDot && gridDot.classList.contains('active');
            const isHor = gridHor && gridHor.classList.contains('active');
            const isVer = gridVer && gridVer.classList.contains('active');
            const gSize = GRID_SIZE;
            
            const leftW = bounds.x - padding;
            const rightW = leftW + w;
            const topW = bounds.y - padding;
            const bottomW = topW + h;
            
            if (isHor) {
                const startY = Math.ceil(topW / gSize) * gSize;
                for (let y = startY; y <= bottomW + 0.1; y += gSize) {
                    const tempY = y - topW;
                    ctx.beginPath();
                    ctx.moveTo(0, tempY);
                    ctx.lineTo(w, tempY);
                    ctx.stroke();
                }
            }
            if (isVer) {
                const startX = Math.ceil(leftW / gSize) * gSize;
                for (let x = startX; x <= rightW + 0.1; x += gSize) {
                    const tempX = x - leftW;
                    ctx.beginPath();
                    ctx.moveTo(tempX, 0);
                    ctx.lineTo(tempX, h);
                    ctx.stroke();
                }
            }
            if (isDot) {
                const startX = Math.ceil(leftW / gSize) * gSize;
                const startY = Math.ceil(topW / gSize) * gSize;
                for (let x = startX; x <= rightW + 0.1; x += gSize) {
                    const tempX = x - leftW;
                    for (let y = startY; y <= bottomW + 0.1; y += gSize) {
                        const tempY = y - topW;
                        ctx.beginPath();
                        ctx.arc(tempX, tempY, 1.2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }
            ctx.restore();
        } else {
            ctx.save();
            ctx.translate(-bounds.x + padding, -bounds.y + padding);
            const gridW = Math.max(w, 2000);
            const gridH = Math.max(h, 2000);
            drawGridOnCanvas(ctx, gridW, gridH);
            ctx.restore();
        }
    }
    
    ctx.save();
    ctx.translate(-bounds.x + padding, -bounds.y + padding);
    
    const objectsToDraw = activeExportContext.type === 'selection' 
        ? boardObjects.filter(obj => selectedIds.has(obj.id))
        : boardObjects;
        
    objectsToDraw.forEach(obj => {
        if (!isNoteObject(obj)) drawBoardObject(obj);
    });
    objectsToDraw.forEach(obj => {
        if (isNoteObject(obj)) drawBoardObject(obj);
    });
    
    ctx.restore();
    ctx.restore();
    
    ctx = originalCtx;
    
    const previewImg = document.getElementById('export-preview-img');
    if (previewImg) {
        previewImg.src = tempCanvas.toDataURL(fileType === 'jpg' ? 'image/jpeg' : 'image/png');
        previewImg.style.display = 'block';
    }
    
    return tempCanvas;
}

function downloadExportedCanvas() {
    if (!activeExportContext) return;
    
    const typeGroup = document.getElementById('export-type-group');
    const activeTypeBtn = typeGroup?.querySelector('.active');
    const fileType = activeTypeBtn?.getAttribute('data-type') || 'png';
    
    const tempCanvas = renderExportPreview();
    if (!tempCanvas) return;
    
    const stamp = new Date().toISOString().slice(0, 10);
    
    if (fileType === 'pdf') {
        const { jsPDF } = window.jspdf;
        const w = tempCanvas.width / 2;
        const h = tempCanvas.height / 2;
        const orientation = w > h ? 'l' : 'p';
        const doc = new jsPDF({
            orientation: orientation,
            unit: 'px',
            format: [w, h]
        });
        
        const imgData = tempCanvas.toDataURL('image/jpeg', 0.95);
        doc.addImage(imgData, 'JPEG', 0, 0, w, h);
        doc.save(`eduboard-export-${stamp}.pdf`);
    } else {
        const link = document.createElement('a');
        link.download = `eduboard-export-${stamp}.${fileType}`;
        link.href = tempCanvas.toDataURL(fileType === 'jpg' ? 'image/jpeg' : 'image/png', 0.95);
        link.click();
    }
    
    closeExportModal();
}

function copyExportedCanvas() {
    const typeGroup = document.getElementById('export-type-group');
    const activeTypeBtn = typeGroup?.querySelector('.active');
    const fileType = activeTypeBtn?.getAttribute('data-type') || 'png';
    
    if (fileType === 'pdf') {
        alert(currentLang === 'vi' ? 'Không thể sao chép tệp PDF vào clipboard!' : 'Cannot copy PDF to clipboard!');
        return;
    }
    
    const tempCanvas = renderExportPreview();
    if (!tempCanvas) return;
    
    tempCanvas.toBlob((blob) => {
        if (!blob) return;
        try {
            navigator.clipboard.write([
                new ClipboardItem({ [blob.type]: blob })
            ]).then(() => {
                alert(currentLang === 'vi' ? 'Đã sao chép ảnh vào clipboard!' : 'Image copied to clipboard!');
            }).catch(err => {
                console.error(err);
                alert(currentLang === 'vi' ? 'Không thể sao chép ảnh!' : 'Failed to copy image!');
            });
        } catch (e) {
            console.error(e);
            alert(currentLang === 'vi' ? 'Không hỗ trợ trên trình duyệt này!' : 'Not supported on this browser!');
        }
    }, fileType === 'jpg' ? 'image/jpeg' : 'image/png');
}

function openExportModal(context) {
    activeExportContext = context;
    const modal = document.getElementById('export-modal');
    if (modal) {
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
    }
    
    const expBg = document.getElementById('exp-bg');
    if (expBg) expBg.checked = true;
    
    const expGrid = document.getElementById('exp-grid');
    if (expGrid) expGrid.checked = workspaceMode !== 'infinite' || (gridDot?.classList.contains('active') || gridHor?.classList.contains('active') || gridVer?.classList.contains('active'));
    
    const expTrans = document.getElementById('exp-transparent');
    if (expTrans) expTrans.checked = false;
    
    renderExportPreview();
}

function closeExportModal() {
    const modal = document.getElementById('export-modal');
    if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    }
    activeExportContext = null;
}

/* ==========================================================================
   A4 UNIFIED EXPORT DIALOG AND EXPORT ACTIONS
   ========================================================================== */

function ensureJsZipLibrary() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-eduboard-jszip]');
        if (existing) {
            existing.addEventListener('load', () => resolve(window.JSZip));
            existing.addEventListener('error', reject);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        script.dataset.eduboardJszip = 'true';
        script.onload = () => resolve(window.JSZip);
        script.onerror = () => reject(new Error('Cannot load ZIP utility'));
        document.head.appendChild(script);
    });
}

function getSelectedA4ExportPages(scope, customInputValue) {
    const pageCount = pages.length;
    if (scope === 'all') {
        return Array.from({ length: pageCount }, (_, i) => i);
    } else if (scope === 'current') {
        return [currentPageIndex];
    } else if (scope === 'custom') {
        const parsed = parsePdfPageSelection(customInputValue, pageCount);
        if (parsed.error) {
            return { error: parsed.error };
        }
        return parsed.pages.map(p => p - 1);
    }
    return [];
}

async function copyCanvasToClipboard(canvasElement) {
    return new Promise((resolve, reject) => {
        canvasElement.toBlob(blob => {
            if (!blob) {
                reject(new Error('Failed to create blob from canvas'));
                return;
            }
            const item = new ClipboardItem({ 'image/png': blob });
            navigator.clipboard.write([item]).then(resolve).catch(reject);
        }, 'image/png');
    });
}

let a4ExportFormat = 'pdf';
let a4ExportScope = 'all';

function openA4ExportModal(defaultScope = 'all') {
    const modal = document.getElementById('a4-export-modal');
    if (!modal) return;
    
    a4ExportScope = defaultScope;
    a4ExportFormat = 'pdf';
    
    const formatGroup = document.getElementById('a4-export-format-group');
    if (formatGroup) {
        formatGroup.querySelectorAll('button').forEach(btn => {
            if (btn.getAttribute('data-format') === a4ExportFormat) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    const scopeGroup = document.getElementById('a4-export-pages-group');
    if (scopeGroup) {
        scopeGroup.querySelectorAll('button').forEach(btn => {
            if (btn.getAttribute('data-scope') === a4ExportScope) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    const customInput = document.getElementById('a4-export-custom-input');
    if (customInput) customInput.value = '';
    
    const gridCheckbox = document.getElementById('a4-exp-grid');
    if (gridCheckbox) {
        gridCheckbox.checked = gridDot?.classList.contains('active') || gridHor?.classList.contains('active') || gridVer?.classList.contains('active');
    }
    
    const transCheckbox = document.getElementById('a4-exp-transparent');
    if (transCheckbox) transCheckbox.checked = false;
    
    const errorDiv = document.getElementById('a4-export-error');
    if (errorDiv) errorDiv.textContent = '';
    
    modal.classList.add('show');
    syncA4ExportModalUI();
}

function closeA4ExportModal() {
    const modal = document.getElementById('a4-export-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function syncA4ExportModalUI() {
    const formatGroup = document.getElementById('a4-export-format-group');
    const scopeGroup = document.getElementById('a4-export-pages-group');
    const customRow = document.getElementById('a4-export-custom-row');
    const customInput = document.getElementById('a4-export-custom-input');
    const errorDiv = document.getElementById('a4-export-error');
    const transRow = document.getElementById('a4-export-trans-row');
    const btnCopy = document.getElementById('btn-copy-a4-export');
    const btnDownload = document.getElementById('btn-download-a4-export');
    
    const format = formatGroup?.querySelector('button.active')?.getAttribute('data-format') || 'pdf';
    const scope = scopeGroup?.querySelector('button.active')?.getAttribute('data-scope') || 'all';
    
    if (customRow) {
        customRow.style.display = scope === 'custom' ? 'flex' : 'none';
    }
    if (transRow) {
        transRow.style.display = format === 'png' ? 'flex' : 'none';
    }
    
    const pageResult = getSelectedA4ExportPages(scope, customInput ? customInput.value : '');
    
    if (pageResult.error) {
        if (errorDiv) {
            errorDiv.textContent = pageResult.error;
            errorDiv.style.color = '#ef4444';
        }
        if (btnCopy) btnCopy.disabled = true;
        if (btnDownload) btnDownload.disabled = true;
        if (btnCopy) btnCopy.style.display = 'none';
    } else {
        if (errorDiv) errorDiv.textContent = '';
        if (btnCopy) btnCopy.disabled = false;
        if (btnDownload) btnDownload.disabled = false;
        
        const pageCount = pageResult.length;
        if (format !== 'pdf' && pageCount === 1) {
            if (btnCopy) btnCopy.style.display = 'inline-block';
        } else {
            if (btnCopy) btnCopy.style.display = 'none';
        }
    }
}

function initA4ExportHandling() {
    const modal = document.getElementById('a4-export-modal');
    if (!modal) return;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeA4ExportModal();
        }
    });
    
    document.getElementById('btn-cancel-a4-export')?.addEventListener('click', closeA4ExportModal);
    
    const formatGroup = document.getElementById('a4-export-format-group');
    formatGroup?.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            formatGroup.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            syncA4ExportModalUI();
        });
    });
    
    const scopeGroup = document.getElementById('a4-export-pages-group');
    scopeGroup?.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            scopeGroup.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            syncA4ExportModalUI();
        });
    });
    
    const customInput = document.getElementById('a4-export-custom-input');
    customInput?.addEventListener('input', syncA4ExportModalUI);
    
    document.getElementById('btn-copy-a4-export')?.addEventListener('click', async () => {
        const formatGroup = document.getElementById('a4-export-format-group');
        const scopeGroup = document.getElementById('a4-export-pages-group');
        const customInput = document.getElementById('a4-export-custom-input');
        const gridCheckbox = document.getElementById('a4-exp-grid');
        const transCheckbox = document.getElementById('a4-exp-transparent');
        
        const format = formatGroup?.querySelector('button.active')?.getAttribute('data-format') || 'pdf';
        const scope = scopeGroup?.querySelector('button.active')?.getAttribute('data-scope') || 'all';
        const showGrid = gridCheckbox ? gridCheckbox.checked : true;
        const transparent = transCheckbox ? transCheckbox.checked : false;
        
        const pageResult = getSelectedA4ExportPages(scope, customInput ? customInput.value : '');
        if (pageResult.error || pageResult.length !== 1) return;
        
        const pageIdx = pageResult[0];
        const centers = getPageCenters();
        const p = centers[pageIdx];
        const pageW = p.w;
        const pageH = p.h;
        
        const hintEl = document.getElementById('context-hint');
        const originalHint = hintEl ? hintEl.textContent : '';
        if (hintEl) {
            hintEl.textContent = currentLang === 'vi' 
                ? 'Đang sao chép hình ảnh...' 
                : 'Copying image...';
        }
        
        try {
            saveCurrentPageState();
            const tempCanvas = renderPageToCanvas(pageIdx, pageW, pageH, 2, showGrid, transparent && format === 'png');
            await copyCanvasToClipboard(tempCanvas);
            
            if (hintEl) {
                hintEl.textContent = currentLang === 'vi' 
                    ? 'Đã sao chép trang vào bộ nhớ tạm!' 
                    : 'Copied page to clipboard!';
                setTimeout(() => { hintEl.textContent = originalHint; }, 3000);
            }
            closeA4ExportModal();
        } catch (err) {
            console.error('Copy to clipboard failed:', err);
            if (hintEl) {
                hintEl.textContent = currentLang === 'vi' 
                    ? 'Lỗi sao chép: ' + err.message 
                    : 'Copy failed: ' + err.message;
                setTimeout(() => { hintEl.textContent = originalHint; }, 3000);
            }
        }
    });
    
    document.getElementById('btn-download-a4-export')?.addEventListener('click', async () => {
        const formatGroup = document.getElementById('a4-export-format-group');
        const scopeGroup = document.getElementById('a4-export-pages-group');
        const customInput = document.getElementById('a4-export-custom-input');
        const gridCheckbox = document.getElementById('a4-exp-grid');
        const transCheckbox = document.getElementById('a4-exp-transparent');
        
        const format = formatGroup?.querySelector('button.active')?.getAttribute('data-format') || 'pdf';
        const scope = scopeGroup?.querySelector('button.active')?.getAttribute('data-scope') || 'all';
        const showGrid = gridCheckbox ? gridCheckbox.checked : true;
        const transparent = transCheckbox ? transCheckbox.checked : false;
        
        const pageResult = getSelectedA4ExportPages(scope, customInput ? customInput.value : '');
        if (pageResult.error || pageResult.length === 0) return;
        
        const stamp = new Date().toISOString().slice(0, 10);
        
        const hintEl = document.getElementById('context-hint');
        const originalHint = hintEl ? hintEl.textContent : '';
        if (hintEl) {
            hintEl.textContent = currentLang === 'vi' 
                ? 'Đang chuẩn bị tệp xuất...' 
                : 'Preparing export file...';
        }
        
        try {
            saveCurrentPageState();
            
            if (format === 'pdf') {
                const { jsPDF } = window.jspdf;
                const centers = getPageCenters();
                const firstPage = centers[pageResult[0]];
                const doc = new jsPDF({
                    orientation: firstPage.w > firstPage.h ? 'landscape' : 'portrait',
                    unit: 'px',
                    format: [firstPage.w, firstPage.h],
                    hotfixes: ["px_scaling"]
                });
                
                pageResult.forEach((pageIdx, index) => {
                    const p = centers[pageIdx];
                    const pageW = p.w;
                    const pageH = p.h;
                    
                    if (index > 0) {
                        doc.addPage([pageW, pageH], pageW > pageH ? 'landscape' : 'portrait');
                    }
                    const tempCanvas = renderPageToCanvas(pageIdx, pageW, pageH, 2, showGrid, false);
                    const imgData = tempCanvas.toDataURL('image/jpeg', 0.95);
                    doc.addImage(imgData, 'JPEG', 0, 0, pageW, pageH);
                });
                
                doc.save(`eduboard-export-${stamp}.pdf`);
            } else {
                const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
                const centers = getPageCenters();
                
                if (pageResult.length === 1) {
                    const pageIdx = pageResult[0];
                    const p = centers[pageIdx];
                    const tempCanvas = renderPageToCanvas(pageIdx, p.w, p.h, 2, showGrid, transparent && format === 'png');
                    const dataUrl = tempCanvas.toDataURL(mimeType, 0.95);
                    
                    const link = document.createElement('a');
                    link.href = dataUrl;
                    link.download = `eduboard-page-${pageIdx + 1}-${stamp}.${format}`;
                    link.click();
                } else {
                    if (hintEl) {
                        hintEl.textContent = currentLang === 'vi' 
                            ? 'Đang nén các trang thành tệp ZIP...' 
                            : 'Zipping pages...';
                    }
                    
                    const JSZip = await ensureJsZipLibrary();
                    const zip = new JSZip();
                    
                    pageResult.forEach((pageIdx) => {
                        const p = centers[pageIdx];
                        const tempCanvas = renderPageToCanvas(pageIdx, p.w, p.h, 2, showGrid, transparent && format === 'png');
                        const dataUrl = tempCanvas.toDataURL(mimeType, 0.95);
                        const base64Data = dataUrl.split(',')[1];
                        zip.file(`page-${pageIdx + 1}.${format}`, base64Data, { base64: true });
                    });
                    
                    const content = await zip.generateAsync({ type: 'blob' });
                    const downloadUrl = URL.createObjectURL(content);
                    
                    const link = document.createElement('a');
                    link.href = downloadUrl;
                    link.download = `eduboard-pages-export-${stamp}.zip`;
                    link.click();
                    
                    setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
                }
            }
            
            if (hintEl) {
                hintEl.textContent = currentLang === 'vi' 
                    ? 'Tải xuống hoàn tất!' 
                    : 'Download complete!';
                setTimeout(() => { hintEl.textContent = originalHint; }, 3000);
            }
            closeA4ExportModal();
        } catch (err) {
            console.error('Export failed:', err);
            if (hintEl) {
                hintEl.textContent = currentLang === 'vi' 
                    ? 'Lỗi xuất tệp: ' + err.message 
                    : 'Export failed: ' + err.message;
                setTimeout(() => { hintEl.textContent = originalHint; }, 3000);
            }
        }
    });
}

function initExportHandling() {
    const btnToggle = document.getElementById('btn-export-toggle');
    const dropdown = document.getElementById('export-dropdown');
    
    btnToggle?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (workspaceMode !== 'infinite') {
            if (dropdown) dropdown.style.display = 'none';
            openA4ExportModal('all');
        } else {
            if (dropdown) {
                const isShown = dropdown.style.display === 'block';
                dropdown.style.display = isShown ? 'none' : 'block';
            }
        }
    });
    
    document.addEventListener('click', (e) => {
        if (dropdown && dropdown.style.display === 'block' && !e.target.closest('#btn-export-toggle') && !e.target.closest('#export-dropdown')) {
            dropdown.style.display = 'none';
        }
    });
    
    document.getElementById('opt-export-all')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdown) dropdown.style.display = 'none';
        
        if (workspaceMode !== 'infinite') {
            openA4ExportModal('all');
        } else {
            const bounds = getObjectsBounds(boardObjects);
            if (!bounds) {
                openExportModal({ type: 'all_infinite', bounds: getViewportWorldBounds() });
            } else {
                openExportModal({ type: 'all_infinite', bounds });
            }
        }
    });
    
    document.getElementById('opt-export-view')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdown) dropdown.style.display = 'none';
        
        if (workspaceMode !== 'infinite') {
            openA4ExportModal('current');
        } else {
            openExportModal({ type: 'view', bounds: getViewportWorldBounds() });
        }
    });
    
    document.getElementById('opt-export-select')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdown) dropdown.style.display = 'none';
        
        if (workspaceMode === 'infinite') {
            previousToolBeforeExport = activeTool;
            activeTool = 'export-select';
            selectedIds.clear();
            clearSelectionFrame();
            updatePropertyMenuForSelection();
            
            settingsPanel?.classList.remove('show');
            tools.forEach(t => t.classList.remove('active'));
            updateCanvasCursor();
            
            showContextHint(currentLang === 'vi' 
                ? 'Nhấn giữ và kéo chuột để quét chọn vùng cần xuất' 
                : 'Click and drag to select a region to export');
            renderCanvas();
        } else {
            const bounds = getSelectionBounds();
            if (!bounds || bounds.width <= 0 || bounds.height <= 0) {
                alert(currentLang === 'vi' ? 'Vui lòng chọn ít nhất một đối tượng để xuất!' : 'Please select at least one object to export!');
                return;
            }
            openExportModal({ type: 'selection', bounds });
        }
    });
    
    const modal = document.getElementById('export-modal');
    document.getElementById('btn-cancel-export')?.addEventListener('click', closeExportModal);
    
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeExportModal();
    });
    
    const typeGroup = document.getElementById('export-type-group');
    typeGroup?.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            typeGroup.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderExportPreview();
        });
    });
    
    document.getElementById('exp-bg')?.addEventListener('change', renderExportPreview);
    document.getElementById('exp-grid')?.addEventListener('change', renderExportPreview);
    document.getElementById('exp-transparent')?.addEventListener('change', renderExportPreview);
    
    document.getElementById('btn-download-export')?.addEventListener('click', downloadExportedCanvas);
    document.getElementById('btn-copy-export')?.addEventListener('click', copyExportedCanvas);
}

function initPageNavBar() {
    document.getElementById('btn-prev-page')?.addEventListener('click', () => {
        switchPage(currentPageIndex - 1);
    });
    
    document.getElementById('btn-next-page')?.addEventListener('click', () => {
        switchPage(currentPageIndex + 1);
    });
    
    document.getElementById('btn-add-page')?.addEventListener('click', addNewPage);
    
    document.getElementById('btn-delete-page')?.addEventListener('click', deleteCurrentPage);
    
    const popover = document.getElementById('page-manager-popover');
    document.getElementById('btn-manage-pages')?.addEventListener('click', () => {
        if (popover) {
            const isOpen = popover.style.display === 'block';
            popover.style.display = isOpen ? 'none' : 'block';
            if (!isOpen) renderPageManagerList();
        }
    });
    
    document.getElementById('btn-close-page-manager')?.addEventListener('click', () => {
        if (popover) popover.style.display = 'none';
    });

    const btnListView = document.getElementById('btn-page-manager-list-view');
    const btnGridView = document.getElementById('btn-page-manager-grid-view');
    
    const setViewMode = (mode) => {
        localStorage.setItem('eduboard:page-manager-view-mode', mode);
        if (mode === 'grid') {
            btnGridView?.classList.add('active');
            btnListView?.classList.remove('active');
        } else {
            btnListView?.classList.add('active');
            btnGridView?.classList.remove('active');
        }
        renderPageManagerList();
    };
    
    const savedMode = localStorage.getItem('eduboard:page-manager-view-mode') || 'list';
    if (savedMode === 'grid') {
        btnGridView?.classList.add('active');
        btnListView?.classList.remove('active');
    } else {
        btnListView?.classList.add('active');
        btnGridView?.classList.remove('active');
    }
    
    btnListView?.addEventListener('click', (e) => {
        e.stopPropagation();
        setViewMode('list');
    });
    
    btnGridView?.addEventListener('click', (e) => {
        e.stopPropagation();
        setViewMode('grid');
    });
}

function initA4Scrollbar() {
    const container = document.querySelector('.canvas-container');
    if (!container || document.getElementById('a4-scrollbar-track')) return;
    
    const track = document.createElement('div');
    track.id = 'a4-scrollbar-track';
    track.className = 'a4-scrollbar-track';
    
    const thumb = document.createElement('div');
    thumb.id = 'a4-scrollbar-thumb';
    thumb.className = 'a4-scrollbar-thumb';
    
    track.appendChild(thumb);
    container.appendChild(track);
    
    let isDragging = false;
    let startClientY = 0;
    let startViewportY = 0;
    
    thumb.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        isDragging = true;
        thumb.classList.add('dragging');
        startClientY = e.clientY;
        startViewportY = viewport.y;
        
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });
    
    thumb.addEventListener('touchstart', (e) => {
        if (e.touches.length === 0) return;
        e.preventDefault();
        e.stopPropagation();
        isDragging = true;
        thumb.classList.add('dragging');
        startClientY = e.touches[0].clientY;
        startViewportY = viewport.y;
        
        document.addEventListener('touchmove', onTouchMove, { passive: false });
        document.addEventListener('touchend', onTouchEnd);
    }, { passive: false });
    
    function onMouseMove(e) {
        if (!isDragging) return;
        handleDrag(e.clientY);
    }
    
    function onTouchMove(e) {
        if (!isDragging || e.touches.length === 0) return;
        handleDrag(e.touches[0].clientY);
    }
    
    function handleDrag(clientY) {
        const deltaY = clientY - startClientY;
        const trackH = track.clientHeight;
        const thumbH = thumb.clientHeight;
        const maxThumbY = trackH - thumbH;
        if (maxThumbY <= 0) return;
        
        const centers = getPageCenters();
        if (centers.length === 0) return;
        const firstPage = centers[0];
        const lastPage = centers[centers.length - 1];
        
        const viewH = canvasCssSize.height || window.innerHeight;
        const verticalPadding = 120;
        const minY = viewH - verticalPadding - lastPage.endY * viewport.scale;
        const maxY = verticalPadding - firstPage.startY * viewport.scale;
        const totalScrollRange = maxY - minY;
        
        const deltaViewportY = -(deltaY / maxThumbY) * totalScrollRange;
        viewport.y = startViewportY + deltaViewportY;
        renderCanvas();
    }
    
    function onMouseUp() {
        isDragging = false;
        thumb.classList.remove('dragging');
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }
    
    function onTouchEnd() {
        isDragging = false;
        thumb.classList.remove('dragging');
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('touchend', onTouchEnd);
    }
    
    track.addEventListener('mousedown', (e) => {
        if (e.target === thumb) return;
        e.preventDefault();
        
        const rect = track.getBoundingClientRect();
        const clickY = e.clientY - rect.top;
        const thumbH = thumb.clientHeight;
        const trackH = track.clientHeight;
        
        const centers = getPageCenters();
        if (centers.length === 0) return;
        const firstPage = centers[0];
        const lastPage = centers[centers.length - 1];
        
        const viewH = canvasCssSize.height || window.innerHeight;
        const verticalPadding = 120;
        const minY = viewH - verticalPadding - lastPage.endY * viewport.scale;
        const maxY = verticalPadding - firstPage.startY * viewport.scale;
        
        let ratio = (clickY - thumbH / 2) / (trackH - thumbH);
        ratio = Math.max(0, Math.min(1, ratio));
        
        viewport.y = maxY - ratio * (maxY - minY);
        renderCanvas();
    });
}

function updateA4Scrollbar() {
    const track = document.getElementById('a4-scrollbar-track');
    const thumb = document.getElementById('a4-scrollbar-thumb');
    if (!track || !thumb) return;
    
    if (workspaceMode === 'infinite' || pages.length === 0) {
        track.style.display = 'none';
        return;
    }
    
    const centers = getPageCenters();
    if (centers.length === 0) {
        track.style.display = 'none';
        return;
    }
    
    const firstPage = centers[0];
    const lastPage = centers[centers.length - 1];
    const stackH = lastPage.endY - firstPage.startY;
    const paperStackH = stackH * viewport.scale;
    const viewH = canvasCssSize.height || window.innerHeight;
    
    if (paperStackH <= viewH) {
        track.style.display = 'none';
    } else {
        track.style.display = 'block';
        
        const trackH = track.clientHeight;
        const thumbH = Math.max(30, (viewH / paperStackH) * trackH);
        thumb.style.height = `${thumbH}px`;
        
        const verticalPadding = 120;
        const minY = viewH - verticalPadding - lastPage.endY * viewport.scale;
        const maxY = verticalPadding - firstPage.startY * viewport.scale;
        
        let ratio = 0;
        if (maxY !== minY) {
            ratio = (maxY - viewport.y) / (maxY - minY);
        }
        ratio = Math.max(0, Math.min(1, ratio));
        
        const maxThumbY = trackH - thumbH;
        const thumbY = ratio * maxThumbY;
        thumb.style.transform = `translateY(${thumbY}px)`;
    }
}

let shape2dConfig = [];
const allShape2dButtons = {};
let cachedCustomizeButton = null;
let shape3dConfig = [];
const allShape3dButtons = {};
let cachedCustomize3dButton = null;

function formatCustomizeToolLabel(label) {
    return String(label || '').replace(/<br\s*\/?>/gi, ' ').replace(/\s+/g, ' ').trim();
}

function initShape2dCustomization() {
    // Cache all 2D shape buttons on startup when they are all present
    const menu = document.getElementById('shape2d-menu');
    if (menu) {
        menu.querySelectorAll('button[data-shape2d]').forEach(btn => {
            const shapeId = btn.getAttribute('data-shape2d');
            allShape2dButtons[shapeId] = btn;
        });
        cachedCustomizeButton = document.getElementById('btn-customize-shapes');
    }

    const savedConfig = localStorage.getItem('eduboard:shape2d-customization');
    if (savedConfig) {
        try {
            shape2dConfig = JSON.parse(savedConfig);
            // Include any newly added tools
            DEFAULT_SHAPE2D_LIST.forEach(id => {
                if (!shape2dConfig.some(item => item.id === id)) {
                    shape2dConfig.push({ id, visible: true });
                }
            });
            // Clean up legacy ids
            shape2dConfig = shape2dConfig.filter(item => DEFAULT_SHAPE2D_LIST.includes(item.id));
        } catch (e) {
            shape2dConfig = DEFAULT_SHAPE2D_LIST.map(id => ({ id, visible: true }));
        }
    } else {
        shape2dConfig = DEFAULT_SHAPE2D_LIST.map(id => ({ id, visible: true }));
    }
    applyShape2dMenuCustomization();
}

function initShape3dCustomization() {
    const menu = document.getElementById('shape3d-menu');
    if (menu) {
        menu.querySelectorAll('button[data-shape3d]').forEach(btn => {
            const shapeId = btn.getAttribute('data-shape3d');
            allShape3dButtons[shapeId] = btn;
        });
        cachedCustomize3dButton = document.getElementById('btn-customize-shapes3d');
    }

    const savedConfig = localStorage.getItem('eduboard:shape3d-customization');
    if (savedConfig) {
        try {
            shape3dConfig = JSON.parse(savedConfig);
            DEFAULT_SHAPE3D_LIST.forEach(id => {
                if (!shape3dConfig.some(item => item.id === id)) {
                    shape3dConfig.push({ id, visible: true });
                }
            });
            shape3dConfig = shape3dConfig.filter(item => DEFAULT_SHAPE3D_LIST.includes(item.id));
        } catch (e) {
            shape3dConfig = DEFAULT_SHAPE3D_LIST.map(id => ({ id, visible: true }));
        }
    } else {
        shape3dConfig = DEFAULT_SHAPE3D_LIST.map(id => ({ id, visible: true }));
    }
    applyShape3dMenuCustomization();
}

function applyShape2dMenuCustomization() {
    const menu = document.getElementById('shape2d-menu');
    if (!menu) return;
    
    // Clear DOM children temporarily (we have them cached in allShape2dButtons)
    menu.innerHTML = '';
    
    let firstVisibleShape = null;
    let activeIsVisible = false;
    
    shape2dConfig.forEach(item => {
        const btn = allShape2dButtons[item.id];
        if (btn) {
            if (item.visible) {
                menu.appendChild(btn);
                if (!firstVisibleShape) firstVisibleShape = item.id;
                if (item.id === activeShape2d) activeIsVisible = true;
            }
        }
    });
    
    if (cachedCustomizeButton) {
        menu.appendChild(cachedCustomizeButton);
    }
    
    if (!activeIsVisible && firstVisibleShape) {
        const newActiveBtn = allShape2dButtons[firstVisibleShape];
        if (newActiveBtn) {
            activeShape2d = firstVisibleShape;
            document.querySelectorAll('[data-shape2d]').forEach(btn => btn.classList.toggle('active', btn === newActiveBtn));
            showContextHint(getShapeHint(activeShape2d));
        }
    }
    
    renderCanvas();
}

function applyShape3dMenuCustomization() {
    const menu = document.getElementById('shape3d-menu');
    if (!menu) return;

    menu.innerHTML = '';

    let firstVisibleShape = null;
    let activeIsVisible = false;

    shape3dConfig.forEach(item => {
        const btn = allShape3dButtons[item.id];
        if (btn && item.visible) {
            menu.appendChild(btn);
            if (!firstVisibleShape) firstVisibleShape = item.id;
            if (item.id === activeShape3d) activeIsVisible = true;
        }
    });

    if (cachedCustomize3dButton) {
        menu.appendChild(cachedCustomize3dButton);
    }

    if (!activeIsVisible && firstVisibleShape) {
        const newActiveBtn = allShape3dButtons[firstVisibleShape];
        if (newActiveBtn) {
            activeShape3d = firstVisibleShape;
            document.querySelectorAll('[data-shape3d]').forEach(btn => btn.classList.toggle('active', btn === newActiveBtn));
            showContextHint(getShape3dHint(activeShape3d));
        }
    }

    renderCanvas();
}

function openCustomizeShapesModal() {
    const modal = document.getElementById('customize-shapes-modal');
    const listContainer = document.getElementById('customize-shapes-list');
    if (!modal || !listContainer) return;
    
    listContainer.innerHTML = '';
    
    shape2dConfig.forEach(item => {
        const li = document.createElement('li');
        li.className = 'draggable-item';
        li.setAttribute('draggable', 'true');
        li.setAttribute('data-id', item.id);
        
        const dragHandle = document.createElement('i');
        dragHandle.className = 'fa-solid fa-grip-lines drag-handle';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'draggable-item-content';
        
        const originalBtn = allShape2dButtons[item.id];
        const originalSvg = originalBtn?.querySelector('svg');
        if (originalSvg) {
            contentDiv.appendChild(originalSvg.cloneNode(true));
        }
        
        const textSpan = document.createElement('span');
        const labelKey = getShape2dLabelKey(item.id);
        textSpan.textContent = formatCustomizeToolLabel(i18n[currentLang][labelKey] || i18n.vi[labelKey] || item.id);
        contentDiv.appendChild(textSpan);
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'draggable-checkbox';
        checkbox.checked = item.visible;
        checkbox.title = currentLang === 'vi' ? "Hiện/Ẩn công cụ" : "Show/Hide tool";
        
        // Prevent drag triggers when interacting with the checkbox
        checkbox.addEventListener('mousedown', (e) => e.stopPropagation());
        checkbox.addEventListener('click', (e) => e.stopPropagation());
        
        li.appendChild(dragHandle);
        li.appendChild(contentDiv);
        li.appendChild(checkbox);
        
        listContainer.appendChild(li);
    });
    
    setupDragAndDrop();
    
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
}

function openCustomizeShapes3dModal() {
    const modal = document.getElementById('customize-shapes3d-modal');
    const listContainer = document.getElementById('customize-shapes3d-list');
    if (!modal || !listContainer) return;

    listContainer.innerHTML = '';

    shape3dConfig.forEach(item => {
        const li = document.createElement('li');
        li.className = 'draggable-item';
        li.setAttribute('draggable', 'true');
        li.setAttribute('data-id', item.id);

        const dragHandle = document.createElement('i');
        dragHandle.className = 'fa-solid fa-grip-lines drag-handle';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'draggable-item-content';

        const originalBtn = allShape3dButtons[item.id];
        const originalSvg = originalBtn?.querySelector('svg');
        if (originalSvg) {
            contentDiv.appendChild(originalSvg.cloneNode(true));
        }

        const textSpan = document.createElement('span');
        const labelKey = getShape2dLabelKey(item.id);
        textSpan.textContent = formatCustomizeToolLabel(i18n[currentLang][labelKey] || i18n.vi[labelKey] || item.id);
        contentDiv.appendChild(textSpan);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'draggable-checkbox';
        checkbox.checked = item.visible;
        checkbox.title = currentLang === 'vi' ? "Hiện/Ẩn công cụ" : "Show/Hide tool";

        checkbox.addEventListener('mousedown', (e) => e.stopPropagation());
        checkbox.addEventListener('click', (e) => e.stopPropagation());

        li.appendChild(dragHandle);
        li.appendChild(contentDiv);
        li.appendChild(checkbox);

        listContainer.appendChild(li);
    });

    setupDragAndDrop('customize-shapes3d-list');

    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
}

function setupDragAndDrop(listId = 'customize-shapes-list') {
    const list = document.getElementById(listId);
    if (!list) return;
    
    let dragSrcEl = null;
    
    const items = list.querySelectorAll('.draggable-item');
    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            dragSrcEl = item;
            item.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });
        
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            const draggingItems = list.querySelectorAll('.draggable-item');
            draggingItems.forEach(x => {
                x.classList.remove('drag-over');
            });
        });
        
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            return false;
        });
        
        item.addEventListener('dragenter', () => {
            if (item !== dragSrcEl) {
                item.classList.add('drag-over');
            }
        });
        
        item.addEventListener('dragleave', () => {
            item.classList.remove('drag-over');
        });
        
        item.addEventListener('drop', (e) => {
            e.stopPropagation();
            if (dragSrcEl !== item) {
                const allItems = Array.from(list.querySelectorAll('.draggable-item'));
                const srcIndex = allItems.indexOf(dragSrcEl);
                const targetIndex = allItems.indexOf(item);
                
                if (srcIndex < targetIndex) {
                    list.insertBefore(dragSrcEl, item.nextSibling);
                } else {
                    list.insertBefore(dragSrcEl, item);
                }
            }
            return false;
        });
    });
}

let eduboardWorkspaceInitialized = false;

function initializeWorkspaceFeatures() {
    if (eduboardWorkspaceInitialized) return;
    eduboardWorkspaceInitialized = true;
    
    initShape2dCustomization();
    initShape3dCustomization();
    initPageNavBar();
    initA4Scrollbar();
    initExportHandling();
    initA4ExportHandling();
    
    // Restore persisted workspace mode on startup (or via query parameter)
    const urlParams = new URLSearchParams(window.location.search);
    const paramWS = urlParams.get('mode');
    const persistedAppConfig = loadPersistedAppConfig();
    const savedWS = (paramWS === 'infinite' || paramWS === 'a4')
        ? paramWS
        : (persistedAppConfig?.workspaceMode || localStorage.getItem('eduboard:workspace-mode') || 'infinite');
        
    const normalizedWS = (savedWS === 'a4_landscape' || savedWS === 'a4_portrait') ? 'a4' : savedWS;
    setWorkspaceMode(normalizedWS, true);
    const isPendingJsonLoad = urlParams.get('loadPendingJson') === '1';
    if (!isPendingJsonLoad) {
        if (persistedAppConfig) applyPersistedAppConfig(persistedAppConfig);
        else applyFactoryDefaultConfig({ persist: true, allowWorkspaceReset: false });
    }
    
    // Check if there is a pending JSON file to load
    if (isPendingJsonLoad) {
        try {
            const pendingText = localStorage.getItem('eduboard:pending-json-load');
            if (pendingText) {
                localStorage.removeItem('eduboard:pending-json-load');
                loadBoardJsonFromText(pendingText);
            }
        } catch (e) {
            console.error('Error loading pending JSON:', e);
        }
    }
    
    const customizeBtn = document.getElementById('btn-customize-shapes');
    customizeBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openCustomizeShapesModal();
    });

    const customize3dBtn = document.getElementById('btn-customize-shapes3d');
    customize3dBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openCustomizeShapes3dModal();
    });
    
    const shape2dBtn = document.querySelector('.sidebar .tool-btn[data-tool="shape2d"]');
    shape2dBtn?.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        openCustomizeShapesModal();
    });

    const shape3dBtn = document.querySelector('.sidebar .tool-btn[data-tool="shape3d"]');
    shape3dBtn?.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        openCustomizeShapes3dModal();
    });
    
    const closeBtn = document.getElementById('btn-close-customize');
    closeBtn?.addEventListener('click', () => {
        const modal = document.getElementById('customize-shapes-modal');
        modal?.classList.remove('show');
        modal?.setAttribute('aria-hidden', 'true');
    });

    const close3dBtn = document.getElementById('btn-close-customize3d');
    close3dBtn?.addEventListener('click', () => {
        const modal = document.getElementById('customize-shapes3d-modal');
        modal?.classList.remove('show');
        modal?.setAttribute('aria-hidden', 'true');
    });
    
    const modalOverlay = document.getElementById('customize-shapes-modal');
    modalOverlay?.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('show');
            modalOverlay.setAttribute('aria-hidden', 'true');
        }
    });

    const modal3dOverlay = document.getElementById('customize-shapes3d-modal');
    modal3dOverlay?.addEventListener('click', (e) => {
        if (e.target === modal3dOverlay) {
            modal3dOverlay.classList.remove('show');
            modal3dOverlay.setAttribute('aria-hidden', 'true');
        }
    });
    
    const resetBtn = document.getElementById('btn-reset-customize');
    resetBtn?.addEventListener('click', () => {
        const confirmMsg = currentLang === 'vi' 
            ? 'Bạn có chắc chắn muốn đặt lại danh sách công cụ mặc định không?' 
            : 'Are you sure you want to reset to the default tool list?';
        if (confirm(confirmMsg)) {
            shape2dConfig = DEFAULT_SHAPE2D_LIST.map(id => ({ id, visible: true }));
            localStorage.removeItem('eduboard:shape2d-customization');
            applyShape2dMenuCustomization();
            
            modalOverlay?.classList.remove('show');
            modalOverlay?.setAttribute('aria-hidden', 'true');
        }
    });

    const reset3dBtn = document.getElementById('btn-reset-customize3d');
    reset3dBtn?.addEventListener('click', () => {
        const confirmMsg = currentLang === 'vi'
            ? 'Bạn có chắc chắn muốn đặt lại danh sách công cụ mặc định không?'
            : 'Are you sure you want to reset to the default tool list?';
        if (confirm(confirmMsg)) {
            shape3dConfig = DEFAULT_SHAPE3D_LIST.map(id => ({ id, visible: true }));
            localStorage.removeItem('eduboard:shape3d-customization');
            applyShape3dMenuCustomization();

            modal3dOverlay?.classList.remove('show');
            modal3dOverlay?.setAttribute('aria-hidden', 'true');
        }
    });
    
    const saveBtn = document.getElementById('btn-save-customize');
    saveBtn?.addEventListener('click', () => {
        const list = document.getElementById('customize-shapes-list');
        if (!list) return;
        
        const newConfig = [];
        list.querySelectorAll('.draggable-item').forEach(li => {
            const id = li.getAttribute('data-id');
            const visible = li.querySelector('.draggable-checkbox').checked;
            newConfig.push({ id, visible });
        });
        
        if (!newConfig.some(item => item.visible)) {
            alert(currentLang === 'vi' ? 'Vui lòng chọn hiển thị ít nhất một công cụ!' : 'Please select at least one visible tool!');
            return;
        }
        
        shape2dConfig = newConfig;
        localStorage.setItem('eduboard:shape2d-customization', JSON.stringify(shape2dConfig));
        
        applyShape2dMenuCustomization();
        
        modalOverlay?.classList.remove('show');
        modalOverlay?.setAttribute('aria-hidden', 'true');
    });

    const save3dBtn = document.getElementById('btn-save-customize3d');
    save3dBtn?.addEventListener('click', () => {
        const list = document.getElementById('customize-shapes3d-list');
        if (!list) return;

        const newConfig = [];
        list.querySelectorAll('.draggable-item').forEach(li => {
            const id = li.getAttribute('data-id');
            const visible = li.querySelector('.draggable-checkbox').checked;
            newConfig.push({ id, visible });
        });

        if (!newConfig.some(item => item.visible)) {
            alert(currentLang === 'vi' ? 'Vui lòng chọn hiển thị ít nhất một công cụ!' : 'Please select at least one visible tool!');
            return;
        }

        shape3dConfig = newConfig;
        localStorage.setItem('eduboard:shape3d-customization', JSON.stringify(shape3dConfig));

        applyShape3dMenuCustomization();

        modal3dOverlay?.classList.remove('show');
        modal3dOverlay?.setAttribute('aria-hidden', 'true');
    });
}

// Bind events for customisation menu
document.addEventListener('DOMContentLoaded', initializeWorkspaceFeatures);

// Immediately initialize if DOMContentLoaded already fired
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initializeWorkspaceFeatures();
}

window.addEventListener('beforeunload', (e) => {
    if (hasUnsavedChanges && boardObjects.length > 0) {
        e.preventDefault();
        e.returnValue = ''; // Required to trigger standard browser reload dialog
    }
});

showDebugMessage('script.js initialization completed successfully!');

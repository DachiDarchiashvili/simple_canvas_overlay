const c = $("#drawArea");
const canvas = c.get(0);

const imageSelector = $("#imageFile");
const drawArea = $("#drawArea");

let perimeter = [];
let complete = false;

const line_intersects = (p0, p1, p2, p3) => {
    let s1_x, s1_y, s2_x, s2_y;
    s1_x = p1['x'] - p0['x'];
    s1_y = p1['y'] - p0['y'];
    s2_x = p3['x'] - p2['x'];
    s2_y = p3['y'] - p2['y'];

    let s, t;
    s = (-s1_y * (p0['x'] - p2['x']) + s1_x * (p0['y'] - p2['y'])) / (-s2_x * s1_y + s1_x * s2_y);
    t = ( s2_x * (p0['y'] - p2['y']) - s2_y * (p0['x'] - p2['x'])) / (-s2_x * s1_y + s1_x * s2_y);

    return s >= 0 && s <= 1 && t >= 0 && t <= 1;
}

const point = (x, y) => {
    ctx.fillStyle="red";
    ctx.strokeStyle = "red";
    ctx.fillRect(x-2,y-2,4,4);
    ctx.moveTo(x,y);
}

const undo = (e) => {
    ctx = undefined;
    perimeter.pop();
    complete = false;
    start(true);
}

const clear_canvas = (e) =>{
    ctx = undefined;
    perimeter = [];
    complete = false;
    document.getElementById('coordinates').value = '';
    start(false);
}

const draw = (end) => {
    ctx.lineWidth = 1;
    ctx.strokeStyle = "white";
    ctx.lineCap = "square";
    ctx.beginPath();

    for(let i=0; i<perimeter.length; i++){
        if(i===0){
            ctx.moveTo(perimeter[i]['x'],perimeter[i]['y']);
            end || point(perimeter[i]['x'],perimeter[i]['y']);
        } else {
            ctx.lineTo(perimeter[i]['x'],perimeter[i]['y']);
            end || point(perimeter[i]['x'],perimeter[i]['y']);
        }
    }
    if(end){
        ctx.lineTo(perimeter[0]['x'],perimeter[0]['y']);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        ctx.fill();
        ctx.strokeStyle = 'blue';
        complete = true;
    }
    ctx.stroke();

    // print coordinates
    if(perimeter.length === 0){
        document.getElementById('coordinates').value = '';
    } else {
        let result = '';
        let pointsToDisplay = perimeter.slice();
        if (complete && perimeter.length > 0) {
            pointsToDisplay.push(perimeter[0]);
        }
        const useDoubleQuotes = $('#useDoubleQuotes').is(':checked');
        for (let i = 0; i < pointsToDisplay.length; i++) {
            let x = Math.round(pointsToDisplay[i]['x']);
            let y = Math.round(pointsToDisplay[i]['y']);
            if (useDoubleQuotes) {
                result += `{"x": ${x}, "y": ${y}},\n`;
            } else {
                result += `{x: ${x}, y: ${y}},\n`;
            }
        }
        document.getElementById('coordinates').value = result;
    }
}

const check_intersect = (x,y) => {
    if(perimeter.length < 4){
        return false;
    }
    let p0 = [];
    let p1 = [];
    let p2 = [];
    let p3 = [];

    p2['x'] = perimeter[perimeter.length-1]['x'];
    p2['y'] = perimeter[perimeter.length-1]['y'];
    p3['x'] = x;
    p3['y'] = y;

    for(let i=0; i<perimeter.length-1; i++){
        p0['x'] = perimeter[i]['x'];
        p0['y'] = perimeter[i]['y'];
        p1['x'] = perimeter[i+1]['x'];
        p1['y'] = perimeter[i+1]['y'];
        if(p1['x'] === p2['x'] && p1['y'] === p2['y']){ continue; }
        if(p0['x'] === p3['x'] && p0['y'] === p3['y']){ continue; }
        if(line_intersects(p0,p1,p2,p3)===true){
            return true;
        }
    }
    return false;
}

const point_it = (event) => {
    if(complete){
        alert('Polygon already created');
        return false;
    }
    let rect, x, y;

    if(event.ctrlKey || event.which === 3 || event.button === 2){
        if(perimeter.length<3){
            alert('You need at least three points for a polygon');
            return false;
        }
        x = perimeter[0]['x'];
        y = perimeter[0]['y'];
        if(check_intersect(x,y)){
            alert('The line you are drowing intersect another line');
            return false;
        }
        draw(true);
        alert('Polygon closed');
	    event.preventDefault();
        return false;
    } else {
        rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        x = (event.clientX - rect.left) * scaleX;
        y = (event.clientY - rect.top) * scaleY;
        if (perimeter.length>0 && x === perimeter[perimeter.length-1]['x'] && y === perimeter[perimeter.length-1]['y']){
            // same point - double click
            return false;
        }
        if(check_intersect(x,y)){
            alert('The line you are drowing intersect another line');
            return false;
        }
        perimeter.push({'x':x,'y':y});
        draw(false);
        return false;
    }
}

const start = (with_draw) => {
    let img = new Image();
    img.src = canvas.getAttribute('data-imgsrc');

    img.onload = function(){
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        if(with_draw === true){
            draw(false);
        }
    }
}

imageSelector.on("change", (e) => {
    const fileInput = e.target;
    if (!fileInput.files || fileInput.files.length === 0) {
        return;
    }
    const file = fileInput.files[0];
    const fileUrl = URL.createObjectURL(file);

    perimeter = [];
    complete = false;
    document.getElementById('coordinates').value = '';

    canvas.setAttribute('data-imgsrc', fileUrl);
    start(false);
});

drawArea.on("mousedown", (e) => {
    e.stopPropagation();
    e.preventDefault();
    point_it(e);
});

$('#useDoubleQuotes').on('change', () => {
    draw(complete);
});

$('#undoBtn').on('click', undo)
$('#clearBtn').on('click', clear_canvas)

# Simple Canvas Overlay

A simple web-based tool to draw polygons on top of an image. This tool allows you to create and define polygonal areas over an image and get the coordinates of the vertices.

[Preview Link](https://dachidarchiashvili.github.io/simple_canvas_overlay/)

## Features

*   **Image Upload:** Load any image from your local machine to serve as the background for drawing.
*   **Polygon Drawing:** Easily draw polygons by clicking to place points (vertices).
*   **Polygon Closing:** Close the polygon with a simple right-click or Ctrl+click.
*   **Coordinate Output:** Automatically generates and displays the coordinates of the polygon's vertices.
*   **Customizable Output:** Option to wrap coordinate keys in double quotes, making it JSON-friendly.
*   **Basic Controls:** Includes "Undo" to remove the last point and "Clear" to start over.
*   **Responsive Canvas:** The drawing canvas adapts to the dimensions of the uploaded image.

## Getting Started

1.  Clone this repository or download the files.
2.  Open the `index.html` file in your web browser.
3.  No further installation is required.

## How to Use

1.  **Load an Image:** Click the "Choose File" button to select an image from your computer. The image will be loaded onto the canvas.
2.  **Draw a Polygon:**
    *   **Add a point:** Left-click on the image to place a vertex of your polygon.
    *   Continue clicking to add more points.
3.  **Close the Polygon:**
    *   Once you have at least three points, **Right-click** or **Ctrl+Left-click** anywhere on the canvas to close the polygon. This will connect the last point to the first one, completing the shape.
4.  **View Coordinates:** The coordinates of the vertices will be displayed in the "Coordinates" text area on the right sidebar.
5.  **Customize Output:**
    *   Check the "Use double quotes" box to wrap the output `x` and `y` coordinate keys in double quotes (e.g., `{"x": 150, "y": 100}`).
6.  **Controls:**
    *   **Undo:** Click the "Undo" button to remove the last point you added.
    *   **Clear:** Click the "Clear" button to remove the current polygon and clear the canvas, allowing you to start a new drawing.

## Output

The tool outputs a list of `x` and `y` coordinates for each vertex of the drawn polygon. This data can be copied from the "Coordinates" text area.

By default, the output is:
```
{x: 150, y: 100},
{x: 250, y: 150},
{x: 200, y: 250},
{x: 100, y: 200},
```

If the "Use double quotes" checkbox is checked, the output will be valid JSON:
```
{"x": 150, "y": 100},
{"x": 250, "y": 150},
{"x": 200, "y": 250},
{"x": 100, "y": 200},
```

## Future Applications

The primary goal of this project is to provide a simple way to define areas on an image. The generated coordinates can be used for various interactive purposes, such as:

*   Creating clickable/hoverable zones on an image.
*   Triggering JavaScript events based on mouse interactions within the defined polygons.
*   Building simple image-based games or interactive tutorials.
*   Data collection for image analysis and machine learning tasks.

## Technologies Used

*   HTML5 (Canvas)
*   CSS3 (Bootstrap 5)
*   JavaScript (jQuery)

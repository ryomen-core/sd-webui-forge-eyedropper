# Custom Eyedropper Hotkey for SD WebUI Forge

A lightweight extension for [Stable Diffusion WebUI Forge](https://github.com/lllyasviel/stable-diffusion-webui-forge) that brings back the much-needed Eyedropper hotkey (`Alt + Left Click`) for Gradio 4 interfaces.

## Why this exists?
With the transition to Gradio 4, many old canvas-zoom and hotkey extensions broke. Furthermore, relying on the native browser `EyeDropper API` often causes severe UI freezing/crashing in Chromium-based browsers (like Google Chrome). 

This extension bypasses the native browser API entirely. It mathematically calculates the cursor position and reads the pixel data directly from the HTML5 canvas, ensuring **zero crashes** and instant color picking.

## Features
* **Hotkey:** `Alt + Left Click` to pick a color directly from the image.
* **Stable:** Completely bypasses the freezing bug in Google Chrome.
* **Universal:** Works across `Inpaint`, `Sketch`, and `Inpaint Sketch` tabs.
* **Clean:** Stops the brush from accidentally drawing a dot when picking a color.

## Installation
1. Go to your Forge `Extensions` tab.
2. Click on `Install from URL`.
3. Paste the URL of this repository:
   `https://github.com/ryomen-core/sd-webui-forge-eyedropper`
4. Click **Install**.
5. **Important:** Fully close the server console and restart `webui-user.bat` (do not just reload the UI, as Gradio 4 canvas scripts require a hard restart).

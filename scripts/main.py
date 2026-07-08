import modules.scripts as scripts

class CustomEyedropperScript(scripts.Script):
    def title(self):
        return "Custom Eyedropper Hotkey"

    def show(self, is_img2img):
        return scripts.AlwaysVisible
import os
import requests
import zipfile
import io

# List of fonts to download (add more as needed)
FONTS = [
    "Roboto", "Open Sans", "Lato", "Montserrat", "Oswald", "Source Sans Pro",
    "Slabo 27px", "Raleway", "PT Sans", "Merriweather", "Noto Sans", "Nunito",
    "Concert One", "Prompt", "Work Sans", "Rubik", "Mukta", "Quicksand",
    "Karla", "Fira Sans", "Inconsolata", "Bitter", "Oxygen", "Dosis",
    "Arvo", "Ubuntu", "Lora", "Anton", "Cabin", "Pacifico", "Dancing Script",
    "Lobster", "Indie Flower", "Shadows Into Light", "Abril Fatface", "Bree Serif",
    "Playfair Display", "Muli", "Titillium Web", "Josefin Sans", "Libre Baskerville",
    "Varela Round", "Crimson Text", "Exo 2", "Hind", "Fjalla One", "Maven Pro",
    "Noto Serif", "Signika", "Asap", "Pathway Gothic One", "Questrial",
    "Francois One", "Architects Daughter", "Archivo Narrow", "Cuprum", "Rokkitt",
    "Vollkorn", "Alegreya", "Droid Sans", "Droid Serif", "Crete Round", "Russo One"
]

def download_fonts():
    # Target directory relative to this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    target_dir = os.path.join(script_dir, "..", "fonts")

    os.makedirs(target_dir, exist_ok=True)

    for font in FONTS:
        print(f"Downloading {font}...")
        url = f"https://fonts.google.com/download?family={font.replace(' ', '%20')}"
        try:
            response = requests.get(url)
            if response.status_code == 200:
                # Create a subdirectory for the font to keep things organized
                font_dir = os.path.join(target_dir, font)
                os.makedirs(font_dir, exist_ok=True)

                try:
                    z = zipfile.ZipFile(io.BytesIO(response.content))
                    z.extractall(font_dir)
                    print(f"Successfully downloaded and extracted {font}")
                except zipfile.BadZipFile:
                    print(f"Error: Downloaded content for {font} is not a valid zip file.")
            else:
                print(f"Failed to download {font}: Status code {response.status_code}")
        except Exception as e:
            print(f"Error downloading {font}: {e}")

if __name__ == "__main__":
    download_fonts()

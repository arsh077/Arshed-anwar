FROM texlive/texlive

# Install Python and basic tools
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    python3-venv \
    fontconfig \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements
COPY requirements.txt .

# Install Python dependencies
# Using --break-system-packages because we are in a container and it's fine
RUN pip3 install --no-cache-dir -r requirements.txt --break-system-packages

# Copy fonts
# Expecting fonts to be in the local 'fonts' directory
COPY fonts/ /usr/share/fonts/custom-fonts/
RUN fc-cache -f -v

# Copy the rest of the application
COPY . .

# Create directory for temporary uploads
RUN mkdir -p temp_uploads

# Expose Flask port
EXPOSE 5000

# Default command (can be overridden)
CMD ["python3", "app.py"]

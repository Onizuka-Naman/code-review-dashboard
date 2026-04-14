import os

def combine_files(root_dir, output_file):
    with open(output_file, 'w', encoding='utf-8') as f:
        for root, dirs, files in os.walk(root_dir):
            for file in files:
                if file.endswith(('.js', '.jsx', '.css')):
                    file_path = os.path.join(root, file)
                    relative_path = os.path.relpath(file_path, root_dir)
                    f.write(f"## File: {os.path.join('src', relative_path)}\n\n")
                    
                    ext = file.split('.')[-1]
                    if ext == 'jsx':
                        ext = 'javascript'
                    
                    f.write(f"```{ext}\n")
                    try:
                        with open(file_path, 'r', encoding='utf-8') as src:
                            f.write(src.read())
                    except Exception as e:
                        f.write(f"Error reading file: {e}")
                    f.write("\n```\n\n")

if __name__ == "__main__":
    combine_files('src', 'combined_source.md')
